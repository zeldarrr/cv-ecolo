#!/usr/bin/env bash
# Régénère la photo du CV à partir de l'original (photo.webp, à la racine du projet).
#
# Éco-conception : la photo s'affiche à 31 mm (≈ 117 px CSS) dans une forme
# « cookie » ; l'original (420 px, 34 Kio) est donc trop grand.
#  - 240 px = 2 × la taille d'affichage (couvre les écrans Retina et le zoom du
#    CV réduit sur mobile) ;
#  - AVIF qualité 50, chroma 4:2:0 : ~6 Kio, quasi indiscernable à cette taille ;
#  - WebP en secours (navigateurs sans AVIF, avant Safari 16.4) : ~7 Kio ;
#  - métadonnées (EXIF, profil couleur, GPS) supprimées.
# Prérequis : imagemagick (magick) et libavif (avifenc).
set -euo pipefail
cd "$(dirname "$0")"
SRC="${1:-../../photo.webp}"
TMP="$(mktemp --suffix=.png)"; trap 'rm -f "$TMP"' EXIT
magick "$SRC" -strip -filter Lanczos -resize 240x240 -unsharp 0x0.6 "$TMP"
avifenc -q 50 -s 0 -y 420 --jobs 4 "$TMP" photo-240.avif
magick "$TMP" -strip -quality 55 -define webp:method=6 photo-240.webp
ls -l photo-240.* | awk '{print $5, $9}'
