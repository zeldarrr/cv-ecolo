import type { NextConfig } from 'next';

// Déploiement GitHub Pages : site 100 % statique servi sous /<nom-du-dépôt>.
// PAGES_BASE_PATH est défini par `pnpm build:pages` ; en local il est vide.
const basePath = process.env.PAGES_BASE_PATH ?? '';

const nextConfig: NextConfig = {
  output: 'export', // génère des fichiers HTML/CSS statiques dans out/
  basePath,
  images: { unoptimized: true }, // aucune image passée par next/image
};

export default nextConfig;
