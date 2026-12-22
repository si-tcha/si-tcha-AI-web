import * as Dialog from '@radix-ui/react-dialog';
import { useEffect, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { useSiteLanguage } from '../hooks/useSiteLanguage';
import { acknowledgeNotice, noticeAcknowledged, resetPreferences, type Language } from '../lib/preferences';
import { seoPages } from '../data/seoPages';
import logo from '@/assets/logo.png';

export default function VisitorPreferences({ path }: { path: string }) {
  const { lang, switchLanguage } = useSiteLanguage();
  const [languageOpen, setLanguageOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [notice, setNotice] = useState(false);
  const fr = lang === 'fr';
  useEffect(() => {
    // Only skip the immediate redirect caused by choosing another page language.
    let languageRedirect = false;
    try {
      languageRedirect = sessionStorage.getItem('si-tcha.language.redirect') === path;
      sessionStorage.removeItem('si-tcha.language.redirect');
    } catch { /* The language dialog remains available without storage. */ }
    setLanguageOpen(!languageRedirect);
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
    if (page?.alternate && page.lang !== language) {
      try { sessionStorage.setItem('si-tcha.language.redirect', page.alternate); } catch { /* Storage may be blocked. */ }
      window.location.assign(page.alternate);
    }
  };
  const acknowledge = () => { acknowledgeNotice(); setNotice(false); setPrivacyOpen(false); };
  return <div translate="no">
    <Dialog.Root open={languageOpen} onOpenChange={setLanguageOpen}>
      <Dialog.Portal><Dialog.Overlay className="preference-overlay" /><Dialog.Content className="preference-dialog language-dialog">
        <div className="language-brand"><img src={logo} width="56" height="56" className="rounded-full" alt="" /><span>Si-Tcha AI</span></div>
        <Dialog.Description className="language-tagline">Nos racines nourrissent le futur.<span>Cultiver · Innover · Transformer</span></Dialog.Description>
        <Dialog.Title className="language-title">Choisissez votre langue<br /><span lang="en">Choose your language</span></Dialog.Title>
        <div className="language-options">
          <button onClick={() => choose('fr')} lang="fr"><span className="language-code">FR</span><span>Français <span aria-hidden="true">↗</span></span></button>
          <button onClick={() => choose('en')} lang="en"><span className="language-code">EN</span><span>English <span aria-hidden="true">↗</span></span></button>
        </div>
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
        <Dialog.Description className="text-muted-foreground text-sm leading-relaxed mt-3">{fr ? 'Le choix de langue est proposé à chaque chargement. La langue est conservée dans un cookie de session ; la fermeture de cette information est mémorisée pendant 6 mois. Aucun accord publicitaire n’est demandé : aucun traceur publicitaire ou statistique n’est intégré.' : 'Language selection is offered on every load. A session cookie stores your language; acknowledgement of this notice is remembered for 6 months. There is no advertising consent request: no advertising or analytics trackers are integrated.'}</Dialog.Description>
        <dl className="privacy-categories"><div><dt>{fr ? 'Préférences nécessaires' : 'Necessary preferences'}</dt><dd>{fr ? 'Actives' : 'Active'}</dd></div><div><dt>{fr ? 'Mesure d’audience' : 'Analytics'}</dt><dd>{fr ? 'Non utilisée' : 'Not used'}</dd></div><div><dt>{fr ? 'Publicité' : 'Advertising'}</dt><dd>{fr ? 'Non utilisée' : 'Not used'}</dd></div></dl>
        <p className="text-sm leading-relaxed text-muted-foreground">{fr ? 'Le formulaire utilise Formspree uniquement lors de l’envoi. Les liens WhatsApp ouvrent un service externe lorsque vous cliquez.' : 'The contact form uses Formspree only when submitted. WhatsApp links open an external service when clicked.'}</p>
        <a className="text-primary underline text-sm inline-block my-5" href={fr ? '/fr/confidentialite/' : '/en/privacy/'}>{fr ? 'Lire la politique de confidentialité' : 'Read the privacy policy'}</a>
        <div className="flex flex-wrap gap-3"><button className="preference-button" onClick={acknowledge}>{fr ? 'Fermer' : 'Close'}</button><button className="preference-button secondary" onClick={() => { resetPreferences(); setPrivacyOpen(false); setLanguageOpen(true); setNotice(true); }}>{fr ? 'Réinitialiser mes préférences' : 'Reset my preferences'}</button></div>
        <Dialog.Close className="preference-close" aria-label={fr ? 'Fermer' : 'Close'}><X size={18} /></Dialog.Close>
      </Dialog.Content></Dialog.Portal>
    </Dialog.Root>
  </div>;
}
