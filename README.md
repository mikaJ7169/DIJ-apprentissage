# DIJ-apprentissage — Guides postes de travail (Dijeau Adaptations)

Site statique interne destiné aux intérimaires, pensé **mobile-first** : on y accède en scannant le QR code affiché sur le poste de travail. Aucune installation requise : ouvrir `index.html` dans un navigateur, ou héberger tel quel (ex. GitHub Pages).

## Parcours utilisateur

1. L'intérimaire **scanne le QR code** du poste → il arrive directement sur la page du poste (ex. `postes/garnitures.html`).
2. Sans QR code, il choisit son poste dans la liste de l'accueil.
3. Sur la page du poste, il déroule la procédure **étape par étape** : une seule étape ouverte à la fois, sommaire numéroté en haut, barre fixe en bas avec « Postes » et « Étape suivante — Étape X / N » ; sur la dernière étape, le bouton devient « Accueil ».

## Mobile first

- **Une seule étape ouverte à la fois** (accordéon exclusif) : une page de 6 étapes ne fait plus 9 600 px de haut.
- **Bottom bar** dans la thumb zone (boutons ≥ 60px, safe-area iOS) : « Postes » + étape suivante, avec 104px de dégagement pour ne masquer aucun contenu.
- **Sommaire mobile simplifié** : numéros de 48 × 48px et titre de l'étape courante ; sur les écrans ≤ 350px, les numéros passent sur deux rangées de trois pour conserver leur taille tactile. Les libellés complets restent affichés sur desktop.
- **PWA hors-ligne** : `manifest.webmanifest` + `sw.js` (cache `dij-v8`) → « Ajouter à l'écran d'accueil », le site fonctionne sans réseau une fois chargé (pratique en atelier).
- **Android et iOS** : cibles tactiles ≥ 48px sur mobile, `touch-action: manipulation`, `100dvh`, safe-areas haut/bas/gauche/droite, métadonnées Apple, `apple-touch-icon` et `theme-color` repris du logo.
- Texte 16px+, images avec `width`/`height` (pas de saut de mise en page), `lazy` + `decoding="async"`, première image en priorité haute.
- Tableaux transformés en **cartes empilées** sous 640px (pas de scroll horizontal).
- En-tête sticky clair avec le **logo affiché tel quel**, sans filtre, recadrage, bordure ou modification du fichier, barre de progression de lecture et `viewport-fit=cover`.

## Structure

- `index.html` — accueil compact, quatre cartes de postes alignées (nombre d'étapes affiché)
- `postes/garnitures.html` — poste **Garnitures** (orange `#E67E22`), 5 étapes
- `postes/decoupe-plasma.html` — poste **Découpe plasma** (rouge `#C0392B`), 6 étapes
- `postes/decoupe-cisaille.html` — poste **Découpe cisaille** (turquoise `#16A085`), 5 étapes
- `postes/plieuse-colonne.html` — poste **Plieuse colonne** (violet `#8E44AD`), 3 étapes (en cours de rédaction)
- `style.css` — design system commun (tokens, composants, responsive, accessibilité)
- `app.js` — comportements : accordéon exclusif, sommaire, navigation entre étapes, scrollspy, progression, service worker
- `i18n.js` — traduction FR/EN préservant le HTML, les attributs ARIA et le retour au français
- `manifest.webmanifest` + `sw.js` — PWA (installable, cache hors-ligne `dij-v8`)
- `assets/` — photos des postes, logo, inventaire Excel
- `ETAT-DE-LART.md` — méthodes de design retenues (avec sources et captures) et analyse des écarts

## Design system

- **Couleurs** : thème principal repris du logo — bleu `#0157A4`, bleu foncé `#0B3F75` et bleu clair `#D9E4E8` ; les couleurs des postes restent des repères secondaires
- **Typographie** : Archivo (titres), Inter (corps), IBM Plex Mono (références) — Google Fonts
- **Accessibilité** : skip link, focus visible 3px, cibles ≥ 48px sur mobile, contrastes WCAG 2.2, `prefers-reduced-motion`, `aria-current="step"` sur l'étape active et `aria-pressed` sur le sélecteur de langue
- **Responsive** : mobile-first, bottom bar < 768px, sommaire numéroté sur téléphone, lien de retour visible sur desktop, tableaux en cartes < 640px, conteneur 720 → 860 → 960px

## Traduction FR/EN

Le sélecteur de l'accueil et le bouton compact des guides mémorisent la langue dans `localStorage`. La traduction agit sur les nœuds de texte et les attributs (`alt`, `aria-label`, `title`) sans remplacer le HTML : badges EPI, `<strong>`, listes et sauts de ligne du pied de page sont conservés. Les libellés affichés sur les machines restent en français.

## QR codes à imprimer

Générer un QR code par page de poste (URL absolue du site hébergé), à afficher sur chaque poste de travail.
