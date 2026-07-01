# Caffeine — Site du menu

Site web à page unique pour le café **Caffeine** (Bizerte, Tunisie) : menu complet, avis, adresse et réseaux sociaux.

## Ouvrir le site

Aucune installation nécessaire. Double-cliquez sur **`index.html`** — il s'ouvre dans votre navigateur.

Pour le mettre en ligne, déposez tout le dossier tel quel sur n'importe quel hébergeur statique (Netlify, Vercel, GitHub Pages, ou l'hébergement web classique de votre choix). C'est du HTML/CSS/JS pur, sans build ni dépendances.

## Structure des fichiers

```
index.html          → la page du site (structure)
style.css            → toutes les couleurs, polices, mises en page
script.js             → le comportement (menu déroulant, clic sur un plat, avis défilants)
menu-data.js          → TOUT le contenu du menu (noms, descriptions, prix) + les avis
price-editor.html    → outil pour changer les prix sans coder (voir ci-dessous)
assets/               → le logo
images/               → vos photos de plats (vide pour l'instant, voir ci-dessous)
```

## Pour le client : changer les prix (aucune compétence technique requise)

1. Double-cliquez sur **`price-editor.html`**.
2. Modifiez les prix dans les champs.
3. Cliquez sur **"Télécharger le fichier mis à jour"** en bas de la page.
4. Un fichier `menu-data.js` est téléchargé — remplacez l'ancien fichier du même nom (à côté de `index.html`) par celui-ci.
5. Rafraîchissez `index.html` : les nouveaux prix apparaissent.

Aucun code à écrire, aucun logiciel à installer.

## Pour le client : ajouter des vraies photos

En ce moment, chaque plat affiche un ☕ à la place d'une photo ("Photo bientôt").

Pour ajouter une vraie photo à un plat :
1. Ouvrez `price-editor.html` → onglet **"🖼 Ajouter des photos"**.
2. Trouvez le plat concerné : le nom de fichier exact à utiliser est affiché (bouton "Copier le nom" pour le copier directement).
3. Renommez votre photo exactement comme indiqué (ex : `cafes-chauds--cappuccino.jpg`).
4. Déposez le fichier dans le dossier **`images/`**.
5. Rafraîchissez la page — la photo remplace automatiquement le ☕, sans toucher au code.

Pas de photo pour un plat ? Rien à faire, le ☕ reste affiché tel quel.

## Pour le développeur

- Pas de framework, pas de build step — HTML/CSS/JS vanilla, éditable directement dans VS Code.
- Toutes les données (menu + avis) vivent dans `menu-data.js` sous forme d'un simple tableau JS (`window.CAFFEINE_MENU`, `window.CAFFEINE_REVIEWS`) — facile à connecter plus tard à un CMS ou une base de données si besoin.
- Couleur d'accent et palette éditables via les variables CSS en haut de `style.css` (`--accent`, etc.).
- Les liens Google Maps / Instagram / Facebook sont en dur dans `index.html` (footer, hero, section adresse) et dans `script.js` (variable `MAPS_URL`) — à mettre à jour si l'adresse ou les comptes changent.
- Horaires : volontairement laissés en `[Horaires à confirmer avec l'équipe]` dans `index.html` (section `#adresse`) — à remplacer une fois confirmés par le client.

## Origine

Recréé à partir du design "Caffeine Menu" (Design Component) — voir la conversation Claude d'origine pour l'historique des décisions de design.
