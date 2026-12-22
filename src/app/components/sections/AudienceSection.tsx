import { useSiteLanguage } from "../../hooks/useSiteLanguage";
import ResponsiveCard from "./ResponsiveCard";
import { Users, ShoppingBasket, Leaf } from "lucide-react";

export default function AudienceSection() {
  const { lang } = useSiteLanguage();
  const t = (en: string, fr: string) => lang === "fr" ? fr : en;
  return (
    <section translate="no" className="cowrie-surface py-24 px-6 bg-background" aria-labelledby="audience-title">
      <div className="max-w-7xl mx-auto">
        <div className="cowrie-copy max-w-3xl mb-10">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">{t("One connected agricultural ecosystem", "Un écosystème agricole connecté")}</span>
          <h2 id="audience-title" className="text-3xl lg:text-4xl font-bold mt-2">{t("Better coordination. Shared opportunity.", "Mieux coordonner. Avancer ensemble.")}</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Users, role: t("For farmers & GICs", "Agriculteurs et GIC"), title: t("Grow with a clearer route to market.", "Cultiver avec des débouchés en vue."), body: t("Bring your group’s production plans closer to real buyer needs. Receive practical advice by SMS and get support to formalize your cooperative—so you can approach markets and funding programs on stronger terms.", "Alignez vos cultures sur les besoins des acheteurs. Recevez des conseils par SMS et un accompagnement pour structurer votre groupement."), cta: t("Connect your farming group", "Présenter mon groupement") },
            { icon: ShoppingBasket, role: t("For buyers & wholesalers", "Acheteurs et grossistes"), title: t("Plan supply before the harvest.", "Préparer l’approvisionnement en amont."), body: t("Engage organized farming groups earlier. Align crop needs, expected volumes, and timing before planting, with the aim of building more predictable sourcing relationships.", "Échangez plus tôt avec les groupements sur les cultures, les volumes et les calendriers de livraison."), cta: t("Discuss your sourcing needs", "Décrire mes besoins") },
            { icon: Leaf, role: t("For agronomists", "Agronomes"), title: t("Bring expertise closer to the field.", "Rapprocher le conseil du terrain."), body: t("Combine your local knowledge with satellite and predictive insights to guide crop monitoring and timely advice. Help turn complex data into decisions farmers can act on.", "Croisez votre connaissance locale et les observations satellitaires pour guider le suivi des cultures et les interventions."), cta: t("Explore agronomic collaboration", "Collaborer avec Si-Tcha AI") },
          ].map(({ icon: Icon, role, title, body, cta }, index) => (
            <ResponsiveCard key={role} group="audience" header={<>
              <Icon className="w-6 h-6 text-primary mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">{role}</p>
              <h3 className="text-xl font-bold">{title}</h3>
            </>}>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{body}</p>
              <a href={(lang === "fr" ? ["/fr/agriculteurs-gic/", "/fr/acheteurs/", "/fr/agronomes/"] : ["/en/farmers-groups/", "/en/buyers/", "/en/agronomists/"])[index]} className="text-sm font-semibold text-primary">{cta} →</a>
            </ResponsiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}

