# DIJ-aprentissage — Guides postes de travail (Dijeau Adaptations)

Site statique interne destiné aux intérimaires. Aucune installation requise : ouvrir `index.html` dans un navigateur (ou l'héberger tel quel, ex. GitHub Pages).

## Parcours utilisateur

1. L'intérimaire **scanne le QR code** affiché sur son poste de travail → il arrive directement sur la page du poste (ex. `postes/garnitures.html`).
2. Sans QR code, il ouvre `index.html` et **choisit son poste** dans la grille.

## Mobile first

Le site est optimisé pour Android et iOS (smartphone) : grandes zones tactiles, texte 16 px, en-tête sticky, zones de sécurité (encoches), couleur de barre de statut (`theme-color`). Testé via le viewport mobile du navigateur.

## Contenu des postes

Chaque page de poste contient uniquement du **texte et des images**, présentés **étape par étape** (ce qu'il faut faire et à quoi faire attention). Page Garnitures : 1. choix du gabarit, 2. découpe isorel/bois, 3. découpe garniture, 4. collage, 5. installation dans le véhicule.

## Structure

- `index.html` — page d'accueil, choix du poste (4 cartes colorées)
- `postes/garnitures.html` — poste **Garnitures** (orange `#E67E22`), 5 étapes avec emplacement texte + image
- `postes/decoupe-plasma.html` — poste **Découpe plasma** (rouge `#C0392B`)
- `postes/decoupe-cisaille.html` — poste **Découpe cisaille** (turquoise `#16A085`)
- `postes/plieuse-colonne.html` — poste **Plieuse colonne** (violet `#8E44AD`)
- `style.css` — styles communs (bleu entreprise `#0057A4` + une couleur par poste)
- `assets/logo-dijeau.png` — logo de l'entreprise

## Couleurs

- Bleu entreprise (header, boutons) : `#0057A4`
- Une couleur par poste, définie via la variable CSS `--poste-color` dans chaque page

## QR codes à imprimer

Faire générer un QR code par page de poste (URL absolue du site hébergé), à afficher sur chaque poste de travail.
