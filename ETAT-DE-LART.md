# État de l'art & analyse des écarts — DIJ-aprentissage

## 1. Sites de référence étudiés et méthodes retenues

| # | Méthode | Source |
|---|---------|--------|
| M1 | **Typographie à une seule famille UI** (Inter Variable) avec graisses maîtrisées, line-height resserrée sur les titres (1.2–1.4) et letter-spacing négatif sur les grands titres ; une monospace dédiée pour les codes/références | linear.app — https://designmd.cc/benchmarks/linear, https://www.designsystems.one/design-systems/linear |
| M2 | **Échelle d'espacement sur base 4px/8px** créant un rythme vertical cohérent ; sections majeures avec 64px de padding vertical ; max-width conteneur ~1080–1280px | stripe.com — https://designmd.cc/benchmarks/stripe, https://www.getdesignsystem.io/catalog/stripe |
| M3 | **Sticky header slim** qui gagne en opacité/ombre au scroll, sans occuper trop de hauteur d'écran | apple.com — https://www.apple.com ; patterns documentés sur https://brainy.ink/paper/navigation-design-patterns |
| M4 | **Mesure de lecture (line length)** limitée à ~65–75 caractères par ligne (max-width en `ch`) pour la lisibilité du texte courant | typographymaster.com — https://www.typographymaster.com/guide/measure-and-readability ; Wikipedia — https://en.wikipedia.org/wiki/Column_(typography) |
| M5 | **Pill geometry** (border-radius 9999px) pour les CTA, badges et boutons — toucher mobile naturel | stripe.com — https://www.getdesignsystem.io/catalog/stripe |
| M6 | **Accordéons (details/summary) bien designed** : flèche qui tourne, animation d'ouverture fluide, contenu indenté proprement — idéal pour les guides étape par étape sur mobile | bricxlabs.com — https://bricxlabs.com/blogs/accordion-ui-examples ; kayako.com — https://kayako.com/blog/faq-page-design/ |
| M7 | **SOP mobile-first** : étapes numérotées clairement délimitées, checklists, accès direct par QR code, contenu consommable sur le terrain | yourco.io — https://www.yourco.io/resources/create-an-sop-template ; goaudits.com — https://goaudits.com/blog/sop-documentation-templates/ |
| M8 | **Focus visible obligatoire** (contour 3:1 contraste, cible tactile ≥ 44×44px, contraste texte ≥ 4.5:1) — accessibilité WCAG 2.2 | W3C — https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html ; WebAIM — https://webaim.org/articles/contrast/ |
| M9 | **Pas de grille de cartes identiques** : préférer une liste éditoriale (index) avec hiérarchie, numéros, et asymétrie | designstudiouiux.com — https://www.designstudiouiux.com/blog/ux-design-patterns/ |
| M10 | **Images dans des <figure> avec <figcaption>** pour légender les photos de poste | bonnes pratiques éditoriales web |

## 2. Écarts trouvés sur le site cible (DIJ-aprentissage)

### Visuels / identité
- E1. Hero « carte blanche + ombre + titre centré » — look template générique
- E2. Grille de 4 cartes quasi identiques sur l'accueil — aucune hiérarchie ni asymétrie (anti-M9)
- E3. Emojis dans le contenu (⚠️ 🦺 👢 👓 🧤 🎧 ⬇️ ← ▾) — à remplacer par des SVG inline ou du texte
- E4. Police système « Segoe UI » — aucune identité typographique propre (anti-M1)
- E5. CSS redondant : nombreuses règles qui se surchargent (ex: .section, .download-card, .back-top définis 2–3 fois)

### Navigation / UX
- E6. Tous les accordéons ouverts par défaut (`open`) — page interminable sur mobile
- E7. Header sticky sans effet au scroll (pas d'ombre/réduction progressive) (anti-M3)
- E8. Bouton retour « ← Choisir un autre poste » peu visible, flèche texte
- E9. Pas de barre de progression de lecture ni d'indicateur d'étape atteinte
- E10. Tableau des gabarits en min-width 640px → scroll horizontal brutal sur mobile

### Accessibilité
- E11. Aucun `:focus-visible` défini — navigation clavier invisible (anti-M8)
- E12. Pas de skip link « Aller au contenu principal »
- E13. Images sans <figure>/<figcaption> — pas de légendes (anti-M10)
- E14. Cibles tactiles potentiellement < 44px (cartes, boutons)

### Responsive
- E15. Un seul breakpoint (480px) — pas de paliers 768px / 1024px
- E16. Pas de `prefers-reduced-motion` pour désactiver les animations

### Contenu
- E17. Pages « Découpe plasma » et « Plieuse colonne » en placeholder « à compléter »
- E18. Microcopy perfectible (« Contenu du guide à compléter. » répété)

## 3. Refonte appliquée (voir commits suivants)

- Nouveau design system CSS propre, organisé en sections, avec tokens (couleurs DIJ conservées : bleu #0057A4 + 4 couleurs de poste)
- Typographie : Inter (Google Fonts) pour le corps + « Archivo » ou « Space Grotesk » pour les titres — identité propre
- Accueil : liste éditoriale des postes (style index) au lieu de 4 cartes identiques
- Pages postes : accordéons fermés par défaut (sauf étape 1), SVG inline à la place des emojis, <figure>/<figcaption>, progression de lecture, header avec effet au scroll
- Accessibilité : focus-visible, skip link, cibles 44px, contrastes vérifiés
- Responsive : breakpoints 390 / 768 / 1024 px, prefers-reduced-motion
- Microcopy rédigé comme un humain, ton direct
