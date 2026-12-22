import { useState } from 'react';
import { Leaf, ShoppingBasket, CloudSun, Wallet, ArrowUpRight } from 'lucide-react';
import { useSiteLanguage } from '../../hooks/useSiteLanguage';

export default function ProjectLandscape() {
  const { lang } = useSiteLanguage();
  const [active, setActive] = useState(0);
  const fr = lang === 'fr';
  const items = [
    { icon: Leaf, title: fr ? 'Prendre soin du vivant' : 'Care for living soil', text: fr ? 'Observer les parcelles pour mieux raisonner l’eau et les intrants.' : 'Observe plots to make better decisions about water and inputs.' },
    { icon: ShoppingBasket, title: fr ? 'Relier les récoltes aux marchés' : 'Connect harvests and markets', text: fr ? 'Rapprocher les producteurs et les acheteurs dès les premiers semis.' : 'Bring farmers and buyers together from the first seeds.' },
    { icon: CloudSun, title: fr ? 'Composer avec le climat' : 'Work with the weather', text: fr ? 'Adapter les interventions aux conditions de la saison.' : 'Adapt field work to the conditions of the season.' },
    { icon: Wallet, title: fr ? 'Cultiver une vision claire' : 'Grow with a clear picture', text: fr ? 'Suivre les dépenses et comprendre le bilan de chaque récolte.' : 'Track expenses and understand the results of each harvest.' },
  ];
  return <div translate="no" className="project-landscape" aria-label={fr ? 'Explorer les axes de Si-Tcha AI' : 'Explore what Si-Tcha AI connects'}>
    <div className="landscape-caption"><span className="landscape-dot" />{fr ? 'Le terrain, au centre.' : 'The field comes first.'}<span>Si-Tcha AI</span></div>
    <div className="landscape-art">
      <svg viewBox="0 0 440 350" role="img" aria-label={fr ? 'Illustration de parcelles, d’eau et de cultures reliées' : 'Illustrated connected fields, water and crops'}>
        <defs><linearGradient id="land-sky" x2="0" y2="1"><stop stopColor="#f9f4df" /><stop offset="1" stopColor="#e1eddb" /></linearGradient><pattern id="land-rows" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-25)"><path d="M0 0V18" stroke="#e4eda8" strokeWidth="5" /></pattern><pattern id="land-crops" width="30" height="28" patternUnits="userSpaceOnUse"><path d="M15 24V12m0 7C3 20 3 7 15 12m0 3c13 1 13-12 0-6" fill="none" stroke="#acc48c" strokeWidth="2" /></pattern></defs>
        <rect width="440" height="350" rx="24" fill="url(#land-sky)" /><circle cx="345" cy="62" r="28" fill="#f0ac5f" />
        <path d="M0 128 94 65l106 82 84-66 156 83v186H0Z" fill="#b8cbae" /><path d="M0 175 158 102l125 82 157-48v214H0Z" fill="#91ad81" />
        <path d="m18 218 153-69 100 67-155 78Z" fill="#47754a" stroke="#edf0da" strokeWidth="4" /><path d="m18 218 153-69 100 67-155 78Z" fill="url(#land-crops)" />
        <path d="m288 175 139-25 2 116-111 22-66-46Z" fill="#557e40" stroke="#edf0da" strokeWidth="4" /><path d="m288 175 139-25 2 116-111 22-66-46Z" fill="url(#land-rows)" opacity=".75" />
        <path d="m129 305 114-63 68 47-68 61H97Z" fill="#cb8d4c" stroke="#edf0da" strokeWidth="4" /><path d="m0 267 101 48-30 35H0Z" fill="#769858" stroke="#edf0da" strokeWidth="4" />
        <path d="M226 112c-46 25 29 54-6 91s29 46 20 73-42 48-44 74" fill="none" stroke="#dbe9d6" strokeWidth="15" /><path d="M226 112c-46 25 29 54-6 91s29 46 20 73-42 48-44 74" fill="none" stroke="#7caaa0" strokeWidth="7" />
        <path d="M64 223q83-137 224-5t105 57" fill="none" stroke="#f9f4df" strokeWidth="2" strokeDasharray="5 7" />
        <g transform="translate(86 131)"><path d="M0 45V4" stroke="#695538" strokeWidth="5" /><circle cy="3" r="19" fill="#295738" /><circle cx="-12" cy="12" r="15" fill="#376b43" /><circle cx="12" cy="13" r="15" fill="#376b43" /></g>
        <g transform="translate(353 112)"><path d="M0 40V4" stroke="#695538" strokeWidth="4" /><circle cy="2" r="17" fill="#295738" /><circle cx="-12" cy="10" r="12" fill="#376b43" /><circle cx="12" cy="10" r="12" fill="#376b43" /></g>
      </svg>
      <div className="landscape-hotspots">{items.map(({ icon: Icon, title }, i) => <button key={i} className={`landscape-node landscape-node-${i}`} aria-label={title} aria-pressed={active === i} onClick={() => setActive(i)}><Icon size={20} /><span className="sr-only">{title}</span></button>)}</div>
    </div>
    <div className="landscape-story" aria-live="polite" aria-atomic="true"><div><p className="landscape-index">0{active + 1} / 04</p><h2>{items[active].title}</h2><p>{items[active].text}</p></div><ArrowUpRight size={22} aria-hidden="true" /></div>
    <p className="landscape-hint">{fr ? 'Touchez une icône pour explorer.' : 'Tap an icon to explore.'}</p>
  </div>;
}
