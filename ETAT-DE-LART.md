# État de l'art & analyse des écarts — DIJ-apprentissage (v3, mobile-first)

## 1. Sites de référence étudiés et méthodes retenues

### Références générales (v1, conservées)
| # | Méthode | Source |
|---|---------|--------|
| M1 | Une seule famille UI (Inter), line-height resserrée sur titres, letter-spacing négatif ; mono dédiée aux références | linear.app — designmd.cc/benchmarks/linear |
| M2 | Échelle d'espacement base 8px, conteneur max ~720–960px | stripe.com — getdesignsystem.io |
| M3 | Header sticky slim qui gagne une ombre au scroll | apple.com |
| M4 | Mesure de lecture limitée à ~65ch | typographymaster.com ; Wikipedia — Column (typography) |
| M5 | Géométrie pill pour CTA et badges | stripe.com |
| M8 | Focus visible 3:1, cibles tactiles ≥ 44px, contraste ≥ 4.5:1 (WCAG 2.2) | w3.org/WAI/WCAG22 ; webaim.org/articles/contrast |
| M9 | Liste éditoriale numérotée plutôt que grille de cartes identiques | designstudiouiux.com |

### Références mobile-first et procédures pas à pas (v3, nouvelles)
| # | Méthode | Source |
|---|---------|--------|
| M11 | **Task list / step-by-step numéroté** : une procédure = une liste d'étapes numérotées avec statut (fait / en cours), chaque étape repliable individuellement | GOV.UK Design System — https://design-system.service.gov.uk/components/task-list/ et https://design-system.service.gov.uk/patterns/step-by-step-navigation/ ; usage réel : https://www.gov.uk/learn-to-drive-a-car (capture 390px : "Show all steps", étapes en cercles numérotés reliés) |
| M12 | **Une seule étape ouverte à la fois** + bouton « étape suivante » en fin d'étape : sur mobile, tout afficher d'un coup produit des pages de 8 000–9 600 px illisibles | GOV.UK step-by-step (capture) ; wikiHow mobile — https://www.wikihow.com/Change-a-Tire (capture 390px : étapes numérotées en bloc titre gras) |
| M13 | **Bottom bar dans la « thumb zone »** : actions primaires en bas d'écran, à portée de pouce | Material Design 3 — https://m3.material.io/components/navigation-bar/guidelines (« positioned at the bottom of windows for convenient access ») ; NN/g thumb zone — https://www.nngroup.com/articles/ (44×44 CSS px min) |
| M14 | Cibles tactiles ≥ 44×44 pt, boutons primaires ≥ 48–52px de haut | Apple HIG — https://developer.apple.com/design/human-interface-guidelines/buttons (« hit region of at least 44x44 pt ») |
| M15 | Images : `width`/`height` systématiques (CLS = 0), `loading="lazy"` + `decoding="async"`, première image en `eager`/`fetchpriority="high"` (LCP), `content-visibility: auto` sur les blocs hors écran | web.dev — https://web.dev/learn/design/responsive-images et https://web.dev/articles/content-visibility |
| M16 | **Tableaux → cartes empilées sur mobile** (labels via `data-label` + `::before`), plus de scroll horizontal brutal | pattern responsive tables GOV.UK Design System — https://design-system.service.gov.uk/components/table/ |
| M17 | **PWA installable + hors-ligne** : manifest + service worker (network-first pour les pages, cache-first pour les assets) — utile en atelier, après scan du QR code | web.dev — https://web.dev/progressive-web-apps/ |
| M18 | Fil d'Ariane / retour explicite sous le header ; lien accueil dans la topbar | GOV.UK (capture 390px : breadcrumb « Home > … » sous le header bleu) |

## 2. Écarts trouvés sur le site (v2 → v3)

- **Toutes les étapes ouvertes par défaut** sur plasma (6/6) et garnitures (3/5) → pages de 9 590 px et 8 363 px sur mobile (métriques mesurées à 390×844), soit ~10 écrans de scroll
- **Images servies en 3000×4000 / 4000×3000 (3–5 Mo)** affichées en ~300 px de large, sans `width`/`height` → CLS visible (scrollHeight change après chargement)
- **Tableaux `min-width: 560px`** → scroll horizontal coupé sur mobile (capture garnitures)
- **Aucune navigation entre étapes** : pour passer à l'étape 3, il fallait remonter tout en haut
- Pas de sommaire des étapes, pas d'indicateur « étape X / Y »
- Bouton retour « Choisir un autre poste » dupliqué en haut et en bas, header non cliquable
- Pas de mode hors-ligne (atelier = connexion aléatoire), pas de manifest

## 3. Refonte appliquée (v3)

