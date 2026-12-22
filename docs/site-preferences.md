# Langues, confidentialité et identité légale

- Le choix FR/EN apparaît à la première visite et se rouvre via le pied de page. Le cookie fonctionnel `si_tcha_lang` est limité à l’hôte, au chemin `/`, avec SameSite=Lax, Secure en HTTPS et une durée de 180 jours.
- Le site utilise des textes natifs pour les deux langues, y compris le hero, les formulaires, les liens et l’article NDVI. Les pages thématiques et légales ont leurs propres URL FR/EN et hreflang. L’accueil conserve une seule URL canonique ; le choix client de langue ne crée pas une seconde page d’accueil indexable.
- Weglot et les chargements Google Fonts ont été retirés du parcours. Les polices sont servies depuis `/fonts/` avec leurs licences OFL. Aucune clé de traduction n’est nécessaire.
- Le bandeau indique les stockages réels ; il ne propose pas un faux consentement à des traceurs absents. La clé locale `si-tcha.privacy.until` mémorise pendant 180 jours la fermeture de l’information. Aucune mesure d’audience ni publicité n’a été ajoutée. L’ajout futur d’un service facultatif nécessitera un vrai blocage avant accord et un mécanisme de retrait.
- Le bouton Cookies permet de consulter et réinitialiser ces préférences. Formspree est appelé uniquement à l’envoi volontaire du formulaire ; les liens externes restent des liens à ouvrir par le visiteur.

## Sources de l’identité légale

L’attestation de création (1 page) et le RCCM (2 pages), fournis par l’entreprise, ont été examinés visuellement : SI-TCHA AI SARL, capital 975 000 FCFA, RCCM CM-NSI-01-2025-B12-01632 du 17/12/2025, NIU M122518269677A, siège Yaoundé / Messassi / Station Neptune, gérante MBEUKOU LENGUE SANDRA.

Le contact public du site est conservé ; le téléphone figurant sur l’attestation n’a pas été ajouté. Les dates et lieux de naissance, informations sur les autres associés, signatures, tampons et PDF originaux ne font pas partie des fichiers publics. La fonction de gérante est reprise telle que documentée ; aucun autre rôle personnel n’est supposé.

Les informations de LWS proviennent de sa page d’informations légales : https://www.lws.fr/a_propos_infos.php.

## Vérifications

`node scripts/test-site-preferences.mjs`, `npm run build`, `npm run check:seo`. Vérifier aussi en navigateur : première visite, persistance au rechargement, réouverture depuis le pied de page, changement de langue d’une page native, navigation clavier, mobile et absence de débordement horizontal. Ne pas envoyer un vrai formulaire pendant les tests.
