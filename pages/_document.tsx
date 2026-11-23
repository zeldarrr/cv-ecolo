import { Html, Head, Main, NextScript } from 'next/document';

/*
 * Thème clair (Catppuccin Latte) écrit directement dans le HTML : pas de script
 * pour l'appliquer, pas de flash, pas de JavaScript du tout sur cette page.
 */
export default function Document() {
  return (
    <Html
      lang="en"
      className="light"
      data-theme-color="catppuccin"
      data-shape="pill"
      data-cv-layout="2col"
      data-cv-density="normal"
    >
      <Head />
      <body className="cv-page">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