- **Parcours guidé** : une seule étape ouverte (accordéon exclusif en JS, repli natif `<details>` sans JS), pastilles de sommaire scrollables sous la bannière, bottom sheet « Étapes » avec statut (vu / en cours)
- **Bottom bar fixe** (mobile < 768px) : « Étapes » + « Étape suivante — Étape X / N » dans la thumb zone, avec `safe-area-inset-bottom` ; chaque étape a aussi ses boutons Précédente / Suivante en pied de carte
- **Scrollspy** : la pastille active et le compteur « Étape X / N » suivent la lecture ; lien `#etape-3` ouvrable directement
- **Images** : `width`/`height` (4:3 ou 3:4) → CLS 0 (vérifié : scrollHeight stable), lazy + decoding async, hero en eager/high priority, `content-visibility: auto` sur les figures
- **Tableaux** : cartes empilées avec labels sous 640px (data-label), plus de min-width
- **PWA** : `manifest.webmanifest` + `sw.js` (network-first pages, cache-first assets) → installable, fonctionne hors-ligne
- **Topbar cliquable** vers l'accueil + pastille « Accueil » sur desktop ; header avec ombre au scroll conservé
- Accessibilité conservée : skip link, focus visible 3px, cibles ≥ 44px, `prefers-reduced-motion`, `aria-current="step"`
- Microcopy humain (« Un doute sur une étape ? Demandez à votre référent »), aucun emoji

## 4. Métriques avant → après (390×844, Chromium headless)

| Page | Hauteur avant | Hauteur après (1 étape ouverte) | Étapes ouvertes avant |
|---|---|---|---|
| Garnitures | 8 363 px | ~6 100 px (étape 1 seule) | 3 / 5 |
| Découpe plasma | 9 590 px | 1 478 px | 6 / 6 |
| Découpe cisaille | 2 489 px | 1 590 px | 1 / 5 (inchangé) |
| Plieuse colonne | 935 px | 1 107 px | 1 / 3 |

Note : la hauteur « après » correspond à l'état initial (étape 1 ouverte) ; chaque étape ne se déplie qu'à la demande.

## 5. Itération v4 — dédoublonnage de la navigation (demande utilisateur)

**Problème** : les boutons « Précédente / Suivante » apparaissaient à la fois dans la bottom bar fixe et en bas de chaque étape ouverte, et le bouton « Choisir un autre poste » restait en bas de page après toutes les étapes.

