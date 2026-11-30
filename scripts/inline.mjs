/*
 * Dernière étape du build : transforme l'export Next.js (out/) en un site d'UNE
 * seule requête (docs/index.html). La feuille de style, les polices et la photo
 * AVIF sont intégrées au HTML : rien ne bloque l'affichage, aucun aller-retour
 * supplémentaire, aucun fichier à revalider à chaque visite.
 * Seul le WebP de secours reste à part : un navigateur sans AVIF le télécharge.
 */
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const lire = (url) => readFileSync(path.join('out', url));
const dataUri = (type, url) => `data:${type};base64,${lire(url).toString('base64')}`;

let html = readFileSync('out/index.html', 'utf8');
let secours = '';
let impression = '';

/* Retire le bloc `@media print{…}` d'une feuille et le met de côté. */
function isolerImpression(css) {
  const debut = css.indexOf('@media print{');
  if (debut < 0) return css;
  const ouverture = css.indexOf('{', debut);
  let niveau = 0;
  for (let i = ouverture; i < css.length; i++) {
    if (css[i] === '{') niveau++;
    else if (css[i] === '}' && --niveau === 0) {
      impression += css.slice(ouverture + 1, i);
      return css.slice(0, debut) + css.slice(i + 1);
    }
  }
  throw new Error('inline : bloc @media print mal fermé');
}

/* CSS : chaque <link rel="stylesheet"> devient un <style>. */
html = html.replace(/<link rel="preload" href="[^"]+\.css"[^>]*>/g, '');
html = html.replace(/<link rel="stylesheet" href="([^"]+\.css)"[^>]*>/g, (_, href) => {
  const css = lire(href)
    .toString('utf8')
    .replace(/url\(["']?([^"')]+\.woff2)["']?\)/g, (_, police) => {
      const url = path.posix.resolve(path.posix.dirname(href), police);
      return `url(${dataUri('font/woff2', url)})`;
    });
  return `<style>${isolerImpression(css).trim()}</style>`;
});

/* Photo : AVIF dans la page, WebP en secours dans un fichier voisin. */
html = html.replace(/\/_next\/static\/media\/[^"' ]+\.avif/g, (url) => dataUri('image/avif', url));
html = html.replace(/\/_next\/static\/media\/[^"' ]+\.webp/g, (url) => {
  secours = url;
  return 'photo.webp';
});

/* Balises propres au fonctionnement de Next.js, inutiles sans JavaScript. */
html = html
  .replace(/<meta name="next-head-count"[^>]*>/, '')
  .replace(/<link data-next-font[^>]*>/g, '')
  .replace(/ data-next-head=""/g, '')
  .replace(/<noscript data-n-css(="")?><\/noscript>/, '')
  .replace(/<div id="__next">([\s\S]*)<\/div><\/body>/, '$1</body>')
  .replace(/<!-- -->/g, '')
  .replace(/<\/style><style>/g, ''); // une seule balise <style> pour l'écran

/* Feuille d'impression déclarée comme telle (repérée par les outils d'audit),
   placée après les styles d'écran pour qu'elle l'emporte. */
if (!impression) throw new Error('inline : règles d’impression introuvables');
html = html.replace('</head>', () => `<style media="print">${impression}</style></head>`);

/* Garde-fous : le build échoue plutôt que de publier une page incomplète. */
for (const [motif, message] of [
  [/\/_next\//, 'il reste un fichier externe /_next/'],
  [/<script/, 'la page contient du JavaScript'],
  [/<link[^>]+stylesheet/, 'il reste une feuille de style externe'],
  [/id="__next"/, 'le conteneur __next n’a pas été retiré'],
]) {
  if (motif.test(html)) throw new Error(`inline : ${message}`);
}
if (!secours) throw new Error('inline : photo WebP introuvable');

const page404 =
  '<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">' +
  '<meta name="robots" content="noindex"><link rel="icon" href="data:,"><title>404 — Page not found</title>' +
  '<body style="font-family:system-ui,sans-serif;text-align:center;padding:20vh 16px">' +
  '<main><h1>404</h1><p>Page not found. <a href="/cv-ecolo/">Back to the CV</a></p></main>';

rmSync('docs', { recursive: true, force: true });
mkdirSync('docs');
writeFileSync('docs/index.html', html);
writeFileSync('docs/404.html', page404);
writeFileSync('docs/.nojekyll', '');
copyFileSync(path.join('out', secours), 'docs/photo.webp');
console.log(`docs/index.html : ${Buffer.byteLength(html)} octets (une seule requête)`);
