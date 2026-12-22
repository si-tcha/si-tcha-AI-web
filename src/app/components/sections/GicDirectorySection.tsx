import { useSiteLanguage } from "../../hooks/useSiteLanguage";
import ResponsiveCard from "./ResponsiveCard";
import { ArrowRight, Sprout, Users, MapPin } from "lucide-react";

export default function GicDirectorySection() {
  const { lang } = useSiteLanguage();
  const t = (en: string, fr: string) => lang === "fr" ? fr : en;
  return (
    <section translate="no" id="gics" className="cowrie-surface py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="cowrie-copy max-w-3xl mb-10">
        <span className="text-xs font-semibold tracking-widest uppercase text-primary">{t("The pilot in Cameroon", "Le pilote au Cameroun")}</span>
        <h2 className="text-3xl lg:text-4xl font-bold mt-2 mb-5">{t("Rooted in real farming communities.", "Ancré dans les communautés agricoles.")}</h2>
        <p className="text-muted-foreground max-w-2xl leading-relaxed mb-10">
          <span className="hidden md:inline">{t("Si-Tcha AI’s functioning pilot serves five selected Common Initiative Groups (GICs) in Cameroon’s Highlands. The focus is practical: coordinate potato and market garden production, connect growers with demand, and make useful advice accessible beyond the internet.", "Le pilote de Si-Tcha AI réunit cinq GIC sélectionnés dans les Hautes Terres du Cameroun : planifier les cultures, relier les producteurs aux acheteurs et rendre le conseil accessible par SMS.")}</span><span className="md:hidden">{t("A Cameroon Highlands pilot connecting farming groups, crop planning and buyers.", "Un pilote dans les Hautes Terres, entre GIC, suivi des cultures et acheteurs.")}</span>
        </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Users, title: t("5 selected GICs", "5 GIC sélectionnés"), body: t("A focused cooperative pilot to test and refine the model with farming groups.", "Un pilote ciblé pour tester et améliorer le modèle avec les groupements.") },
            { icon: MapPin, title: t("Cameroon’s Highlands", "Les Hautes Terres du Cameroun"), body: t("A local starting point for learning how market coordination and rural access work together.", "Un ancrage local pour rapprocher accès rural et débouchés.") },
            { icon: Sprout, title: t("Potatoes & market garden produce", "Pommes de terre et maraîchage"), body: t("An initial focus on crops where production planning and timely market access matter.", "Des cultures où la planification et le calendrier de vente comptent.") },
          ].map(({ icon: Icon, title, body }) => (
            <ResponsiveCard key={title} group="pilot" header={<div className="flex items-center gap-3"><Icon className="w-6 h-6 text-primary shrink-0" /><h3 className="font-bold text-lg">{title}</h3></div>}>
              <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
            </ResponsiveCard>
          ))}
        </div>
        <a href="#contact" className="inline-flex items-center gap-2 text-primary font-semibold text-sm mt-8">{t("Discuss pilot participation", "Échanger sur le pilote")} <ArrowRight className="w-4 h-4" /></a>
      </div>
    </section>
  );
}