**Changements** :
- Suppression des `.step-nav` (Précédente/Suivante) dans chaque étape : seule la **bottom bar fixe** navigue entre étapes (testé : 0 `.step-nav` dans le DOM, 0 erreur JS)
- Suppression du `.back-top` « Choisir un autre poste » (haut et bas de page)
- **3e bouton « Autre poste »** dans la bottom bar (lien direct vers l'accueil, icône maison), entre « Étapes » et « Étape suivante — Étape X / N »
- Bottom bar testée à 390 / 360 / 320 px : aucun débordement (icônes masquées sous 420px, tailles de police ajustées), boutons 64px de haut, `safe-area-inset-bottom` conservé
- Sur la dernière étape, « Étape suivante » devient « Revenir à l'accueil » et renvoie vers l'accueil (vérifié avec `#etape-6`)

## 6. Itération v5 — la barre du bas passe à 2 boutons (demande utilisateur)

**Problème** : le bouton « Étapes » de la barre fixe ouvrait une feuille (bottom sheet) redondante avec les pastilles du sommaire (`.toc-chip`) affichées en haut de page.

**Changements** :
- Suppression du bouton `.bb-toc` de la bottom bar et de toute la bottom sheet (`dialog#toc-sheet`, `.sheet`, liens et JS associés) : la barre fixe ne contient plus que **« Autre poste »** (`.bb-home`) et **« Étape suivante — Étape X / N »** (`.bb-next`)
- `app.js` : variables `sheet`/`sheetLinks` et tout le bloc « Bottom sheet » supprimés ; `sheetHome()` renommée `homeUrl()`
- `style.css` : section `.sheet` entièrement supprimée ; bottom bar rééquilibrée sur 2 boutons (`bb-home` flex 1, `bb-next` flex 1.5), testée à 390 px et 320 px
- Postes régénérés : 0 `.bb-toc`, 0 `.sheet`, 1 `.bb-home` + 1 `.bb-next` par page, pastilles du sommaire intactes

**Tests (Playwright headless, 390 px et 320 px, page Découpe plasma)** :
- 0 erreur JS (pageerror / console.error)
- 2 boutons, aucun débordement de texte à 390 px ni 320 px (141+205 px et 114+166 px, hauteur 64 px)
- Navigation fonctionnelle : clic pastille « étape 3 » puis « Étape suivante » → étape 4 ouverte, pastille 4 active, bouton libellé « Étape 4 / 6 »
- Capture `v5-plasma-top.jpg` (390 px) : barre du bas conforme

## 7. Itération v7 — lisibilité, contrastes et traduction (demande utilisateur)

**Problème** : l'accueil manquait de hiérarchie, les teintes orange et turquoise étaient trop claires pour du texte blanc, certains libellés du sommaire étaient tronqués et la barre mobile pouvait masquer le bas du contenu. La traduction FR/EN remplaçait aussi le HTML des éléments traduits, ce qui pouvait supprimer leur mise en forme.

**Changements** :
- Accueil compacté : en-tête clair mettant le logo en valeur, introduction réduite et quatre cartes alignées, sur une colonne mobile et deux colonnes dès 768 px
- Couleurs d'identité conservées, avec des variantes foncées accessibles pour les fonds et textes : orange `#A85410`, rouge `#A93226`, turquoise `#0F7A64`, violet `#7D3C9A`
- Guides harmonisés : nombre d'étapes dans la bannière, lien « Tous les postes » visible sur desktop, sous-titres de contenu hiérarchisés et images prioritaires toujours rendues
- Sommaire en pastilles avec libellés complets passant à la ligne ; navigation mobile convertie en `<nav>` natif et dégagement de 96 px sous la barre fixe
- `i18n.js` : traduction des nœuds de texte et des attributs `alt`/`aria-label`/`title` sans écraser le HTML ; clés normalisées pour les espaces et la punctuation, restaurations françaises à l'identique et états `aria-pressed`/`aria-label` des sélecteurs
- Nettoyage HTML : attributs SVG normalisés et espaces excédentaires supprimés
- Service worker passé au cache `dij-v7`, avec la photo principale plasma précachée

**Vérifications** :
- `node --check app.js`, `node --check i18n.js`, `node --check sw.js` : syntaxe valide
- `html-validate index.html postes/*.html` : 5 pages valides, 0 erreur
- Playwright/Chromium : 30 contrôles de mise en page sur 5 pages à 320, 360, 390, 768, 1440 et 1920 px — 0 débordement, 0 cible tactile sous 44 px, 0 image prioritaire cassée et 0 erreur JavaScript
- Navigation vérifiée : ouverture directe de `#etape-6`, clic sur une pastille puis « Étape suivante », état `aria-current` et libellé ARIA synchronisés
- Traduction vérifiée dans les deux sens : nouveaux libellés, phrases avec `<strong>`, badges EPI, alertes, attributs et pied de page conservés
- axe-core : 14 analyses mobile/desktop en FR et EN, 0 violation WCAG testée
- Revue visuelle par viewport à 320, 390, 1440 et 1920 px, y compris photos et tableaux mobiles à 320/390 px
- Mode hors-ligne vérifié sur serveur local : 12 URL dans `dij-v7`, accueil, guide, CSS, JS, traduction et photo plasma disponibles sans réseau

## 8. Itération v8 — thème du logo et navigation téléphone (demande utilisateur)

**Problème** : l'interface devait privilégier très largement l'usage sur téléphone Android et iOS, rester simple à naviguer et adopter les couleurs du logo sans modifier celui-ci.

**Changements** :
- Relevé des couleurs dominantes du logo et adoption comme thème principal : bleu `#0157A4`, bleu foncé `#0B3F75` et bleu clair `#D9E4E8` ; les couleurs des postes deviennent des accents secondaires
- Logo conservé à l'identique : même fichier, empreinte SHA-256 inchangée, sans filtre, recadrage, bordure ou habillage CSS
- Sommaire téléphone simplifié avec des numéros de 48 × 48 px et le titre de l'étape courante ; deux rangées de trois numéros sous 350 px pour éviter toute réduction des cibles
- Navigation inférieure raccourcie à « Postes », « Étape suivante » et « Accueil », avec des boutons de 60 px et 104 px de dégagement
- Compatibilité mobile renforcée : `touch-action: manipulation`, `100dvh`, safe-areas iOS sur les quatre côtés, métadonnées Apple, `apple-touch-icon`, `format-detection="telephone=no"` et thème Android aligné sur le logo
- Textes secondaires et pied de page agrandis pour améliorer la lecture sur téléphone
- Service worker passé au cache `dij-v8`

**Vérifications** :
- `node --check app.js`, `node --check i18n.js`, `node --check sw.js` et `html-validate index.html postes/*.html` : 0 erreur
- 30 contrôles Playwright sur 5 pages à 320, 360, 390, 768, 1440 et 1920 px : 0 débordement, 0 erreur JavaScript et 0 image prioritaire cassée
- 20 contrôles sur appareils émulés iPhone SE (320 px), iPhone 13, Pixel 5 et Galaxy S8 : cibles mobiles ≥ 48 px, tactile, navigation, traduction, métadonnées et logo intact validés
- Interactions tactiles vérifiées sur chaque appareil : ancre directe de l'étape 6, pastilles, étape suivante, dernier bouton « Accueil » et aller-retour FR/EN
- axe-core : 18 analyses au total (14 responsive et 4 sur appareils), 0 violation WCAG testée
- Revue visuelle des captures iPhone SE, iPhone 13, Pixel 5 et Galaxy S8
- Mode hors-ligne validé avec 12 URL dans `dij-v8`, y compris la photo plasma
