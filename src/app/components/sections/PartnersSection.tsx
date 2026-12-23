import { useSiteLanguage } from "../../hooks/useSiteLanguage";
import ResponsiveCard from "./ResponsiveCard";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import AuCieffaLogo from "@/assets/au-cieffa.jpg";
import AfribaPayLogo from "@/assets/afribapay.jpg";
import LeTextoLogo from "@/assets/letexto.png";
import MinaderLogo from "@/assets/minader.jpg";

const makePartners = (t: (en: string, fr: string) => string) => [
  {
    name: "AU CIEFFA / AU GO-GAL",
    logo: AuCieffaLogo,
    role: t("Support & mentorship", "Appui et mentorat"),
    description: t("Support and mentorship helping Si-Tcha develop its approach, build strategic connections, and prepare for its next stage of growth.", "Un appui et du mentorat pour développer l’approche et renforcer les liens stratégiques de Si-Tcha AI."),
  },
  {
    name: "AfribaPay",
    logo: AfribaPayLogo,
    role: t("Financial & payments partner", "Services financiers et paiements"),
    description: t("Payment APIs covering 16 African countries enable farmers to receive harvest proceeds directly through the app and pay for seeds, agricultural inputs, and production machinery. The integration supports clear bookkeeping and helps cooperative groups manage and redistribute funds.", "Des services de paiement pour accompagner les encaissements, les dépenses de production et la gestion des fonds des groupements."),
  },
  {
    name: "MINADER",
    logo: MinaderLogo,
    role: t("Strategic & institutional partner", "Accompagnement institutionnel"),
    description: t("Cameroon’s Ministry of Agriculture and Rural Development helps GICs navigate the administrative procedures needed to access funding and grants through agricultural programs and projects that support farmers and advance the sector.", "Un accompagnement des GIC dans les démarches administratives liées aux programmes agricoles et aux demandes de financement."),
  },
  {
    name: "LeTexto",
    logo: LeTextoLogo,
    role: t("SMS delivery partner", "Diffusion de SMS"),
    description: t("SMS routing supports the delivery of agronomic insights and alerts to farmers on basic mobile phones, helping useful information reach rural communities without mobile internet.", "L’acheminement des conseils et alertes par SMS sur les téléphones simples, sans dépendre d’Internet mobile."),
  },
];

export default function PartnersSection() {
  const { lang } = useSiteLanguage();
  const t = (en: string, fr: string) => lang === "fr" ? fr : en;
  return (
    <section translate="no" id="partners" className="cowrie-surface py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="cowrie-copy text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">{t("Our partner ecosystem", "Notre écosystème de partenaires")}</span>
          <h2 className="text-3xl lg:text-4xl font-bold mt-2">{t("The partnerships behind every growing season.", "Des expertises qui se complètent.")}</h2>
          <p className="text-muted-foreground mt-4 text-sm max-w-2xl mx-auto leading-relaxed"><span className="hidden md:inline">{t("From mentorship and farmer communication to payments and access to funding programs, our partners help connect production with markets and stronger cooperative finances.", "Mentorat, communication, paiements et programmes agricoles : des appuis complémentaires au service du terrain.")}</span><span className="md:hidden">{t("Mentorship, payments, public programs and SMS: complementary expertise.", "Mentorat, paiements, accompagnement public et SMS.")}</span></p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {makePartners(t).map(({ name, logo, role, description }) => (
            <ResponsiveCard key={name} group="partners" className="partner-accordion" header={<>
              <div className="partner-logo w-48 h-24 rounded-xl bg-white border border-border/50 p-3 mb-6 flex items-center justify-center">
                <ImageWithFallback src={logo} alt={lang === "fr" ? `Logo ${name}` : `${name} logo`} className="max-w-full max-h-full object-contain" loading="lazy" />
              </div>
              <p className="partner-role text-xs font-semibold uppercase tracking-widest text-primary mb-2">{role}</p>
              <h3 className="font-bold text-xl">{name}</h3>
            </>}>
              <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            </ResponsiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}


