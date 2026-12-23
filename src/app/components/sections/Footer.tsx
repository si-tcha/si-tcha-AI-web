import { ImageWithFallback } from "../figma/ImageWithFallback";
import logoImage from "@/assets/logo.png";
import { navLinks } from "../../data/navigation";
import { seoPages } from "../../data/seoPages";
import { useSiteLanguage } from "../../hooks/useSiteLanguage";
import LegalLinks from '../LegalLinks';

const pageLabels: Record<string, string> = {
  "farmers-groups": "Farmers & GICs", "agriculteurs-gic": "Agriculteurs et GIC",
  buyers: "Buyers", acheteurs: "Acheteurs", agronomists: "Agronomists", agronomes: "Agronomes",
  investors: "Investors", investisseurs: "Investisseurs", project: "Our project", projet: "Notre projet",
  pilot: "The pilot", pilote: "Le pilote",
};

export default function Footer() {
  const { lang } = useSiteLanguage();
  const t = (en: string, fr: string) => lang === "fr" ? fr : en;
  return (
    <footer translate="no" className="py-16 px-6" style={{ background: "var(--footer-background)", color: "#FFFFFF" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <ImageWithFallback
                src={logoImage}
                alt={t("Si-Tcha AI logo", "Logo Si-Tcha AI")}
                translate="no"
                className="w-9 h-9 rounded-full object-cover"
                loading="lazy"
              />
              <span data-brand translate="no" className="font-bold text-lg" style={{ color: "#FFFFFF" }}>Si-Tcha AI</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,0.72)" }}>
              {t("Sell before you produce. Better crop monitoring, wiser resource use and fresh produce connected to buyers in Cameroon.","Vendre avant de produire. Des cultures mieux suivies, des ressources préservées et des produits frais reliés aux acheteurs au Cameroun.")}
            </p>
            <div className="flex items-center gap-2 mt-5">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#F3A261" }} />
              <span className="text-xs" style={{ fontFamily: '"DM Mono", monospace', color: "rgba(255,255,255,0.72)" }}>
                {t("Built for rural access", "Conçu pour l’accès rural")}
              </span>
            </div>
          </div>

          {/* Sitemap */}
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-widest mb-5"
              style={{ color: "rgba(255,255,255,0.72)" }}>
              {t("Sitemap","Navigation")}
            </div>
            <div className="flex flex-col gap-2.5">
              {["Home", "Pilot", "About", "Investors", "Partners", "Contact"].map((link) => (
                <a key={link} href={navLinks[link] || "#"}
                  className="text-sm transition-colors"
                  style={{ color: "rgba(255,255,255,0.72)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#F3A261")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.72)")}>
                  {t(link, ({Home:"Accueil",Pilot:"Pilote",About:"À propos",Investors:"Investisseurs",Partners:"Partenaires",Contact:"Contact"} as Record<string,string>)[link])}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-widest mb-5"
              style={{ color: "rgba(255,255,255,0.72)" }}>
              {"Contact"}
            </div>
            <div className="flex flex-col gap-3 text-sm" style={{ color: "rgba(255,255,255,0.72)" }}>
              <a href="mailto:contact@si-tcha.com">contact@si-tcha.com</a>
              <a href="tel:+237670463484">+237 670 463 484</a>
              <span className="text-xs mt-1 leading-relaxed" style={{ color: "rgba(255,255,255,0.72)" }}>
                {t("Yaoundé, Cameroon", "Yaoundé, Cameroun")}
              </span>
            </div>
          </div>
        </div>

        <div translate="no" lang={lang} className="react-interactive mb-10 pt-8 border-t border-white/10">
          <p className="font-semibold mb-4">{lang === "fr" ? "Découvrir Si-Tcha AI" : "Explore Si-Tcha AI"}</p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 text-sm">
            {seoPages.filter(page => !page.category && (page.lang === lang || Boolean(page.articleHtml))).map(page => (
              <li key={page.path}>
                <a className="hover:underline underline-offset-4" href={page.path} hrefLang={page.lang}>
                  {page.articleHtml ? (lang === "fr" ? "Comprendre le NDVI" : "Understanding NDVI") : pageLabels[page.path.split("/")[2]]}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {/* Bottom bar */}
        <LegalLinks lang={lang} />
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.72)" }}>{t("© 2026 Si-Tcha AI SARL. All rights reserved.","© 2026 Si-Tcha AI SARL. Tous droits réservés.")}</span>
          <span className="text-xs" style={{ fontFamily: '"DM Mono", monospace', color: "rgba(255,255,255,0.72)" }}>
            {t("Rooted in Cameroon. Built for rural opportunity.","Ancré au Cameroun. Au service des territoires ruraux.")}
          </span>
        </div>
      </div>
    </footer>
  );
}
