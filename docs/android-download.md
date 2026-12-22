# Téléchargement Android — Si-Tcha AI

## Version publiée

- Version **1.0.0**, code **1**, package `com.sitcha.ai.preview`.
- Android 7.0 minimum, cible Android API 36 ; ARM 32/64 bits et x86 32/64 bits.
- Fichier : `public/downloads/si-tcha-ai-1.0.0-1.apk` (112 318 682 octets).
- SHA-256 : `566adccbf47e0ff832ec6621cd2a86d8c6beb87bca3ef924fc3eef30bd8c7fa8`.
- Certificat de signature SHA-256 : `67ce8b37139829bd5d8b686f9782153be2838f1cafceb4905be7626645f4e8c0`.

## Contrôles effectués

L’outil officiel Google `apksigner` des Build Tools 36.0.0 valide la signature APK v2 pour les versions Android prises en charge. Le certificat est différent du certificat Android Debug de l’ancienne compilation. L’empreinte ci-dessus, extraite du fichier fourni par l’éditeur, est la référence initiale pour les prochains builds ; le nom du certificat n’est pas une preuve indépendante d’identité.

Le manifeste n’active ni le débogage, ni testOnly, ni le trafic HTTP en clair. Aucune politique réseau personnalisée n’est déclarée ; la cible API 36 utilise la politique Android restrictive par défaut. Les fournisseurs de fichiers sont non exportés. Les composants exportés observés sont l’activité principale et le récepteur Android Profile Installer protégé par la permission système DUMP.

La configuration locale consultée utilise une API HTTPS et Expo SecureStore pour la session. L’URL HTTPS de production est présente dans le bundle fourni. La recherche ciblée dans le bundle n’a pas trouvé de marqueurs de clés privées, de jetons GitHub, de clés secrètes Stripe en production ou d’identifiants AWS AKIA. Aucun fichier de keystore ou de clé privée n’a été trouvé dans les entrées de l’archive.

Ces vérifications sont statiques et limitées : elles ne constituent ni un audit complet du code et du backend, ni une analyse antivirus, ni un test fonctionnel sur téléphone. Une signature valide ne garantit pas l’absence de vulnérabilités.

Une analyse ciblée supplémentaire avec Microsoft Defender, le 22 décembre 2026, s’est terminée sans menace détectée. Elle ne garantit pas l’absence de toutes les menaces Android.

## Points à revoir dans le projet mobile

- L’identifiant contient toujours `.preview` : sa modification ultérieure créera une autre application Android.
- Caméra et microphone correspondent aux photos de signalements et notes vocales déclarées dans la configuration. Stockage sur anciens Android, biométrie et superposition restent déclarés ; justifier les usages et retirer les permissions inutiles, en particulier SYSTEM_ALERT_WINDOW, lors d’une prochaine compilation.
- Les sauvegardes Android restent autorisées avec les règles Expo ; évaluer la sensibilité des données locales et leur exclusion des sauvegardes.
- Conserver la clé de distribution et augmenter versionCode pour les prochaines mises à jour. Une application précédemment installée avec la clé debug ne peut pas être mise à jour directement avec cette signature.
- Maintenir une politique de confidentialité correspondant aux données et aux permissions de l’app.

## Déploiement et mises à jour

1. Remplacer l’APK par un fichier versionné dans `public/downloads/`, sans conserver un autre APK dans ce dossier. Ne jamais y placer de keystore ni de secrets.
2. Mettre à jour `src/app/data/androidRelease.json` et le fichier `.apk.sha256.txt`. Contrôler la continuité du certificat avec la référence ci-dessus ; toute rotation exige une revue explicite.
3. Les APK sont suivis par Git LFS. Exécuter `git lfs install --local` avant le premier ajout. Le workflow récupère les fichiers LFS réels.
4. Installer les Android SDK Build Tools et Java 17. Définir ANDROID_HOME, ou ANDROID_BUILD_TOOLS_DIR pour une extraction portable, ainsi que JAVA_HOME si Java n’est pas dans le PATH.
5. Exécuter `node scripts/check-android-release.mjs`, `npm run build`, `npm run check:seo` et les tests Python du déploiement. La compilation refuse une empreinte, une signature, une identité, une version ou des paramètres de sécurité inattendus.
6. Publier via GitHub Actions/LWS. Le transfert FTPS de l’APK utilise un fichier `.part`, interdit d’accès HTTP, vérifie sa taille puis le renomme avant la publication des pages HTML. La signature et le SHA-256 sont vérifiés avant le transfert ; vérifier aussi le SHA-256 du téléchargement HTTPS après le déploiement.
7. Tester l’installation sur téléphone sans désactiver Play Protect. Ne jamais contourner une alerte de sécurité. Le site fournit les informations de version et les consignes dans le détail dépliable sous le CTA.

Les anciennes versions restent sur LWS : le script ne supprime pas les fichiers distants. Une révocation exige un retrait ciblé de l’APK concerné et la désactivation du lien. Mettre enabled à false seul ne retire pas un fichier déjà présent sur le serveur.
