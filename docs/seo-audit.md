# Audit SEO de si-tcha.com

Contrôle du site public le 23 décembre 2026, puis renforcement des contrôles de compilation.

## Résultats constatés

- 18 URL du sitemap accessibles en HTTP 200, sans redirection vers une autre page.
- Titres et descriptions présents et uniques ; nom de marque Si-Tcha AI conservé.
- URL canoniques correspondant aux URL publiées.
- Open Graph et Twitter cohérents avec les titres, descriptions et URL de chaque page.
- JSON-LD Organization, WebSite et WebPage valides ; BreadcrumbList sur les pages internes et Article pour le NDVI.
- Hreflang réciproques pour les huit paires FR/EN, langues HTML correctes.
- Robots autorise l’exploration et déclare le sitemap ; pas de noindex sur les pages du sitemap.
- Image sociale accessible, HTTP redirigé vers HTTPS, URL inexistante renvoyant 404.

## Ajustements

Description de l’accueil et de l’organisation équilibrée entre vente avant production, suivi agricole, ressources et produits frais. Nom de site inchangé. Ajout du texte alternatif Twitter, localisation du texte alternatif social, locale Open Graph alternative et image Article. Contrôles de cohérence des métadonnées sociales ajoutés au check SEO.

## Search Console

Rattacher le site au compte Google de Si-Tcha AI (choix explicite du propriétaire). Le seul compte connecté lors du contrôle était un autre compte ; aucune propriété ne lui a été attribuée.

Après connexion : ajouter https://si-tcha.com/ comme propriété avec préfixe URL et valider par fichier HTML, ou si-tcha.com comme propriété Domaine avec TXT DNS. Conserver la preuve de validation. Soumettre https://si-tcha.com/sitemap.xml, inspecter l’accueil et les pages principales, puis demander leur indexation si nécessaire. L’inscription ou la demande ne garantit ni l’indexation ni un classement.

## Limites et suivi

Cet audit technique ne prouve pas l’indexation Google : consulter les rapports Search Console une fois la propriété validée. Les performances terrain et les résultats enrichis nécessitent leurs rapports dédiés. L’accueil et l’article changent de langue à la même URL ; des URL linguistiques distinctes pour ces deux contenus restent une amélioration possible. Ne pas créer de hreflang vers des URL inexistantes.
