# CV éco-conçu — Next.js

CV de Luka Blanchard en une seule page statique, construite avec Next.js et pensée
pour peser le moins possible (cours « L'écologie et l'IT »).

**Site :** https://zeldarrr.github.io/cv-ecolo/

## Ce qui a été fait pour réduire l'impact

| Mesure (transfert réseau compressé) | Avant | Après |
|---|---|---|
| Poids de la page | 452 Kio | **≈ 45 Kio** (photo comprise) |
| Requêtes | 15 | 9 |
| JavaScript envoyé | 7 fichiers, ~150 Kio | **0** |

- **Zéro JavaScript** : page statique générée au build (Pages Router +
  `unstable_runtimeJS: false`). Thème, ajustement à l'A4 et mise à l'échelle mobile
  sont écrits en CSS.
- **Polices** : un sous-ensemble WOFF2 par graisse, limité aux glyphes affichés
  (1 à 7 Kio chacun, contre 128 Kio) — `cv/fonts/subset.sh`.
- **CSS** : seul ce que la page utilise (thème clair uniquement, sélecteurs inutiles
  retirés) : ~6 Kio compressé.
- **Photo** : 240 px, AVIF qualité 50 (6 Kio) + WebP de secours ; l'original
  faisait 34 Kio — `cv/photo/optimize.sh`.
- **Icônes** : seules les 21 affichées, SVG optimisés.
- **Pas de favicon à télécharger** (icône `data:` vide), pas de 404.

Mesuré en production sur un build `next build` ; ce sont des octets transférés, pas
une mesure d'énergie.

## Mesurer

Quelques outils à lancer sur l'adresse du site :
[PageSpeed Insights](https://pagespeed.web.dev/),
[Website Carbon](https://www.websitecarbon.com/),
[EcoIndex](https://www.ecoindex.fr/), [GTmetrix](https://gtmetrix.com/).

Limites propres à GitHub Pages (hors du code) : les fichiers sont servis avec un
cache de 10 minutes (`max-age=600`) et sans en-têtes personnalisables, ce que
PageSpeed signale comme « durée de cache inefficace ». La page porte une balise
`noindex` : le score SEO de Lighthouse en tient compte.

## Reconstruire

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm build:pages    # export statique dans docs/ (chemin de base /cv-ecolo)
```

GitHub Pages sert le dossier `docs/` de la branche `main`.
Les polices d'origine (`cv/fonts/src/*.ttf`) et la photo d'origine ne sont pas dans
ce dépôt : `subset.sh` et `optimize.sh` documentent comment les régénérer.

## Origine

Mise en page et design repris de zeldar.dev/cv.html (Material 3 Expressive), portés
en React puis allégés.
