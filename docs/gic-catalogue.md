# Catalogue public des GIC

Pages FR et EN : composant GicCatalogue, données gicCatalogue.ts.
GET public /api/gics fournit id, nom, activitesPrincipales et logoURL depuis le déploiement du commit 3a75543 sur develop, branche suivie par Railway (d72acc7 sur main). CORS autorise le site. Aucun compte admin, token, leader, contact personnel ou donnée de parcelle utilisé.

Les nouveaux GIC apparaissent automatiquement à la consultation. Recherche par nom/produit, filtres, six cartes par page. Les activités du backend sont prioritaires. Les deux fiches de secours utilisent les informations confirmées par le propriétaire ; les autres GIC ne reçoivent pas de produits inventés. Les logos proviennent exclusivement de la route média publique du backend, avec agrandissement accessible au clic. Les fiches initiales sont rendues en HTML pour le référencement et restent disponibles si le réseau échoue. Une réponse vide valide reste vide. Pas de stocks ou prix supposés.

Pour un catalogue entièrement enrichi : ajouter au backend une route publique paginée, avec liste blanche de champs : nom, description FR/EN, produits, logo public, région approximative, statut de publication explicite. Ajouter dans l’administration une validation de publication et le consentement pour tout nom de leader ou contact professionnel public. Ne pas exposer directement la route admin. Prévoir recherche/filtres serveur et pagination côté serveur lorsque la liste devient volumineuse ; la route actuelle renvoie la liste entière. Ne pas mettre de secret dans Vite.

Contrôle production : les activités sont bien renvoyées. Les valeurs logoURL actuelles sont invalides ou absentes (Nature Exo : http//:logo.png ; Ananas Production : https://example.com/logo.jpg ; Jukola : vide). Importer les vrais logos via le dashboard admin pour obtenir les chemins /api/gics/logos/<id>. Ne pas substituer de fausses photos.

Langues : activityText sert les traductions anglaises relues des trois activités actuelles, associées au texte normalisé (pas au nom du GIC). Si une activité change ou arrive sans traduction, afficher une information en anglais plutôt que le texte français ou une traduction périmée. Ajouter une traduction relue dans englishActivities pour les nouvelles activités ; pour industrialiser, prévoir des champs FR/EN éditables dans le backend. Les noms des GIC restent inchangés.
