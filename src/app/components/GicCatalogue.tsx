import { useEffect, useState } from 'react';
import { ArrowUpRight, Leaf, Sprout, Users, Search } from 'lucide-react';
import { featuredGics, GIC_API, parseGics, production, searchText, type Gic } from '../data/gicCatalogue';

export default function GicCatalogue({ lang }: { lang: 'fr' | 'en' }) {
  const fr = lang === 'fr';
  const [groups, setGroups] = useState<Gic[]>(featuredGics);
  const [status, setStatus] = useState<'loading' | 'live' | 'error'>('loading');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [retry, setRetry] = useState(0);
  const labels = { pineapple: fr ? 'Ananas' : 'Pineapple', cassava: fr ? 'Manioc' : 'Cassava', other: fr ? 'Autres productions' : 'Other produce' };
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setStatus('loading');
    const timeout = setTimeout(() => controller.abort(), 10000);
    fetch(GIC_API, { signal: controller.signal, credentials: 'omit', headers: { Accept: 'application/json' } })
      .then(response => { if (!response.ok) throw new Error('Unavailable'); return response.json(); })
      .then(value => { const rows = parseGics(value); if (active) { setGroups(rows); setPage(1); setStatus('live'); } })
      .catch(() => { if (active) setStatus('error'); })
      .finally(() => clearTimeout(timeout));
    return () => { active = false; clearTimeout(timeout); controller.abort(); };
  }, [retry]);
  const matching = groups.filter(group => {
    const kind = production(group);
    return (filter === 'all' || filter === kind) && searchText(group.name + ' ' + labels[kind]).includes(searchText(query.trim()));
  }).sort((a, b) => a.name.localeCompare(b.name, lang));
  const pages = Math.max(1, Math.ceil(matching.length / 6));
  const current = Math.min(page, pages);
  return <section className="gic-catalogue" aria-label={fr ? 'Catalogue des GIC' : 'GIC catalogue'}>
    <div className="catalogue-tools">
      <label className="catalogue-search"><Search size={18} aria-hidden="true" /><span className="sr-only">{fr ? 'Rechercher un GIC ou un produit' : 'Search groups or produce'}</span><input type="search" value={query} placeholder={fr ? 'Un groupement, un produit…' : 'A group, a product…'} onChange={e => { setQuery(e.target.value); setPage(1); }} /></label>
      <label><span className="sr-only">{fr ? 'Filtrer par produit' : 'Filter by produce'}</span><select value={filter} onChange={e => { setFilter(e.target.value); setPage(1); }}><option value="all">{fr ? 'Tous les produits' : 'All produce'}</option>{Object.entries(labels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
    </div>
    <p className="catalogue-status" role="status">{status === 'loading' ? (fr ? 'Actualisation du catalogue…' : 'Updating the catalogue…') : status === 'error' ? (fr ? 'Actualisation indisponible. Les fiches affichées restent consultables.' : 'Updates are unavailable. The displayed profiles remain accessible.') : `${matching.length} ${fr ? 'groupement(s)' : 'group(s)'}`}{status === 'error' && <button onClick={() => setRetry(n => n + 1)}>{fr ? 'Réessayer' : 'Retry'}</button>}</p>
    <div className="catalogue-grid">
      {matching.slice((current - 1) * 6, current * 6).map(group => {
        const kind = production(group);
        const Icon = kind === 'pineapple' ? Sprout : kind === 'cassava' ? Leaf : Users;
        const description = kind === 'pineapple' ? (fr ? 'Culture et vente d’ananas. Rencontrez les producteurs et échangez sur votre approvisionnement.' : 'Pineapple growing and sales. Meet the producers and discuss your sourcing needs.') : kind === 'cassava' ? (fr ? 'Culture et transformation du manioc. Découvrez un groupement qui valorise sa production.' : 'Cassava growing and processing. Discover a group adding value to its crops.') : (fr ? 'Découvrez ce groupement de producteurs. Contactez Si-Tcha AI pour connaître ses activités.' : 'Meet this farming group. Contact Si-Tcha AI to learn about its activities.');
        return <article className={`catalogue-card catalogue-${kind}`} key={group.id}>
          <div className="catalogue-art" aria-hidden="true"><Icon size={64} strokeWidth={1} /><span>{kind === 'other' ? 'GIC' : labels[kind]}</span></div>
          <div className="catalogue-card-body"><p className="catalogue-kicker">{fr ? 'Groupement de producteurs' : 'Farming group'}</p><h2>{group.name}</h2><p>{description}</p>{kind !== 'other' && <ul className="catalogue-tags"><li>{labels[kind]}</li><li>{kind === 'cassava' ? (fr ? 'Transformation' : 'Processing') : (fr ? 'Vente' : 'Sales')}</li></ul>}<a href={`mailto:contact@si-tcha.com?subject=${encodeURIComponent('GIC — ' + group.name)}`}>{fr ? 'Contacter via Si-Tcha AI' : 'Connect via Si-Tcha AI'} <ArrowUpRight size={16} aria-hidden="true" /></a></div>
        </article>;
      })}
    </div>
    {!matching.length && <p className="catalogue-empty">{fr ? 'Aucun groupement trouvé. Essayez un autre produit ou un autre nom.' : 'No groups found. Try another product or name.'}</p>}
    {pages > 1 && <nav className="catalogue-pagination" aria-label={fr ? 'Pages du catalogue' : 'Catalogue pages'}><button disabled={current === 1} onClick={() => setPage(current - 1)}>{fr ? 'Précédent' : 'Previous'}</button><span aria-live="polite">{current} / {pages}</span><button disabled={current === pages} onClick={() => setPage(current + 1)}>{fr ? 'Suivant' : 'Next'}</button></nav>}
    <p className="catalogue-note">{fr ? 'Pour connaître les produits disponibles, les volumes et les conditions de vente, échangez avec notre équipe.' : 'Ask our team about available produce, volumes and sales terms.'}</p>
  </section>;
}
