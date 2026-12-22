import * as Dialog from '@radix-ui/react-dialog';
import { useEffect, useState } from 'react';
import { Globe2, ShieldCheck, X } from 'lucide-react';
import { useSiteLanguage } from '../hooks/useSiteLanguage';
import { acknowledgeNotice, noticeAcknowledged, resetPreferences, savedLanguage, type Language } from '../lib/preferences';
import { seoPages } from '../data/seoPages';
import logo from '@/assets/logo.png';

export default function VisitorPreferences({ path }: { path: string }) {
  const { lang, switchLanguage } = useSiteLanguage();
  const [languageOpen, setLanguageOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [notice, setNotice] = useState(false);
  const fr = lang === 'fr';
  useEffect(() => {
    setLanguageOpen(!savedLanguage());
    setNotice(!noticeAcknowledged());
    const language = () => setLanguageOpen(true);
    const privacy = () => setPrivacyOpen(true);
    window.addEventListener('si-tcha-open-language', language);
    window.addEventListener('si-tcha-open-privacy', privacy);
    return () => { window.removeEventListener('si-tcha-open-language', language); window.removeEventListener('si-tcha-open-privacy', privacy); };
  }, []);
  const choose = (language: Language) => {
    switchLanguage(language);
    setLanguageOpen(false);
    const page = seoPages.find(item => item.path === path);
    if (page?.alternate && page.lang !== language) window.location.assign(page.alternate);
  };
  const acknowledge = () => { acknowledgeNotice(); setNotice(false); setPrivacyOpen(false); };
  return <div translate="no">
    <Dialog.Root open={languageOpen} onOpenChange={setLanguageOpen}>
      <Dialog.Portal><Dialog.Overlay className="preference-overlay" /><Dialog.Content className="preference-dialog language-dialog">
        <img src={logo} width="56" height="56" className="rounded-full mb-6" alt="Si-Tcha AI" />
        <p className="preference-eyebrow">Bienvenue · Welcome</p>
        <Dialog.Title className="text-2xl sm:text-3xl font-bold leading-tight mt-2">Une terre commune.<br /><span className="text-primary">Deux langues pour échanger.</span></Dialog.Title>
        <Dialog.Description className="text-muted-foreground text-sm mt-4 leading-relaxed">Choisissez votre langue / Choose your language.<br />Vous pourrez changer en bas de page / Change anytime in the footer.</Dialog.Description>
        <div className="language-options">
          <button onClick={() => choose('fr')} lang="fr"><span className="language-code">FR</span><span>Français <span aria-hidden="true">↗</span></span></button>
          <button onClick={() => choose('en')} lang="en"><span className="language-code">EN</span><span>English <span aria-hidden="true">↗</span></span></button>
        </div>
        <p className="text-xs text-muted-foreground mt-5 flex gap-2 items-center"><Globe2 size={14} aria-hidden="true" />Un choix mémorisé pendant 6 mois / Saved for 6 months.</p>
        <Dialog.Close className="preference-close" aria-label="Fermer / Close"><X size={18} /></Dialog.Close>
      </Dialog.Content></Dialog.Portal>
    </Dialog.Root>
    {!languageOpen && notice && !privacyOpen && <aside className="privacy-notice" aria-label={fr ? 'Cookies et confidentialité' : 'Cookies and privacy'}>
      <ShieldCheck size={22} aria-hidden="true" /><div><strong>{fr ? 'Votre visite, vos préférences.' : 'Your visit. Your preferences.'}</strong><p>{fr ? 'Seulement les réglages nécessaires. Aucun cookie publicitaire ou de mesure d’audience.' : 'Only necessary preferences. No advertising or audience measurement cookies.'}</p></div>
      <div className="privacy-notice-actions"><button onClick={() => setPrivacyOpen(true)}>{fr ? 'Détails' : 'Details'}</button><button onClick={acknowledge}>{fr ? 'Compris' : 'Got it'}</button></div>
    </aside>}
    <Dialog.Root open={privacyOpen} onOpenChange={setPrivacyOpen}>
      <Dialog.Portal><Dialog.Overlay className="preference-overlay" /><Dialog.Content className="preference-dialog">
        <ShieldCheck className="text-primary mb-4" size={30} aria-hidden="true" /><Dialog.Title className="text-2xl font-bold">{fr ? 'Cookies et confidentialité' : 'Cookies and privacy'}</Dialog.Title>
        <Dialog.Description className="text-muted-foreground text-sm leading-relaxed mt-3">{fr ? 'Nous conservons uniquement votre langue et la fermeture de cette information, pendant 6 mois. Aucun accord publicitaire n’est demandé : aucun traceur publicitaire ou statistique n’est intégré.' : 'We only remember your language and acknowledgement of this notice for 6 months. There is no advertising consent request: no advertising or analytics trackers are integrated.'}</Dialog.Description>
        <dl className="privacy-categories"><div><dt>{fr ? 'Préférences nécessaires' : 'Necessary preferences'}</dt><dd>{fr ? 'Actives' : 'Active'}</dd></div><div><dt>{fr ? 'Mesure d’audience' : 'Analytics'}</dt><dd>{fr ? 'Non utilisée' : 'Not used'}</dd></div><div><dt>{fr ? 'Publicité' : 'Advertising'}</dt><dd>{fr ? 'Non utilisée' : 'Not used'}</dd></div></dl>
        <p className="text-sm leading-relaxed text-muted-foreground">{fr ? 'Le formulaire utilise Formspree uniquement lors de l’envoi. Les liens WhatsApp ouvrent un service externe lorsque vous cliquez.' : 'The contact form uses Formspree only when submitted. WhatsApp links open an external service when clicked.'}</p>
        <a className="text-primary underline text-sm inline-block my-5" href={fr ? '/fr/confidentialite/' : '/en/privacy/'}>{fr ? 'Lire la politique de confidentialité' : 'Read the privacy policy'}</a>
        <div className="flex flex-wrap gap-3"><button className="preference-button" onClick={acknowledge}>{fr ? 'Fermer' : 'Close'}</button><button className="preference-button secondary" onClick={() => { resetPreferences(); setPrivacyOpen(false); setLanguageOpen(true); setNotice(true); }}>{fr ? 'Réinitialiser mes préférences' : 'Reset my preferences'}</button></div>
        <Dialog.Close className="preference-close" aria-label={fr ? 'Fermer' : 'Close'}><X size={18} /></Dialog.Close>
      </Dialog.Content></Dialog.Portal>
    </Dialog.Root>
  </div>;
}
