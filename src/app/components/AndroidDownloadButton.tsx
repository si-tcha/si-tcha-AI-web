import * as Dialog from '@radix-ui/react-dialog';
import { Download, X } from 'lucide-react';
import release from '../data/androidRelease.json';
import AndroidDownloadInfo from './AndroidDownloadInfo';

export default function AndroidDownloadButton({ lang, variant = 'header' }: { lang: string; variant?: 'header' | 'hero' }) {
  const fr = lang === 'fr';
  const className = variant === 'hero' ? 'site-cta app-download-hero' : 'header-download';
  if (!release.enabled) return <a className={className} href="/#contact">Contact</a>;
  return <Dialog.Root><Dialog.Trigger asChild><button type="button" translate="no" className={className}><Download size={16} aria-hidden="true" /><span>{variant === 'hero' ? (fr ? 'Télécharger l’app Android' : 'Download Android app') : (fr ? 'Télécharger' : 'Get the app')}</span></button></Dialog.Trigger>
    <Dialog.Portal><Dialog.Overlay className="preference-overlay" /><Dialog.Content translate="no" className="preference-dialog download-dialog">
      <Dialog.Title className="download-title">{fr ? 'Télécharger Si-Tcha AI' : 'Download Si-Tcha AI'}</Dialog.Title>
      <Dialog.Description className="download-intro">{fr ? 'Consultez les informations avant de télécharger le fichier APK Android.' : 'Review this information before downloading the Android APK file.'}</Dialog.Description>
      <AndroidDownloadInfo lang={lang} />
      <div className="download-actions"><Dialog.Close className="preference-button secondary">{fr ? 'Annuler' : 'Cancel'}</Dialog.Close><a className="preference-button download-confirm" href={`/downloads/${release.filename}`} download={release.filename}><Download size={16} aria-hidden="true" />{fr ? 'Confirmer le téléchargement' : 'Confirm download'}</a></div>
      <Dialog.Close className="preference-close" aria-label={fr ? 'Fermer' : 'Close'}><X size={18} /></Dialog.Close>
    </Dialog.Content></Dialog.Portal>
  </Dialog.Root>;
}
