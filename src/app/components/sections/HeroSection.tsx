import HeroMessages from "./HeroMessages";
import ResponsiveCard from "./ResponsiveCard";
import { useWeglot } from "../../hooks/useWeglot";
import FarmerDashboard from "./FarmerDashboard";
import { ArrowRight, Download } from "lucide-react";
import androidRelease from '../../data/androidRelease.json';
import AndroidDownloadInfo from '../AndroidDownloadInfo';
import BackgroundArea from "@/assets/area.webp";

export default function HeroSection() {
  const { lang } = useWeglot();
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

      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-6 grid grid-cols-1 lg:grid-cols-[1fr_390px] gap-10 xl:gap-16 items-center w-full">

        {/* Left: headline */}
        <div>
          <HeroMessages />

          <div className="flex flex-wrap gap-4">
            <a href={androidRelease.enabled ? `/downloads/${androidRelease.filename}` : '#investors'} download={androidRelease.enabled ? androidRelease.filename : undefined} className="site-cta inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all active:scale-95 hover:brightness-110"
              style={{ background: "var(--primary)", color: "var(--primary-foreground)", boxShadow: "0 8px 24px rgba(var(--brand-orange-rgb),0.35)" }}>
              <span translate="no">{androidRelease.enabled ? (lang === 'fr' ? 'Télécharger l’app Android' : 'Download Android app') : (lang === "fr" ? "Devenir partenaire" : "Become a partner")}</span>
              {androidRelease.enabled ? <Download className="w-4 h-4 shrink-0" /> : <ArrowRight className="w-4 h-4 shrink-0" />}
            </a>
            <a
              href="#contact"
              className="site-cta inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ border: "1px solid var(--hero-muted)", color: "var(--hero-foreground)" }}>
              <span translate="no">{lang === "fr" ? "Nous rejoindre" : "Join us"}</span>
            </a>
          </div>

          <AndroidDownloadInfo lang={lang} />

          {/* Stats */}
          <div className="hero-stats hidden md:grid grid-cols-3 gap-8 mt-8 pt-6"
            style={{ borderTop: "1px solid rgba(var(--text-rgb),0.1)" }}>
            {[{ val: "5", label: "GICs in the pilot" }, { val: "Highlands", label: "Cameroon pilot region" }, { val: "SMS", label: "Reaching basic phones" }].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>{s.val}</div>
                <div className="text-xs mt-0.5 font-medium" style={{ color: "var(--muted-foreground)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 w-full min-w-0"><ResponsiveCard group="dashboard" className="dashboard-accordion" header={<span translate="no" className="font-semibold">{lang === "fr" ? "Explorer le tableau de bord" : "Explore the dashboard"}</span>}><FarmerDashboard /></ResponsiveCard></div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
        style={{ background: "linear-gradient(to top, #0B2D1B 0%, transparent 100%)" }} />
    </section>
  );
}

