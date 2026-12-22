import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
export default async function checkAndroidRelease() {
  const release = JSON.parse(await readFile(path.join(root, 'src/app/data/androidRelease.json'), 'utf8'));
  const directory = path.join(root, 'public/downloads');
  const files = await readdir(directory).catch(error => {
    if (error.code === 'ENOENT') return [];
    throw error;
  });
  if (!release.enabled) {
    assert(!files.some(file => /\.apk$/i.test(file)), 'Remove unpublished APKs from public/downloads before building.');
    console.log('Android download inactive: no public release approved.');
    return;
  }
  assert(/^\d+\.\d+\.\d+$/.test(release.version), 'Use a numbered release.');
  assert(Number.isSafeInteger(release.versionCode) && release.versionCode > 0);
  assert.equal(release.filename, `si-tcha-ai-${release.version}-${release.versionCode}.apk`);
  for (const key of ['sha256', 'signerSha256']) assert(/^[a-f0-9]{64}$/.test(release[key]), `Missing ${key}.`);
  assert.equal(release.minSdk, 24, 'Update the installation text if minimum Android support changes.');
  assert(/^[a-z][\w]*(?:\.[a-z][\w]*)+$/.test(release.packageName), 'Missing Android package identity.');
  assert.deepEqual(files.filter(file => /\.apk$/i.test(file)), [release.filename], 'Only the approved APK may be public.');
  const apk = path.join(directory, release.filename);
  assert.equal((await stat(apk)).size, release.bytes);
  assert.equal(createHash('sha256').update(await readFile(apk)).digest('hex'), release.sha256, 'APK integrity mismatch.');
  const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
  let tools = process.env.ANDROID_BUILD_TOOLS_DIR;
  if (!tools) {
    assert(sdk, 'Install official Android SDK Build Tools and set ANDROID_HOME.');
    const versions = (await readdir(path.join(sdk, 'build-tools'))).filter(version => /^\d+\.\d+\.\d+$/.test(version)).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
    assert(versions.length, 'Android Build Tools missing.');
    tools = path.join(sdk, 'build-tools', versions[0]);
  }
  // Use the official verifier. Never install, execute, modify or re-sign the APK.
  const java = process.env.JAVA_HOME ? path.join(process.env.JAVA_HOME, 'bin', process.platform === 'win32' ? 'java.exe' : 'java') : 'java';
  const output = execFileSync(java, ['-jar', path.join(tools, 'lib/apksigner.jar'), 'verify', '--verbose', '--print-certs', apk], { encoding: 'utf8', timeout: 60000 });
  assert(!/Android Debug/i.test(output), 'Debug signing certificate: public distribution blocked.');
  const certificates = [...output.matchAll(/^Signer #\d+ certificate SHA-256 digest:\s*([a-f0-9:]+)\s*$/gim)];
  assert.equal(certificates.length, 1, 'Expected exactly one approved signer.');
  assert.equal(certificates[0][1].replaceAll(':', '').toLowerCase(), release.signerSha256, 'Unexpected signer.');
  const badging = execFileSync(path.join(tools, process.platform === 'win32' ? 'aapt2.exe' : 'aapt2'), ['dump', 'badging', apk], { encoding: 'utf8', timeout: 60000 });
  assert(!/^application-debuggable/m.test(badging), 'Debuggable APK: public distribution blocked.');
  assert(badging.includes(`name='${release.packageName}'`), 'Android package identity mismatch.');
  assert(badging.includes(`versionCode='${release.versionCode}'`) && badging.includes(`versionName='${release.version}'`), 'Version mismatch.');
  assert(new RegExp(`^(?:minSdkVersion|sdkVersion):'${release.minSdk}'`, 'm').test(badging), 'Minimum Android version mismatch.');
  const targetSdk = Number(badging.match(/^targetSdkVersion:'(\d+)'/m)?.[1]);
  assert(targetSdk >= 28, 'Cleartext policy requires Android target SDK 28 or later.');
  const manifest = execFileSync(path.join(tools, process.platform === 'win32' ? 'aapt2.exe' : 'aapt2'), ['dump', 'xmltree', '--file', 'AndroidManifest.xml', apk], { encoding: 'utf8', timeout: 60000 });
  assert(!/android:(?:debuggable|testOnly|usesCleartextTraffic)\([^\n]*\)=(?:true|0xffffffff)/.test(manifest), 'Unsafe Android manifest flags.');
  assert(!manifest.includes('android:networkSecurityConfig('), 'Custom network policy requires a separate security review.');
  const checksum = await readFile(path.join(directory, `${release.filename}.sha256.txt`), 'utf8');
  assert.equal(checksum.trim(), `${release.sha256}  ${release.filename}`, 'Download checksum file mismatch.');
  console.log(`Android release verified: ${release.filename}, integrity and approved signature.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) await checkAndroidRelease();
