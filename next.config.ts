import type { NextConfig } from 'next';

// Site 100 % statique. Aucun chemin de base : `scripts/inline.mjs` intègre les
// ressources dans la page, qui fonctionne donc sous n'importe quelle adresse.
const nextConfig: NextConfig = {
  output: 'export', // génère des fichiers HTML/CSS statiques dans out/
  images: { unoptimized: true }, // aucune image passée par next/image
};

export default nextConfig;
