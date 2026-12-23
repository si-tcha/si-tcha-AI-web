import * as Dialog from '@radix-ui/react-dialog';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Leaf, Sprout, Users, Search, ZoomIn, X } from 'lucide-react';
import { featuredGics, GIC_API, parseGics, production, searchText, declaredProducts, PAGE_SIZE, type Gic } from '../data/gicCatalogue';

export default function GicCatalogue({ lang }: { lang: 'fr' | 'en' }) {
  const [selectedGroup, setSelectedGroup] = useState<Gic | null>(null);
  const [zoom, setZoom] = useState<Gic | null>(null);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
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
    return (filter === 'all' || filter === kind) && searchText(group.name + ' ' + (group.activities ?? '') + ' ' + labels[kind]).includes(searchText(query.trim()));
  }).sort((a, b) => a.name.localeCompare(b.name, lang));
  const pages = Math.max(1, Math.ceil(matching.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  return <section className="gic-catalogue" aria-label={fr ? 'Catalogue des GIC' : 'GIC catalogue'}>
    <div className="catalogue-tools">
      <label className="catalogue-search"><Search size={18} aria-hidden="true" /><span className="sr-only">{fr ? 'Rechercher un GIC ou un produit' : 'Search groups or produce'}</span><input type="search" value={query} placeholder={fr ? 'Un groupement, un produit…' : 'A group, a product…'} onChange={e => { setQuery(e.target.value); setPage(1); }} /></label>
      <label><span className="sr-only">{fr ? 'Filtrer par produit' : 'Filter by produce'}</span><select value={filter} onChange={e => { setFilter(e.target.value); setPage(1); }}><option value="all">{fr ? 'Tous les produits' : 'All produce'}</option>{Object.entries(labels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
    </div>
    <p className="catalogue-status" role="status">{status === 'loading' ? (fr ? 'Actualisation du catalogue…' : 'Updating the catalogue…') : status === 'error' ? (fr ? 'Actualisation indisponible. Les fiches affichées restent consultables.' : 'Updates are unavailable. The displayed profiles remain accessible.') : `${matching.length} ${fr ? 'groupement(s)' : 'group(s)'}`}{status === 'error' && <button onClick={() => setRetry(n => n + 1)}>{fr ? 'Réessayer' : 'Retry'}</button>}</p>
    <p className="catalogue-page-count">{fr ? '6 fiches maximum par page' : 'Up to 6 profiles per page'} · {current} / {pages}</p>
    <div className="catalogue-grid">
      {matching.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE).map(group => {
        const kind = production(group);
        const Icon = kind === 'pineapple' ? Sprout : kind === 'cassava' ? Leaf : Users;
        const description = group.activities || (kind === 'pineapple' ? (fr ? 'Culture et vente d’ananas. Rencontrez les producteurs et échangez sur votre approvisionnement.' : 'Pineapple growing and sales. Meet the producers and discuss your sourcing needs.') : kind === 'cassava' ? (fr ? 'Culture et transformation du manioc. Découvrez un groupement qui valorise sa production.' : 'Cassava growing and processing. Discover a group adding value to its crops.') : (fr ? 'Découvrez ce groupement de producteurs. Contactez Si-Tcha AI pour connaître ses activités.' : 'Meet this farming group. Contact Si-Tcha AI to learn about its activities.'));
        return <article className={`catalogue-card catalogue-${kind}`} key={group.id}>
          {group.image && !failedImages.has(group.id) ? <button className="catalogue-image" onClick={() => setZoom(group)} aria-label={`${fr ? 'Agrandir le logo de' : 'Enlarge logo of'} ${group.name}`}><img src={group.image} alt={group.name} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailedImages(previous => new Set(previous).add(group.id))} /><span><ZoomIn size={16} aria-hidden="true" /></span></button> : <div className="catalogue-art" aria-hidden="true"><Icon size={36} strokeWidth={1.3} /><span>{kind === 'other' ? 'GIC' : labels[kind]}</span></div>}
          <div className="catalogue-card-body"><p className="catalogue-kicker">{fr ? 'Groupement de producteurs' : 'Farming group'}</p><h2>{group.name}</h2><p className="catalogue-description" title={description}>{description}</p><div className="catalogue-tag-slot">{kind !== 'other' && <ul className="catalogue-tags"><li>{labels[kind]}</li></ul>}</div><button type="button" className="catalogue-discover" onClick={() => setSelectedGroup(group)} aria-label={`${fr ? 'Découvrir les produits de' : 'Discover produce from'} ${group.name}`}>{fr ? 'Découvrir les produits' : 'Discover their produce'} <ArrowUpRight size={16} aria-hidden="true" /></button></div>
        </article>;
      })}
    </div>
    {!matching.length && <p className="catalogue-empty">{fr ? 'Aucun groupement trouvé. Essayez un autre produit ou un autre nom.' : 'No groups found. Try another product or name.'}</p>}
    {pages > 1 && <nav className="catalogue-pagination" aria-label={fr ? 'Pages du catalogue' : 'Catalogue pages'}><button disabled={current === 1} onClick={() => setPage(current - 1)}>{fr ? 'Précédent' : 'Previous'}</button><span aria-live="polite">{current} / {pages}</span><button disabled={current === pages} onClick={() => setPage(current + 1)}>{fr ? 'Suivant' : 'Next'}</button></nav>}
    <p className="catalogue-note">{fr ? 'Pour connaître les produits disponibles, les volumes et les conditions de vente, échangez avec notre équipe.' : 'Ask our team about available produce, volumes and sales terms.'}</p>
    <Dialog.Root open={!!selectedGroup} onOpenChange={open => { if (!open) setSelectedGroup(null); }}><Dialog.Portal><Dialog.Overlay className="preference-overlay" /><Dialog.Content translate="no" className="preference-dialog produce-dialog">
      <p className="catalogue-kicker">{fr ? 'Du champ à votre table' : 'From field to table'}</p>
      <Dialog.Title className="download-title">{selectedGroup?.name}</Dialog.Title>
      <Dialog.Description className="download-intro">{fr ? 'Découvrez les cultures et le savoir-faire de ce groupement.' : 'Discover this farming group’s crops and expertise.'}</Dialog.Description>
      {selectedGroup?.image && <img className="produce-logo" src={selectedGroup.image} alt={selectedGroup.name} referrerPolicy="no-referrer" />}
      {selectedGroup && <><h3 className="produce-subtitle">{fr ? 'Leurs produits' : 'Their produce'}</h3>{declaredProducts(selectedGroup, lang).length > 0 && <ul className="produce-products">{declaredProducts(selectedGroup, lang).map(product => <li key={product}><Sprout size={20} aria-hidden="true" /><span>{product}</span></li>)}</ul>}<p className="produce-activities">{selectedGroup.activities || (fr ? 'Les produits de ce groupement seront précisés prochainement.' : 'More information about this group’s produce is coming soon.')}</p></>}
      <p className="produce-availability">{fr ? 'Disponibilités, volumes et dates de récolte à confirmer.' : 'Availability, volumes and harvest dates to be confirmed.'}</p>
      <Dialog.Close className="preference-button">{fr ? 'Revenir au catalogue' : 'Back to catalogue'}</Dialog.Close><Dialog.Close className="preference-close" aria-label={fr ? 'Fermer' : 'Close'}><X size={18} /></Dialog.Close>
    </Dialog.Content></Dialog.Portal></Dialog.Root>
    <Dialog.Root open={!!zoom} onOpenChange={open => { if (!open) setZoom(null); }}><Dialog.Portal><Dialog.Overlay className="catalogue-lightbox-overlay" /><Dialog.Content className="catalogue-lightbox"><Dialog.Title>{zoom?.name}</Dialog.Title><Dialog.Description className="sr-only">{fr ? 'Logo du groupement, vue agrandie.' : 'Enlarged farming group logo.'}</Dialog.Description>{zoom?.image && <img src={zoom.image} alt={zoom.name} referrerPolicy="no-referrer" />}<Dialog.Close className="preference-close" aria-label={fr ? 'Fermer' : 'Close'}><X size={20} /></Dialog.Close></Dialog.Content></Dialog.Portal></Dialog.Root>
  </section>;
}
