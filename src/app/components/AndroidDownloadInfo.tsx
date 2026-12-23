import release from '../data/androidRelease.json';

export default function AndroidDownloadInfo({ lang }: { lang: string }) {
  const fr = lang === 'fr';
  return <div className="download-info">
    <dl className="download-facts"><div><dt>Version</dt><dd>{release.version} · APK</dd></div><div><dt>{fr ? 'Taille' : 'Size'}</dt><dd>{(release.bytes / 1_000_000).toFixed(1)} {fr ? 'Mo' : 'MB'}</dd></div><div><dt>{fr ? 'Compatibilité' : 'Compatibility'}</dt><dd>Android 7.0+</dd></div><div><dt>Source</dt><dd>si-tcha.com</dd></div></dl>
    <h3>{fr ? 'Installation' : 'Installation'}</h3>
    <p>{fr ? 'Android peut demander d’autoriser temporairement l’installation depuis votre navigateur. Retirez ensuite cette autorisation. Gardez Play Protect activé ; si une alerte de sécurité apparaît, arrêtez l’installation.' : 'Android may ask you to temporarily allow installation from your browser. Remove that permission afterwards. Keep Play Protect enabled; stop installation if a security alert appears.'}</p>
    <h3>{fr ? 'Intégrité du fichier' : 'File integrity'}</h3>
    <p>{fr ? 'L’empreinte SHA-256 permet de vérifier que le fichier est identique à celui publié. Elle ne garantit pas l’absence de vulnérabilités ni l’approbation par Google Play Protect.' : 'The SHA-256 checksum verifies that the file matches the published APK. It does not guarantee the absence of vulnerabilities or approval by Google Play Protect.'}</p>
    <code className="download-hash">{release.sha256}</code>
    <a className="download-checksum" href={`/downloads/${release.filename}.sha256.txt`} download>{fr ? 'Télécharger l’empreinte SHA-256' : 'Download SHA-256 checksum'}</a>
  </div>;
}
