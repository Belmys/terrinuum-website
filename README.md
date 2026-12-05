# Terrinuum V3

Site vitrine scientifique trilingue, prêt à ouvrir sans installation et à publier sur GitHub Pages. Le dossier docs contient le site complet. La version d'accueil est en anglais; le menu donne accès au français et à l'arabe (RTL).

## Démarrage immédiat (Windows)

1. Extrayez Terrinuum_GitHub_Website_V3.zip dans un dossier séparé du dépôt.
2. Ouvrez docs/index.html dans votre navigateur pour prévisualiser le site sur votre ordinateur.
3. Dans GitHub Desktop, sélectionnez le dépôt existant terrinuum-website, branche main. Cliquez sur Fetch origin et, si nécessaire, Pull origin. Si vous avez des modifications personnelles non enregistrées, sauvegardez-les d'abord.
4. Cliquez sur Repository > Show in Explorer pour ouvrir le véritable dossier local du dépôt.
5. Dans le ZIP décompressé, sélectionnez le contenu de la racine. Copiez-le dans le dépôt. Acceptez le remplacement des fichiers de la nouvelle version. Veillez à copier aussi le dossier .github (il remplace l'ancien déploiement automatique). Ne supprimez jamais le dossier .git et ne créez pas un second dépôt.
6. Dans GitHub Desktop, vérifiez la présence des nouveaux fichiers docs/index.html et .github/workflows/pages.yml, tapez Terrinuum V3 - site trilingue dans Summary, puis cliquez sur Commit to main.
7. Cliquez sur Push origin. Si la branche n'a jamais été publiée, le bouton peut s'appeler Publish branch.
8. Sur https://github.com/Belmys/terrinuum-website, ouvrez Settings > Pages. Choisissez Source: Deploy from a branch, branche main, dossier /docs, puis Save. Cette étape remplace le choix GitHub Actions utilisé précédemment.
9. Attendez la réussite du nouveau workflow pages build and deployment dans Actions. Dans Settings > Pages, cliquez sur Visit site lorsqu'il apparaît.

Adresse attendue: https://belmys.github.io/terrinuum-website/

Important: ne créez pas un autre workflow pour publier ce site. Le fichier .github/workflows/pages.yml remplace celui de V1/V2 et ne se déclenche plus à chaque push. Il permet uniquement un contrôle manuel facultatif. La publication du dossier docs est gérée par GitHub Pages.

Si un ancien déploiement rouge indique Get Pages site failed ou une erreur 404, vérifiez la nouvelle source (main, /docs), la présence de docs/index.html sur GitHub et le dernier déploiement. Les anciens échecs restent visibles dans l'historique et ne signifient pas que la nouvelle version a échoué.

## Contact et langues

Adresse publique confirmée: terrinuum@gmail.com

LinkedIn: https://www.linkedin.com/company/terrinuum/

Les coordonnées sont configurées dans docs/site-config.js. Le formulaire prépare un brouillon local et ouvre la messagerie du visiteur; le site n'envoie ni ne stocke ses données sur un serveur. N'inscrivez jamais de mot de passe, de clé API ou de donnée confidentielle dans un dépôt public.

Le site est accessible à la racine en anglais, sous fr/ en français et sous ar/ en arabe. L'ancien lien en/ redirige vers la racine. Les affiches originales sont en anglais; les titres, descriptions et explications scientifiques du site sont traduits.

## Modifier le contenu et vérifier (facultatif)

Les fichiers HTML préconstruits sont les fichiers effectivement publiés. Pour modifier les textes de façon cohérente, utilisez content/en.mjs, fr.mjs, ar.mjs et v3.mjs. Le catalogue des affiches et les DOI figurent dans content/catalogue.mjs.

Si Node.js est déjà installé, depuis la racine du projet :

    npm run build
    npm test
    npm run dev

Le build régénère docs/index.html, docs/fr/index.html, docs/ar/index.html, les métadonnées et le sitemap. La vérification est sans dépendance npm. Pour publier un changement de contenu, régénérez les pages puis committez le dossier docs. Les simples modifications de styles et scripts peuvent être committées directement.

## Hébergement et domaine

Pas d'abonnement ou de domaine personnalisé requis pour cette vitrine scientifique informative, dans les limites de GitHub Pages avec un dépôt public. Le site ne propose ni vente, ni paiement, ni service commercial hébergé. Si le site devait devenir un service commercial transactionnel, utilisez un hébergement adapté à cet usage.

Le domaine terrinuum.com n'est pas supposé acheté. Le site utilise l'adresse gratuite GitHub actuelle. Laisser Custom domain vide, conserver HTTPS. Un futur domaine propriétaire peut entraîner des frais.

Sources:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- https://docs.github.com/en/desktop/making-changes-in-a-branch/committing-and-reviewing-changes-to-your-project-in-github-desktop
- https://docs.github.com/en/desktop/making-changes-in-a-branch/pushing-changes-to-github-from-github-desktop

## Identité, illustrations et sources scientifiques

Voir ASSETS.md. Les sujets de Food Science sont présentés comme des axes scientifiques et non comme des résultats validés ou une certification de sécurité alimentaire.
