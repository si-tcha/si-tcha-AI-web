import { useEffect, useState } from 'react';
import { getLanguage, saveLanguage, type Language } from '../lib/preferences';

// Native bilingual content: no remote translation script or third-party storage.
export function useSiteLanguage() {
  const [lang, setLang] = useState<Language>('en');
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const sync = () => { setLang(getLanguage()); setReady(true); };
    sync();
    window.addEventListener('si-tcha-language', sync);
    return () => window.removeEventListener('si-tcha-language', sync);
  }, []);
  return { lang, ready, error: '', switchLanguage: saveLanguage };
}
