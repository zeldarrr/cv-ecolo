import { Html, Head, Main, NextScript } from 'next/document';

/*
 * Thème clair unique, décrit entièrement en CSS : pas de script pour l'appliquer,
 * pas de flash, pas de JavaScript du tout sur cette page.
 */
export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
