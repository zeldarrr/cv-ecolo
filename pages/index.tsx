import Head from 'next/head';
import type { PageConfig } from 'next';
import { CV } from '../cv/cv-data';
import { Sheet, iconesUtilisees } from '../cv/sheet';
import { spriteFor } from '../cv/sprite';

/*
 * Éco-conception : page 100 % statique (générée au build) et livrée SANS
 * JavaScript. Le thème est dans le HTML, l'ajustement à une page A4 est une
 * valeur CSS fixe et la mise à l'échelle sur petit écran se fait en CSS.
 */
export const config: PageConfig = { unstable_runtimeJS: false };

export default function CvPage() {
  return (
    <>
      <Head>
        <title>{`${CV.identite.prenom} ${CV.identite.nom} — CV`}</title>
        <meta name="description" content="CV de Luka Blanchard, développeur full-stack — stage de 12 à 14 semaines, mars / avril 2027." />
        <meta name="robots" content="noindex" />
        <meta name="color-scheme" content="light" />
        <meta name="theme-color" content="#EFF1F5" />
        {/* Icône vide en data: évite une requête /favicon.ico (qui renverrait une 404). */}
        <link rel="icon" href="data:," />
      </Head>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'none' }}
        dangerouslySetInnerHTML={{ __html: spriteFor(iconesUtilisees()) }}
      />
      <div className="sheet-wrap">
        <article className="sheet" aria-label="Curriculum vitae">
          <Sheet lang="en" />
        </article>
      </div>
    </>
  );
}
