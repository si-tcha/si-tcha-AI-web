import HeroMessages from "./HeroMessages";
import { useSiteLanguage } from "../../hooks/useSiteLanguage";
import { ArrowRight } from "lucide-react";
import androidRelease from '../../data/androidRelease.json';
import AndroidDownloadButton from '../AndroidDownloadButton';
import BackgroundArea from "@/assets/area.webp";

export default function HeroSection() {
  const { lang } = useSiteLanguage();
  return (
    <section className="hero-section relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" style={{ background: "var(--background)" }}>
        <img
          src={BackgroundArea}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover"
        />
        {/* Warm gradient overlay matching the logo's orange-to-forest palette */}
        <div className="absolute inset-0"
          style={{
            background: "var(--hero-overlay)"
          }}
        />
        <div className="absolute inset-0"
          style={{
            background: "var(--hero-shade)"
          }}
        />
      </div>

      <div className="hero-layout relative max-w-7xl mx-auto px-6 pt-20 pb-6 flex justify-center items-center w-full">

        {/* Centered headline and actions */}
        <div className="hero-content w-full max-w-4xl text-center">
          <HeroMessages />

          <div className="hero-actions flex flex-wrap justify-center gap-4">
            {androidRelease.enabled ? <AndroidDownloadButton lang={lang} variant="hero" /> : <a href="#investors" className="site-cta app-download-hero">{lang === 'fr' ? 'Devenir partenaire' : 'Become a partner'}<ArrowRight size={16} /></a>}
            <a
              href={lang === "fr" ? "/fr/agriculteurs-gic/" : "/en/farmers-groups/"}
              className="site-cta inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ border: "1px solid var(--hero-muted)", color: "var(--hero-foreground)" }}>
              <span translate="no">{lang === "fr" ? "Voir les producteurs" : "Meet the growers"}</span>
            </a>
          </div>


          {/* Stats */}
          <div className="hero-stats hidden md:grid grid-cols-3 gap-8 mt-8 pt-6"
            style={{ borderTop: "1px solid rgba(var(--text-rgb),0.1)" }}>
            {[{ val: "5", label: lang === 'fr' ? 'GIC dans le pilote' : "GICs in the pilot" }, { val: lang === "fr" ? "Cameroun" : "Highlands", label: lang === 'fr' ? 'Hautes Terres du Cameroun' : "Cameroon pilot region" }, { val: "SMS", label: lang === 'fr' ? 'Sur téléphone simple' : "Reaching basic phones" }].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>{s.val}</div>
                <div className="text-xs mt-0.5 font-medium" style={{ color: "var(--muted-foreground)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Mist blends the landscape into the pilot section. */}
      <div className="hero-mist" aria-hidden="true" />
    </section>
  );
}

