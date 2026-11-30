import Head from 'next/head';
import type { PageConfig } from 'next';
import { CV } from '../cv/cv-data';
import { Sheet, iconesUtilisees } from '../cv/sheet';
import { iconCss } from '../cv/sprite';

/*
 * Éco-conception : page 100 % statique (générée au build) et livrée SANS
 * JavaScript. Le thème est dans le HTML, l'ajustement à une page A4 est une
 * valeur CSS fixe et la mise à l'échelle sur petit écran se fait en CSS.
 */
export const config: PageConfig = { unstable_runtimeJS: false };

export default function CvPage() {
  const { contacts, tuiles, titres } = iconesUtilisees();
  return (
    <>
      <Head>
        <title>{`${CV.identite.prenom} ${CV.identite.nom} — CV`}</title>
        <meta
          name="description"
          content="CV of Luka Blanchard, full-stack developer — looking for a 12–14 week internship, March / April 2027."
        />
        <meta name="robots" content="noindex" />
        <meta name="theme-color" content="#EFF1F5" />
        <link rel="icon" href="data:," />
        <style dangerouslySetInnerHTML={{ __html: iconCss(contacts, tuiles, titres) }} />
      </Head>
      <main className="sheet" aria-label="Curriculum vitae">
        <Sheet lang="en" />
      </main>
    </>
  );
}
