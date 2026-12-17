# DIJ-aprentissage — Guides postes de travail (Dijeau Adaptations)

Site statique interne destiné aux intérimaires. Aucune installation requise : ouvrir `index.html` dans un navigateur (ou l'héberger tel quel, ex. GitHub Pages).

## Parcours utilisateur

1. L'intérimaire **scanne le QR code** affiché sur son poste de travail → il arrive directement sur la page du poste (ex. `postes/garnitures.html`).
2. Sans QR code, il ouvre `index.html` et **choisit son poste** dans la liste.

## Mobile first

Le site est optimisé pour Android et iOS (smartphone) : grandes zones tactiles (min 44px), texte 16px, en-tête sticky qui se réduit au scroll, barre de progression de lecture, zones de sécurité (encoches), couleur de barre de statut (`theme-color`).

## Contenu des postes

Chaque page de poste présente la procédure **étape par étape** sous forme d'accordéons repliables (la première étape est ouverte par défaut). Page Garnitures : 1. choix du gabarit, 2. découpe isorel/bois, 3. découpe garniture, 4. collage, 5. installation dans le véhicule.

## Structure

- `index.html` — page d'accueil, liste éditoriale des 4 postes (style index numéroté)
- `postes/garnitures.html` — poste **Garnitures** (orange `#E67E22`), 5 étapes
- `postes/decoupe-plasma.html` — poste **Découpe plasma** (rouge `#C0392B`)
- `postes/decoupe-cisaille.html` — poste **Découpe cisaille** (turquoise `#16A085`), 5 étapes
- `postes/plieuse-colonne.html` — poste **Plieuse colonne** (violet `#8E44AD`)
- `style.css` — design system commun (tokens CSS, responsive, accessibilité)
- `assets/logo-dijeau.png` — logo de l'entreprise
- `ETAT-DE-LART.md` — méthodes de design retenues (avec sources) et analyse des écarts

## Design system

- **Couleurs** : bleu entreprise `#0057A4` + une couleur par poste (définie via `--poste-color`)
- **Typographie** : Archivo (titres), Inter (corps), IBM Plex Mono (références) — via Google Fonts
- **Accessibilité** : focus visible, skip link, cibles tactiles ≥ 44px, contrastes WCAG 2.2, `
prefers-reduced-motion`
- **Responsive** : mobile-first, breakpoints à 480 / 768 / 1024 px

## QR codes à imprimer

Générer un QR code par page de poste (URL absolue du site hébergé), à afficher sur chaque poste de travail.
