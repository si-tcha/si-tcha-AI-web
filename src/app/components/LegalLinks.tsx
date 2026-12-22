import { openLanguagePreferences, openPrivacyPreferences } from '../lib/preferences';
export default function LegalLinks({ lang }: { lang: string }) {
  const fr = lang === 'fr';
  return <div translate="no" className="legal-links"><a href={fr ? '/fr/mentions-legales/' : '/en/legal-notice/'}>{fr ? 'Mentions légales' : 'Legal notice'}</a><a href={fr ? '/fr/confidentialite/' : '/en/privacy/'}>{fr ? 'Confidentialité' : 'Privacy'}</a><button onClick={openPrivacyPreferences}>Cookies</button><button onClick={openLanguagePreferences}>Français / English</button></div>;
}
