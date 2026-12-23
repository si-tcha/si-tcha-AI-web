export type Gic = { id: string; name: string; activities?: string; image?: string };
export const GIC_API = 'https://si-tcha-backend-production.up.railway.app/api/gics';
export const featuredGics: Gic[] = [
  { id: 'cd693ed7-078d-48bb-a936-cbd2274ad0dd', name: 'Ananas Production' },
  { id: 'aea15698-26f4-49db-853a-3e65f9ab54e8', name: 'Nature Exo' },
];
export function parseGics(value: unknown): Gic[] {
  if (!Array.isArray(value)) throw new Error('Invalid catalogue');
  const seen = new Set<string>();
  return value.flatMap(row => {
    if (!row || typeof row.id !== 'string' || typeof row.nom !== 'string' || !row.id.trim() || !row.nom.trim() || row.id.length > 100 || row.nom.length > 200 || seen.has(row.id)) return [];
    seen.add(row.id);
    const activities = typeof row.activitesPrincipales === 'string' ? row.activitesPrincipales.trim().slice(0, 2000) : '';
    const image = publicLogo(row.logoURL);
    return [{ id: row.id, name: row.nom.trim(), ...(activities ? { activities } : {}), ...(image ? { image } : {}) }];
  });
}
export function publicLogo(value: unknown): string | undefined {
  if (typeof value !== 'string') return;
  try {
    const url = new URL(value, GIC_API);
    if (url.origin === new URL(GIC_API).origin && /^\/api\/gics\/logos\/[a-f0-9]{64}$/.test(url.pathname) && !url.search && !url.hash) return url.href;
  } catch { /* Ignore invalid or untrusted media URLs. */ }
}
export const PAGE_SIZE = 6;
export function production(gic: Gic): 'pineapple' | 'cassava' | 'other' {
  if (gic.activities) {
    const activity = searchText(gic.activities);
    if (/ananas|pineapple/.test(activity)) return 'pineapple';
    if (/manioc|cassava/.test(activity)) return 'cassava';
    return 'other';
  }
  if (gic.id === featuredGics[0].id) return 'pineapple';
  if (gic.id === featuredGics[1].id) return 'cassava';
  return 'other';
}
export function searchText(value: string) { return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }

export function declaredProducts(gic: Gic, lang: 'fr' | 'en'): string[] {
  const text = searchText(gic.activities ?? '');
  const rules: [RegExp, string, string][] = [
    [/ananas|pineapple/, 'Ananas', 'Pineapple'],
    [/manioc|cassava/, 'Manioc', 'Cassava'],
    [/\bmais\b|maize|corn/, 'Maïs', 'Maize'],
    [/bitter kola/, 'Bitter kola', 'Bitter kola'],
    [/noix de kola|kola nuts?/, 'Noix de kola', 'Kola nuts'],
  ];
  return rules.filter(([pattern]) => pattern.test(text)).map(([, fr, en]) => lang === 'fr' ? fr : en);
}

// Reviewed translations are matched to the activity text, never to a group name.
// A changed/unknown activity must not inherit an outdated English description.
const englishActivities: Record<string, string> = {
  "culture de l'ananas": 'Pineapple growing',
  'culture et vente de manioc et de mais': 'Growing and selling cassava and maize',
  'culture et commercialisation de la noix de kola, du bitter kola': 'Growing and selling kola nuts and bitter kola',
};
export function activityText(gic: Gic, lang: 'fr' | 'en'): string {
  if (!gic.activities) return lang === 'fr' ? 'Les activités de ce groupement seront précisées prochainement.' : 'More information about this group’s activities is coming soon.';
  if (lang === 'fr') return gic.activities;
  const key = searchText(gic.activities).replace(/[’‘]/g, "'").replace(/[.!]+$/, '').trim();
  return englishActivities[key] ?? 'Activity details in English are being prepared for this group.';
}
