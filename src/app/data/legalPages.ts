import type { SeoPage } from './seoPages';

export const company = {
  name: 'SI-TCHA AI SARL',
  address: 'Messassi / Station Neptune, Yaoundé, Cameroun',
  rccm: 'CM-NSI-01-2025-B12-01632', niu: 'M122518269677A',
  representative: 'MBEUKOU LENGUE SANDRA',
};

export const legalPages: SeoPage[] = [
  { path: '/fr/mentions-legales/', alternate: '/en/legal-notice/', lang: 'fr', category: 'legal',
    title: 'Mentions légales — Si-Tcha AI', description: 'Identification de SI-TCHA AI SARL, coordonnées professionnelles, immatriculation et hébergeur du site officiel Si-Tcha AI.',
    heading: 'Mentions légales', intro: 'Les informations sur l’éditeur et l’hébergement du site si-tcha.com.',
    sections: [
      { title: 'Éditeur du site', body: `${company.name}, société à responsabilité limitée. Siège social : ${company.address}. Représentante légale : ${company.representative}, gérante.` },
      { title: 'Immatriculation', body: `RCCM : ${company.rccm}, immatriculation du 17 décembre 2025 à Yaoundé. Numéro d’identifiant unique (NIU) : ${company.niu}. Activité : conception de logiciels pour les agriculteurs.` },
      { title: 'Contact professionnel', body: 'Pour toute question concernant le site ou les données personnelles : contact@si-tcha.com. Téléphone de contact du site : +237 670 463 484.' },
      { title: 'Hébergement', body: 'LWS (Ligne Web Services), SAS au capital de 500 000 euros, 10 rue Penthièvre, 75008 Paris, France. RCS Paris B 851 993 683. Site : www.lws.fr.' },
      { title: 'Contenus et droits', body: 'Les contenus, illustrations et signes distinctifs de Si-Tcha AI sont protégés selon les droits applicables. Les images et ressources de tiers conservent leurs crédits et licences respectifs. Toute réutilisation doit respecter ces droits.' },
      { title: 'Informations et application Android', body: 'Les contenus présentent le projet et ses services ; ils ne constituent pas une garantie de rendement, de prix ou de résultat financier. L’APK est proposé depuis le domaine officiel avec son numéro de version et son empreinte. Conservez les protections Android activées et ne poursuivez pas une installation signalée comme risquée sans examen du problème.' },
    ], cta: 'Contacter Si-Tcha AI',
  },
  { path: '/en/legal-notice/', alternate: '/fr/mentions-legales/', lang: 'en', category: 'legal',
    title: 'Legal notice — Si-Tcha AI', description: 'Company identification, registration, business contact details and hosting information for the official Si-Tcha AI website.',
    heading: 'Legal notice', intro: 'Information about the publisher and hosting of si-tcha.com.',
    sections: [
      { title: 'Website publisher', body: `${company.name}, a limited liability company. Registered office: Messassi / Station Neptune, Yaoundé, Cameroon. Legal representative: ${company.representative}, manager.` },
      { title: 'Registration', body: `RCCM: ${company.rccm}, registered on 17 December 2025 in Yaoundé. Tax identifier (NIU): ${company.niu}. Business activity: software development for farmers.` },
      { title: 'Business contact', body: 'For questions about this website or personal data: contact@si-tcha.com. Website contact number: +237 670 463 484.' },
      { title: 'Hosting provider', body: 'LWS (Ligne Web Services), a French SAS with share capital of EUR 500,000, 10 rue Penthièvre, 75008 Paris, France. Paris trade register B 851 993 683. Website: www.lws.fr.' },
      { title: 'Content and intellectual property', body: 'Si-Tcha AI content, illustrations and branding are protected by applicable rights. Third-party images and resources retain their respective credits and licences. Any reuse must respect these rights.' },
      { title: 'Information and Android app', body: 'Website content presents the project and its services; it does not guarantee yields, prices or financial results. The APK is provided from the official domain with its version and checksum. Keep Android protections enabled and investigate security warnings before proceeding with installation.' },
    ], cta: 'Contact Si-Tcha AI',
  },
  { path: '/fr/confidentialite/', alternate: '/en/privacy/', lang: 'fr', category: 'legal',
    title: 'Confidentialité et cookies — Si-Tcha AI', description: 'Comprendre les préférences de langue, le stockage nécessaire et les données envoyées via le formulaire de contact de Si-Tcha AI.',
    heading: 'Confidentialité et cookies', intro: 'Des préférences utiles, sans traceur publicitaire ni mesure d’audience intégrée.',
    sections: [
      { title: 'Responsable et contact', body: `${company.name}, ${company.address}, est responsable des traitements liés à ce site. Pour une demande d’accès, de correction ou de suppression : contact@si-tcha.com. Ne transmettez pas de document d’identité sans demande justifiée.` },
      { title: 'Préférences nécessaires', body: 'Le choix FR ou EN est proposé au début de chaque session de visite. Le cookie de session si_tcha_lang conserve la langue pendant la navigation, sans durée de conservation de 180 jours. Une préférence de session évite de redemander la langue pendant la navigation et les rechargements dans le même onglet. Il est limité au site, avec SameSite=Lax et Secure en HTTPS. La clé locale si-tcha.privacy.until mémorise pendant 180 jours que vous avez fermé l’information de confidentialité. Ces réglages ne servent pas au profilage. Vous pouvez les réinitialiser via « Cookies » en pied de page ou les supprimer dans votre navigateur.' },
      { title: 'Services au chargement', body: 'Aucun outil de publicité, pixel social ou service de mesure d’audience n’est intégré. Les textes FR/EN et les polices sont servis avec le site ; aucun appel automatique à Weglot ou Google Fonts n’est nécessaire. Le catalogue interroge l’API publique Si-Tcha AI hébergée sur Railway pour afficher les noms des GIC ; ce service reçoit les informations techniques nécessaires à la connexion. L’hébergement LWS peut traiter des informations techniques de connexion pour fournir et sécuriser le service.' },
      { title: 'Formulaire de contact', body: 'Lors de l’envoi, votre nom, e-mail, organisation si renseignée, objet et message sont transmis à Si-Tcha AI via Formspree afin de répondre à votre demande. Les données restent dans le formulaire tant que vous ne l’envoyez pas ; aucune inscription publicitaire n’est effectuée. Évitez de saisir des données sensibles inutiles.' },
      { title: 'Destinataires et conservation', body: 'Les demandes sont destinées à l’équipe Si-Tcha AI chargée d’y répondre et au prestataire technique Formspree. LWS héberge le site en France ; ces services peuvent impliquer un traitement hors du Cameroun. Les échanges sont conservés pour le traitement et le suivi nécessaires de la demande, sous réserve des obligations applicables. Contactez-nous pour connaître la situation de votre demande ou exercer vos droits.' },
      { title: 'Liens externes et application', body: 'WhatsApp ou un lien externe n’est ouvert que si vous cliquez. Le téléchargement de l’APK transmet les informations techniques nécessaires au serveur, sans inscription automatique. Cette politique concerne le site vitrine ; elle ne remplace pas l’information sur les données et permissions de l’application Android.' },
    ], cta: 'Une question sur vos données ?',
  },
  { path: '/en/privacy/', alternate: '/fr/confidentialite/', lang: 'en', category: 'legal',
    title: 'Privacy and cookies — Si-Tcha AI', description: 'How Si-Tcha AI handles language preferences, necessary browser storage and messages submitted through the website contact form.',
    heading: 'Privacy and cookies', intro: 'Useful preferences, without integrated advertising or audience measurement trackers.',
    sections: [
      { title: 'Controller and contact', body: `${company.name}, Messassi / Station Neptune, Yaoundé, Cameroon, is responsible for data processing associated with this website. For access, correction or deletion requests: contact@si-tcha.com. Do not send identity documents unless specifically and justifiably requested.` },
      { title: 'Necessary preferences', body: 'FR or EN selection is offered at the start of each visit session. The si_tcha_lang session cookie keeps the language during navigation, without a 180-day retention period. A session preference avoids asking again during navigation and reloads in the same tab. It is limited to this site, with SameSite=Lax and Secure over HTTPS. The local si-tcha.privacy.until key remembers for 180 days that you closed the privacy notice. These preferences are not used for profiling. Reset them using “Cookies” in the footer or remove them in your browser.' },
      { title: 'Services on page load', body: 'No advertising tool, social pixel or audience measurement service is integrated. FR/EN text and fonts are served with the website; automatic requests to Weglot or Google Fonts are not needed. The catalogue requests public GIC names from the Si-Tcha AI API hosted on Railway; this service receives the technical information needed for the connection. Hosting provider LWS may process technical connection information to deliver and secure the service.' },
      { title: 'Contact form', body: 'When submitted, your name, email, organisation if entered, subject and message are sent to Si-Tcha AI through Formspree to respond to your enquiry. Data stays in the form until you submit it; there is no automatic marketing subscription. Avoid entering unnecessary sensitive information.' },
      { title: 'Recipients and retention', body: 'Enquiries are intended for the Si-Tcha AI team handling your request and the technical provider Formspree. LWS hosts the website in France; these services may involve processing outside Cameroon. Correspondence is retained as needed to handle and follow up the enquiry, subject to applicable obligations. Contact us for information about your enquiry or to exercise your rights.' },
      { title: 'External links and app', body: 'WhatsApp or another external service opens only when you click its link. Downloading the APK sends the technical information needed by the server, without automatic registration. This policy covers the presentation website; it does not replace the Android app’s information about its own data processing and permissions.' },
    ], cta: 'Ask about your data',
  },
];
