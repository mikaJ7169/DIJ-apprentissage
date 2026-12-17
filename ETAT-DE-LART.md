# État de l'art & analyse des écarts — DIJ-aprentissage

## 1. Sites de référence étudiés et méthodes retenues

| # | Méthode | Source |
|---|---------|--------|
| M1 | Typographie à une seule famille UI (Inter Variable), line-height resserrée sur titres, letter-spacing négatif ; monospace dédiée pour les codes/références | linear.app — designmd.cc/benchmarks/linear, designsystems.one/design-systems/linear |
| M2 | Échelle d'espacement base 4px/8px, rythme vertical 64px sur sections majeures, max-width conteneur ~1080–1280px | stripe.com — designmd.cc/benchmarks/stripe, getdesignsystem.io/catalog/stripe |
| M3 | Sticky header slim qui gagne en opacité/ombre au scroll | apple.com ; brainy.ink/paper/navigation-design-patterns |
| M4 | Mesure de lecture (line length) limitée à ~65–75 caractères (max-width en ch) | typographymaster.com ; Wikipedia — Column (typography) |
| M5 | Pill geometry (border-radius 9999px) pour CTA, badges, boutons | stripe.com — getdesignsystem.io |
| M6 | Accordéons (details/summary) avec flèche animée et ouverture fluide — idéal guides étape par étape sur mobile | bricxlabs.com ; kayako.com |
| M7 | SOP mobile-first : étapes numérotées, accès direct par QR code | yourco.io ; goaudits.com |
| M8 | Focus visible 3:1, cibles tactiles ≥ 44px, contraste texte ≥ 4.5:1 (WCAG 2.2) | W3C — w3.org/WAI/WCAG22 ; webaim.org/articles/contrast |
| M9 | Liste éditoriale (index) plutôt que grille de cartes identiques | designstudiouiux.com |
| M10 | Images en <figure>/<figcaption> avec légende | bonnes pratiques éditoriales |

## 2. Écarts trouvés sur le site cible (version originale)

- Hero « carte blanche + ombre + titre centré » — look template générique
- Grille de 4 cartes quasi identiques sur l'accueil
- Emojis dans le contenu (⚠️ 🦺 👢 👓 🧤 🎧 ⬇️ ← ▾)
- Police système « Segoe UI » sans identité typographique
- CSS redondant (règles surchargées 2–3 fois)
- Tous les accordéons ouverts par défaut → page interminable sur mobile
- Header sticky sans effet au scroll
- Pas de focus visible, pas de skip link, cibles < 44px
- Un seul breakpoint (480px), pas de prefers-reduced-motion
- Images sans <figure>/<figcaption>
- Tableau avec scroll horizontal brutal sur mobile

## 3. Refonte appliquée

- Design system CSS propre en tokens (couleurs DIJ conservées : bleu #0057A4 + 4 couleurs de poste)
- Typographie : Archivo (titres) + Inter (corps) + IBM Plex Mono (références) via Google Fonts
- Accueil : liste éditoriale numérotée des postes (style index)
- Pages postes : accordéons fermés par défaut (sauf étape 1), SVG inline à la place des emojis, <figure>/<figcaption>, alertes sans emojis
- Header sticky avec ombre au scroll + barre de progression de lecture
- Accessibilité : skip link, :focus-visible 3px, cibles ≥ 44px, prefers-reduced-motion
- Responsive : 480 / 768 / 1024px, mobile-first
- Microcopy rédigé comme un humain, ton direct
