import { Download } from 'lucide-react';
import release from '../data/androidRelease.json';
export default function AndroidDownloadButton({ lang }: { lang: string }) {
  if (!release.enabled) return <a className="header-download" href="/#contact">Contact</a>;
  return <a translate="no" className="header-download" href={`/downloads/${release.filename}`} download={release.filename}><Download size={16} aria-hidden="true" /><span>{lang === 'fr' ? 'Télécharger' : 'Get the app'}</span></a>;
}
