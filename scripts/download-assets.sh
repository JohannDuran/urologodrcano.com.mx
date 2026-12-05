#!/usr/bin/env bash
# Descarga las imágenes originales de urologodrcano.com.mx a public/images.
# Ejecutar desde la raíz del proyecto:  bash scripts/download-assets.sh   (o: pnpm assets)
set -euo pipefail

BASE="https://urologodrcano.com.mx/wp-content/uploads/2022/01"
DEST="public/images"
mkdir -p "$DEST"

FILES=(
  "descarga__1_-removebg-preview.png"                 # logo
  "urologo-en-merida.jpg"                             # hero
  "urologos-en-merida-yucatan.jpg"                    # cirugía láser
  "clinica-de-urologia-en-merida.jpg"                 # cirugía percutánea
  "cirugia-urologica-en-merida.jpg"                   # cirugía laparoscópica
  "1.png" "2.png" "3.png" "4.png"                     # certificaciones
)

for f in "${FILES[@]}"; do
  if curl -fL --retry 3 --silent --show-error -o "$DEST/$f" "$BASE/$f"; then
    echo "OK   $f"
  else
    echo "FAIL $f" >&2
  fi
done

# Favicon (versión 270x270 del sitio original)
curl -fL --retry 3 --silent --show-error \
  -o "$DEST/favicon.jpg" \
  "$BASE/cropped-urologo-en-merida-2-e1643650134364-270x270.jpg" && echo "OK   favicon.jpg" || echo "FAIL favicon.jpg" >&2

# Imágenes del blog (public/images/blog)
UPLOADS="https://urologodrcano.com.mx/wp-content/uploads"
mkdir -p "$DEST/blog"
BLOG_FILES=(
  "2023/02/Fulgora-Fotos-destacadas-4.jpg"
  "2023/02/laser-en-urologia.jpg"
  "2023/02/cancer-renal.jpg"
  "2022/11/ureteroscopia.jpeg"
  "2022/09/fimosis.png"
  "2022/09/hematuria-que-es.jpeg"
  "2022/08/cistoscopia.jpg"
)
for f in "${BLOG_FILES[@]}"; do
  name="$(basename "$f")"
  if curl -fL --retry 3 --silent --show-error -o "$DEST/blog/$name" "$UPLOADS/$f"; then
    echo "OK   blog/$name"
  else
    echo "FAIL blog/$name" >&2
  fi
done

echo "Listo. Imágenes en $DEST"
