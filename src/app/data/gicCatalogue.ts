export type Gic = { id: string; name: string };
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
    return [{ id: row.id, name: row.nom.trim() }];
  });
}
export function production(gic: Gic): 'pineapple' | 'cassava' | 'other' {
  if (gic.id === featuredGics[0].id) return 'pineapple';
  if (gic.id === featuredGics[1].id) return 'cassava';
  return 'other';
}
export function searchText(value: string) { return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
