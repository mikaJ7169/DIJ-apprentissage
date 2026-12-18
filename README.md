# DIJ-apprentissage — Guides postes de travail (Dijeau Adaptations)

Site statique interne destiné aux intérimaires, pensé **mobile-first** : on y accède en scannant le QR code affiché sur le poste de travail. Aucune installation requise : ouvrir `index.html` dans un navigateur, ou héberger tel quel (ex. GitHub Pages).

## Parcours utilisateur

1. L'intérimaire **scanne le QR code** du poste → il arrive directement sur la page du poste (ex. `postes/garnitures.html`).
2. Sans QR code, il choisit son poste dans la liste de l'accueil.
3. Sur la page du poste, il déroule la procédure **étape par étape** : une seule étape ouverte à la fois, pastilles de sommaire en haut, barre fixe en bas avec « Étapes » et « Étape suivante — Étape X / N ».

## Mobile first

- **Une seule étape ouverte à la fois** (accordéon exclusif) : une page de 6 étapes ne fait plus 9 600 px de haut.
- **Bottom bar** dans la thumb zone (boutons ≥ 52px, safe-area iOS) : sommaire + étape suivante, accessibles au pouce.
- **PWA hors-ligne** : `manifest.webmanifest` + `sw.js` → « Ajouter à l'écran d'accueil », le site fonctionne sans réseau une fois chargé (pratique en atelier).
- Grandes zones tactiles (min 44px, cf. Apple HIG), texte 16px+, images avec `width`/`height` (pas de saut de mise en page), `lazy` + `decoding="async"`, première image en priorité haute.
- Tableaux transformés en **cartes empilées** sous 640px (pas de scroll horizontal).
- En-tête sticky qui se réduit au scroll, barre de progression de lecture, `theme-color` par poste, `viewport-fit=cover`.

## Structure

- `index.html` — accueil, liste éditoriale des 4 postes (nombre d'étapes affiché)
- `postes/garnitures.html` — poste **Garnitures** (orange `#E67E22`), 5 étapes
- `postes/decoupe-plasma.html` — poste **Découpe plasma** (rouge `#C0392B`), 6 étapes
- `postes/decoupe-cisaille.html` — poste **Découpe cisaille** (turquoise `#16A085`), 5 étapes
- `postes/plieuse-colonne.html` — poste **Plieuse colonne** (violet `#8E44AD`), 3 étapes (en cours de rédaction)
- `style.css` — design system commun (tokens, composants, responsive, accessibilité)
- `app.js` — comportements : accordéon exclusif, sommaire + bottom sheet, scrollspy, progression, service worker
- `manifest.webmanifest` + `sw.js` — PWA (installable, cache hors-ligne)
- `assets/` — photos des postes, logo, inventaire Excel
- `ETAT-DE-LART.md` — méthodes de design retenues (avec sources et captures) et analyse des écarts

## Design system

- **Couleurs** : bleu entreprise `#0057A4` + une couleur par poste (`--poste-color`)
- **Typographie** : Archivo (titres), Inter (corps), IBM Plex Mono (références) — Google Fonts
- **Accessibilité** : skip link, focus visible 3px, cibles ≥ 44px, contrastes WCAG 2.2, `prefers-reduced-motion`, `aria-current="step"` sur l'étape active
- **Responsive** : mobile-first, bottom bar < 768px, tableaux en cartes < 640px, conteneur 720 → 860 → 960px

## QR codes à imprimer

Générer un QR code par page de poste (URL absolue du site hébergé), à afficher sur chaque poste de travail.
