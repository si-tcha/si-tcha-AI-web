import release from '../data/androidRelease.json';

export default function AndroidDownloadInfo({ lang }: { lang: string }) {
  if (!release.enabled) return null;
  const fr = lang === 'fr';
  return (
    <details translate="no" className="mt-3 text-xs max-w-lg" style={{ color: 'var(--hero-muted)' }}>
      <summary className="cursor-pointer py-2 focus-visible:outline focus-visible:outline-2 rounded">
        Android · v{release.version} · {(release.bytes / 1_000_000).toFixed(1)} {fr ? 'Mo' : 'MB'} — {fr ? 'Installation et intégrité' : 'Installation & integrity'}
      </summary>
      <div className="space-y-2 leading-relaxed pb-2">
        <p>{fr ? 'Téléchargez uniquement depuis si-tcha.com. Android peut demander d’autoriser temporairement l’installation depuis votre navigateur. Retirez ensuite cette autorisation. Gardez Play Protect activé ; si une alerte de sécurité apparaît, arrêtez l’installation.' : 'Download only from si-tcha.com. Android may ask you to temporarily allow installation from your browser. Remove that permission afterwards. Keep Play Protect enabled; stop installation if a security alert appears.'}</p>
        <p>{fr ? 'Android 7.0 minimum. L’empreinte permet de contrôler le fichier ; elle ne garantit pas l’absence de vulnérabilités.' : 'Requires Android 7.0 or later. The checksum checks file integrity; it does not guarantee the absence of vulnerabilities.'}</p>
        <p className="break-all">SHA-256 : <code>{release.sha256}</code></p>
        <a className="inline-block underline underline-offset-4 py-1" href={`/downloads/${release.filename}.sha256.txt`} download>{fr ? 'Télécharger l’empreinte SHA-256' : 'Download SHA-256 checksum'}</a>
      </div>
    </details>
  );
}
