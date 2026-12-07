# Mon CV éco-conçu avec Next.js

Site en ligne : https://zeldarrr.github.io/cv-ecolo/

## Les fichiers

| Fichier | À quoi il sert |
|---|---|
| `pages/index.js` | le contenu du CV |
| `pages/_document.js` | la langue de la page |
| `style.css` | l'apparence à l'écran |
| `print.css` | l'apparence à l'impression |
| `polices.css` | les polices (réduites aux caractères utilisés) |
| `photo.avif` | ma photo (6 Ko) |
| `next.config.js` | demande un site statique |
| `docs/index.html` | la page publiée sur GitHub Pages |
| `ARGUMENTS.md` | mes arguments sur l'écologie |

## Lancer le projet

```bash
pnpm install
pnpm dev        # pour travailler : http://localhost:3000
pnpm publier    # fabrique le site et le copie dans docs/
```

## Résultat

EcoIndex : A, 91/100 (7 décembre 2026) : 1 requête, 153 éléments, 44 Ko.

Remarque : si j'ajoute un caractère qui n'était pas dans le CV, il s'affichera
avec une autre police, car les polices ne contiennent que les caractères utilisés.
