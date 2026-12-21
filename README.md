# Adou JAK

Portfolio bilingue de KANGA Adou Jésus. Cette branche contient la version Next.js du portfolio. Les projets institutionnels restent anonymisés.

## Installation

Utiliser Node.js 24 et npm. Exécuter les commandes suivantes dans le répertoire du projet.

```sh
npm ci
npm run dev
```

Ouvrir http://localhost:3000. Pour contrôler l’export statique, lancer `npm run build` puis `node test.mjs`. Le dossier out contient les pages, les polices et les médias. Les fonctions de réception ne sont pas exécutées par un serveur de fichiers statiques.

## Personnalisation

- Dans content/profile.ts, modifier profile, jobs, projects, certificates et testimonials. Renseigner linkedin avec une URL complète et whatsapp avec les numéros internationaux. Les photos de public/images/profil sont définies par portrait (accueil), aboutPhoto (à propos) et workPhoto (entrepreneuriat). Régler available selon sa disponibilité.
- Dans content/skills.json et content/services.json, conserver le français avant l’anglais. Dans levels, utiliser le nom français de la compétence et la valeur 0 pour opérationnelle, 1 pour consolidation ou 2 pour apprentissage. Une clé absente laisse le niveau masqué.
- Dans content, les paires 0-fr.mdx et 0-en.mdx suivent l’ordre des projets. La première ligne donne le titre. Ajouter au besoin le rôle exact, les obstacles rencontrés, les technologies confirmées, les liens autorisés et les résultats documentés. Les approches proposées ne constituent pas des résultats. Les icônes et les huit positions de projets sont définies dans app/site.tsx.
- Les articles sont répertoriés dans content/articles.json par identifiant, index de catégorie et titres. Chaque identifiant correspond à deux fichiers MDX. Les titres de niveau 2 alimentent le sommaire. Les blocs de code acceptent un langage. N’intégrer que des fichiers MDX de confiance. Les sept brouillons sont inclus dans cette branche. Avant le déploiement du site, retirer les brouillons non validés et adapter les mentions de brouillon, les liens associés dans app/site.tsx, robots dans app/[slug]/page.tsx et app/sitemap.ts.
- Les textes de navigation, la logique de langue et les composants figurent dans app/site.tsx. Pour ajouter l’espagnol, étendre les tableaux et les fonctions de langue, le sélecteur, app/content.tsx et toutes les traductions, y compris les PDF. Les styles sont dans app/style.css. Le globe utilise les données Natural Earth de world-atlas. Le script art.mjs produit le WebP et les trajectoires. Régénérer aussi le fichier AVIF après modification.
- Remplacer les deux PDF de public par les CV validés en gardant les mêmes noms. cv.py génère les deux synthèses dans cv-generes. Copier les versions validées dans public et relancer la compilation. Aucune clé secrète ne doit figurer dans public ou dans une variable NEXT_PUBLIC.

## Déploiement sur Vercel

1. Utiliser la branche main et conserver le fichier de verrouillage. Vérifier que les fichiers .env locaux et les dossiers de compilation sont ignorés.
2. Importer ce dépôt dans Vercel. Pour utiliser la fonction api/contact.ts avec cet export statique, choisir le préréglage Other, la commande npm run build et le répertoire out. Vérifier que /api/contact est bien détecté comme fonction Node. Les métadonnées, robots.txt et sitemap.xml reprennent automatiquement le domaine de production Vercel.
3. Pour activer le formulaire ou imposer un domaine personnalisé, définir NEXT_PUBLIC_SITE_URL avec l’origine HTTPS sans barre finale. Configurer CONTACT_TO, CONTACT_FROM sur un domaine expéditeur validé et RESEND_API_KEY dans les paramètres privés du projet. Définir NEXT_PUBLIC_CONTACT_ENDPOINT à /api/contact seulement lorsque la fonction est prête. Relancer le déploiement. L’export Sites reste autonome avec le formulaire masqué.
4. Tester un message réel consenti, la réception, les erreurs et le champ piège. Activer une limite de débit sur le point de réception avant diffusion publique. Ne pas utiliser le formulaire pour des dossiers administratifs.
5. Contrôler les deux langues, le changement de thème, Ctrl + K, le terminal, les CV, les filtres et les pages de détail. Vérifier les rapports Lighthouse sur le domaine cible.

## Informations à valider

Portrait, disponibilité, coordonnées, intitulés et justificatifs des diplômes, lieux et dates des expériences complémentaires, niveaux des compétences, autorisation de diffusion des projets et logo de Holy Groupe Digital & Print. Confirmer les pistes CompTIA Security+ et Microsoft Azure Fundamentals et relire les articles avant diffusion. Le dépôt Git de Sites reste distinct de ce dépôt GitHub.
