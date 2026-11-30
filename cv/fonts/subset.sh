#!/usr/bin/env bash
# Régénère les polices du CV : un sous-ensemble WOFF2 PAR GRAISSE, limité aux
# glyphes réellement affichés dans cette graisse (glyphs/<graisse>.txt).
# Éco-conception : 6 polices de 128 Kio -> 6 fichiers de 1 à 7 Kio. Seul le
# crénage (kern) est conservé comme fonction typographique.
#
# À relancer si on modifie le texte du CV avec un caractère absent de la liste :
# l'ajouter dans glyphs/<graisse>.txt (graisses : 300 nom, 400 texte, 500 dates et
# contacts, 600 libellés, 700 titres, 800 en-têtes et étiquettes), puis :
#   bash cv/fonts/subset.sh
# Prérequis : uv (https://docs.astral.sh/uv/), qui installe fonttools à la volée.
set -euo pipefail
cd "$(dirname "$0")"
for w in 300 400 500 600 700 800; do
  uv run --quiet --with fonttools --with brotli pyftsubset "src/google-sans-flex-$w.ttf" \
    --text-file="glyphs/$w.txt" --flavor=woff2 \
    --layout-features='kern' --no-hinting --desubroutinize \
    --drop-tables+=STAT,gasp \
    --output-file="google-sans-flex-$w.woff2"
done
ls -l *.woff2 | awk '{print $5, $9}'
