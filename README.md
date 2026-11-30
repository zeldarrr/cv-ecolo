# CV éco-conçu — Next.js

CV de Luka Blanchard en une seule page statique, construite avec Next.js et pensée
pour peser le moins possible (cours « L'écologie et l'IT »).

**Site :** https://zeldarrr.github.io/cv-ecolo/

## Ce qui a été fait pour réduire l'impact

| Mesure (transfert réseau compressé) | Avant | 1re version | Actuelle |
|---|---|---|---|
| Poids de la page | 452 Kio | ≈ 45 Kio | **≈ 42 Kio** (photo comprise) |
| Requêtes | 15 | 9 | **1** |
| JavaScript envoyé | 7 fichiers, ~150 Kio | 0 | **0** |
| Éléments HTML | — | 289 | **153** |

- **Zéro JavaScript** : page statique générée au build (Pages Router +
  `unstable_runtimeJS: false`). Thème, ajustement à l'A4 et mise à l'échelle mobile
  sont écrits en CSS.
- **Une seule requête** : `scripts/inline.mjs` intègre au HTML la feuille de style,
  les polices et la photo AVIF. Rien ne bloque l'affichage.
- **DOM léger** : les icônes sont posées en CSS sur des pseudo-éléments (plus aucun
  `<svg>` dans la page) et les conteneurs inutiles ont disparu.
- **Polices** : un sous-ensemble WOFF2 par graisse, limité aux glyphes affichés
  (1 à 6 Kio chacun, contre 128 Kio) — `cv/fonts/subset.sh`.
- **CSS** : thème clair unique, ni animation ni transition, formes simplifiées.
- **Photo** : 240 px, AVIF qualité 50 (6 Kio) ; l'original faisait 34 Kio —
  `cv/photo/optimize.sh`. Un WebP de secours n'est téléchargé que sans AVIF.
- **Aucun tiers** : ni mesure d'audience, ni police distante, ni cookie.
- **Accessibilité** : zone principale `<main>`, contrastes relevés au niveau AA.

Ce sont des octets transférés et des scores d'outils, pas une mesure d'énergie.

## Résultats (30/11/2026)

| Outil | 1re version | Actuelle |
|---|---|---|
| EcoIndex | A, 87/100 (23/11) | **A, 91/100** |
| [Website Carbon](https://www.websitecarbon.com/website/zeldarrr-github-io-cv-ecolo/) | non testé sur le site | **A+**, plus propre que 99 % des pages, < 0,01 g CO₂ par visite |
| Yellow Lab Tools | 97/100 | **100/100** |
| PageSpeed mobile (performance / accessibilité) | 99 / 87 | **100 / 95** |
| PageSpeed ordinateur (performance / accessibilité) | 100 / 87 | **100 / 100** |

## Mesurer

Quelques outils à lancer sur l'adresse du site :
[EcoIndex](https://www.ecoindex.fr/),
[Website Carbon](https://www.websitecarbon.com/),
[PageSpeed Insights](https://pagespeed.web.dev/),
[Yellow Lab Tools](https://yellowlab.tools/).

## Choix assumés et limites

- **CSS intégré** : certaines listes de bonnes pratiques conseillent un fichier CSS
  séparé, réutilisable en cache d'une page à l'autre. Ici il n'y a qu'une page, et
  GitHub Pages ne garde les fichiers que 10 minutes : l'intégrer est préférable.
- **`noindex`** : le CV contient des coordonnées personnelles, il reste volontairement
  hors des moteurs de recherche. Le score SEO de Lighthouse en tient compte.
- **Zones tactiles sur mobile** : la feuille A4 est réduite à la largeur de l'écran,
  les liens de contact y sont donc petits. Les corriger demanderait une mise en page
  mobile différente.
- **Hébergement** : durée de cache et compression (gzip) sont fixées par GitHub Pages.

## Reconstruire

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm build:pages    # build puis page unique dans docs/
```

GitHub Pages sert le dossier `docs/` de la branche `main`.
Les polices d'origine (`cv/fonts/src/*.ttf`) et la photo d'origine ne sont pas dans
ce dépôt : `subset.sh` et `optimize.sh` documentent comment les régénérer.

## Origine

Mise en page et design repris de zeldar.dev/cv.html (Material 3 Expressive), portés
en React puis allégés.
