# Catalogue public des GIC

Pages FR et EN : composant GicCatalogue, données gicCatalogue.ts.
GET public /api/gics fournit uniquement id et nom, vérifié en production. CORS autorise le site. Aucun compte admin, token, leader, contact personnel ou donnée de parcelle utilisé.

Les nouveaux GIC apparaissent automatiquement à la consultation. Recherche par nom/produit, filtres, six cartes par page. Les deux activités confirmées par le propriétaire sont associées aux identifiants stables ; les autres GIC ne reçoivent pas de produits inventés. Les fiches initiales sont rendues en HTML pour le référencement et restent disponibles si le réseau échoue. Une réponse vide valide reste vide. Pas de stocks ou prix supposés.

Pour un catalogue entièrement enrichi : ajouter au backend une route publique paginée, avec liste blanche de champs : nom, description FR/EN, produits, logo public, région approximative, statut de publication explicite. Ajouter dans l’administration une validation de publication et le consentement pour tout nom de leader ou contact professionnel public. Ne pas exposer directement la route admin. Prévoir recherche/filtres serveur et pagination côté serveur lorsque la liste devient volumineuse ; la route actuelle renvoie la liste entière. Ne pas mettre de secret dans Vite.
