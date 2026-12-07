import { Html, Head, Main, NextScript } from 'next/document';

// Sert à indiquer la langue de la page (utile pour les lecteurs d'écran).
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
