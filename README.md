# DIJ-apprentissage — Guides postes de travail (Dijeau Adaptations)

Site statique interne destiné aux intérimaires, pensé **mobile-first** : on y accède en scannant le QR code affiché sur le poste de travail. Aucune installation requise : ouvrir `index.html` dans un navigateur, ou héberger tel quel (ex. GitHub Pages).

## Parcours utilisateur

1. L'intérimaire **scanne le QR code** du poste → il arrive directement sur la page du poste (ex. `postes/habillages.html`).
2. Sans QR code, il choisit son poste dans la liste de l'accueil.
3. Sur la page du poste, il déroule la procédure **étape par étape** : une seule étape ouverte à la fois, avec une barre fixe en bas pour « Autre poste » et « Étape suivante — Étape X / N ».

## Mobile first

- **Une seule étape ouverte à la fois** (accordéon exclusif) : une page de 6 étapes ne fait plus 9 600 px de haut.
- **Bottom bar** dans la thumb zone (boutons ≥ 56px, safe-area iOS) : « Autre poste » + étape suivante, avec 96px de dégagement pour ne masquer aucun contenu.
- **PWA installable et hors-ligne** : mode `standalone`, icônes Android/maskable et Apple, installation native lorsque le navigateur la propose, et cache `dij-v14` → le site fonctionne sans réseau une fois chargé (pratique en atelier).
- **Langues** : français, anglais et espagnol avec boutons FR / EN / ES, y compris les messages dynamiques, les manifestes et les infographies.
- **Guides papier** : un PDF A4 par poste en français, anglais et espagnol, téléchargeable depuis chaque guide (le PDF suit la langue active) puis mis en cache après téléchargement.
- Grandes zones tactiles (min 44px, cf. Apple HIG), texte 16px+, images avec `width`/`height` (pas de saut de mise en page), `lazy` + `decoding="async"`, première image en priorité haute.
- Tableaux transformés en **cartes empilées** sous 640px (pas de scroll horizontal).
- En-tête sticky clair qui met le logo en valeur, barre de progression de lecture, `theme-color` par poste, `viewport-fit=cover`.

## Structure

- `index.html` — accueil compact, quatre cartes de postes et instructions d’installation de l’application (Android et iOS)
- `postes/habillages.html` — poste **Habillages** (orange `#E67E22`), 5 étapes
- `postes/decoupe-plasma.html` — poste **Découpe plasma** (rouge `#C0392B`), 6 étapes
- `postes/decoupe-cisaille.html` — poste **Découpe cisaille** (turquoise `#16A085`), 5 étapes
- `postes/plieuse-colonne.html` — poste **Plieuse colonne** (violet `#8E44AD`), 4 étapes avec tableaux de réglages interactifs
- `style.css` — design system commun (tokens, composants, responsive, accessibilité)
- `app.js` — comportements : accordéon exclusif, navigation entre étapes, scrollspy, progression, service worker et installation PWA
- `plieuse.js` — sauvegarde locale des angles mesurés et export CSV des tableaux de pliage
- `gabarits.js` — recherche instantanée et filtrage par marque de l’inventaire des gabarits
- `i18n.js` + `i18n-es.js` — traductions FR/EN/ES préservant le HTML, les attributs ARIA, les assets localisés et le retour au français
- `manifest.webmanifest` (et variantes EN/ES) + `sw.js` — PWA (installable, cache hors-ligne `dij-v14`)
- `assets/` — photos des postes, logo, inventaire Excel, infographies et guides papier PDF (FR/EN/ES)
- `ETAT-DE-LART.md` — méthodes de design retenues (avec sources et captures) et analyse des écarts

## Design system

- **Couleurs** : bleu entreprise `#0057A4` + une couleur par poste ; les variantes foncées (`--poste-color-dark`, `--pc-dark`) garantissent les contrastes tout en conservant les teintes d'origine pour l'identité
- **Typographie** : Archivo (titres), Inter (corps), IBM Plex Mono (références) — Google Fonts
- **Accessibilité** : skip link, focus visible 3px, cibles ≥ 44px, contrastes WCAG 2.2, `prefers-reduced-motion` et `aria-pressed` sur le sélecteur de langue
- **Responsive** : mobile-first, bottom bar < 768px, lien de retour visible sur desktop, tableaux en cartes < 640px, conteneur 720 → 860 → 960px

## Traduction FR/EN

Le sélecteur de l'accueil et le bouton compact des guides mémorisent la langue dans `localStorage`. La traduction agit sur les nœuds de texte et les attributs (`alt`, `aria-label`, `title`) sans remplacer le HTML : badges EPI, `<strong>`, listes et sauts de ligne du pied de page sont conservés. Les libellés affichés sur les machines restent en français.

## QR codes à imprimer

Générer un QR code par page de poste (URL absolue du site hébergé), à afficher sur chaque poste de travail.
