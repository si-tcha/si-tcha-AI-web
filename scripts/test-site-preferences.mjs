import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { transformWithEsbuild } from 'vite';

const code = await transformWithEsbuild(await readFile(new URL('../src/app/lib/preferences.ts', import.meta.url), 'utf8'), 'preferences.ts', { loader: 'ts', format: 'esm' });
const preferences = await import(`data:text/javascript;base64,${Buffer.from(code.code).toString('base64')}`);
let cookie = '', lastWrite = '', changes = 0;
const storage = new Map();
globalThis.document = { documentElement: { lang: 'en' } };
Object.defineProperty(document, 'cookie', { configurable: true, get: () => cookie, set: value => { lastWrite = value; cookie = value.split(';')[0]; } });
globalThis.window = { location: { pathname: '/', protocol: 'https:' }, dispatchEvent: () => { changes++; } };
Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) } });
try {
  assert.equal(preferences.savedLanguage(), null);
  preferences.saveLanguage('fr');
  assert.equal(preferences.getLanguage(), 'fr');
  assert.equal(document.documentElement.lang, 'fr');
  assert.equal(changes, 1);
  assert(!lastWrite.includes('Max-Age=') && !lastWrite.includes('Expires='), 'Language uses a session cookie, replacing the former persistent cookie.');
  assert(lastWrite.includes('SameSite=Lax') && lastWrite.includes('; Secure'));
  window.location.pathname = '/en/privacy/';
  assert.equal(preferences.getLanguage(), 'en', 'A native page keeps its explicit URL language.');
  window.location.pathname = '/';
  cookie = 'si_tcha_lang=unsupported';
  assert.equal(preferences.savedLanguage(), null, 'Ignore invalid preference values.');
  assert.equal(preferences.noticeAcknowledged(), false);
  preferences.acknowledgeNotice();
  assert.equal(preferences.noticeAcknowledged(), true);
  storage.set('si-tcha.privacy.until', String(Date.now() - 1));
  assert.equal(preferences.noticeAcknowledged(), false, 'Expired notices may be shown again.');
  Object.defineProperty(document, 'cookie', { configurable: true, get() { throw new Error('Blocked'); }, set() { throw new Error('Blocked'); } });
  localStorage.getItem = localStorage.setItem = () => { throw new Error('Blocked'); };
  assert.doesNotThrow(() => preferences.saveLanguage('en'));
  assert.equal(preferences.getLanguage(), 'en', 'Language selection still works for this visit without cookies.');
  assert.doesNotThrow(preferences.acknowledgeNotice);
  assert.doesNotThrow(preferences.resetPreferences);
  assert.equal(preferences.noticeAcknowledged(), false);
} finally { delete globalThis.document; delete globalThis.window; delete globalThis.localStorage; }
console.log('Preferences checks passed: explicit language, 180-day privacy notice, secure session language cookie, native URLs and blocked storage.');
