# Catalogue public des GIC

Pages FR et EN : composant GicCatalogue, données gicCatalogue.ts.
GET public /api/gics fournit id, nom, activitesPrincipales et logoURL après déploiement du commit backend d72acc7. CORS autorise le site. Aucun compte admin, token, leader, contact personnel ou donnée de parcelle utilisé.

Les nouveaux GIC apparaissent automatiquement à la consultation. Recherche par nom/produit, filtres, six cartes par page. Les activités du backend sont prioritaires. Les deux fiches de secours utilisent les informations confirmées par le propriétaire ; les autres GIC ne reçoivent pas de produits inventés. Les logos proviennent exclusivement de la route média publique du backend, avec agrandissement accessible au clic. Les fiches initiales sont rendues en HTML pour le référencement et restent disponibles si le réseau échoue. Une réponse vide valide reste vide. Pas de stocks ou prix supposés.

Pour un catalogue entièrement enrichi : ajouter au backend une route publique paginée, avec liste blanche de champs : nom, description FR/EN, produits, logo public, région approximative, statut de publication explicite. Ajouter dans l’administration une validation de publication et le consentement pour tout nom de leader ou contact professionnel public. Ne pas exposer directement la route admin. Prévoir recherche/filtres serveur et pagination côté serveur lorsque la liste devient volumineuse ; la route actuelle renvoie la liste entière. Ne pas mettre de secret dans Vite.
