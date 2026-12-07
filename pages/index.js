import fs from 'fs';
import Head from 'next/head';

// Pas de JavaScript envoyé au navigateur : le CV ne bouge pas, il n'en a pas besoin.
export const config = { unstable_runtimeJS: false };

// Exécuté une seule fois, au moment du build : on lit le style et la photo
// pour les mettre directement dans la page (une seule requête).
export async function getStaticProps() {
  const style = fs.readFileSync('polices.css', 'utf8') + fs.readFileSync('style.css', 'utf8');
  const impression = fs.readFileSync('print.css', 'utf8');
  const photo = fs.readFileSync('photo.avif').toString('base64');

  return {
    props: {
      style: style.replace(/\s+/g, ' '), // enlève les espaces en trop
      impression: impression.replace(/\s+/g, ' '),
      photo,
    },
  };
}

export default function Home({ style, impression, photo }) {
  return (
    <>
      <Head>
        <title>Luka Blanchard — CV</title>
        <meta name="description" content="CV of Luka Blanchard, full-stack developer — looking for a 12–14 week internship, March / April 2027." />
        <meta name="robots" content="noindex" />
        <meta name="theme-color" content="#EFF1F5" />
        <link rel="icon" href="data:," />
        <style dangerouslySetInnerHTML={{ __html: style }} />
        <style media="print" dangerouslySetInnerHTML={{ __html: impression }} />
      </Head>

      <main className="sheet" aria-label="Curriculum vitae">
        <div className="cv-scale">
          <header className="cv-head">
            <div className="cv-head-txt">
              <h1><span>Luka</span> Blanchard</h1>
              <p className="cv-title">Full-stack developer</p>
              <p className="cv-cible">Looking for a 12–14 week internship — March / April 2027</p>
              <ul className="cv-contact">
                <li className="i-mail">
                  <a href="mailto:luka.b@outlook.fr">luka.b@outlook.fr</a>
                </li>
                <li className="i-call">
                  <a href="tel:+33611754736">06 11 75 47 36</a>
                </li>
                <li className="i-location_on">Vendin-le-Vieil (62) — can commute to Lens / Lille</li>
                <li className="i-person">
                  <a href="https://zeldar.dev">zeldar.dev</a>
                </li>
                <li className="i-code">
                  <a href="https://github.com/zeldarrr">github.com/zeldarrr</a>
                </li>
                <li className="i-work">
                  <a href="https://www.linkedin.com/in/luka-blanchard">in/luka-blanchard</a>
                </li>
              </ul>
            </div>
            <img className="cv-photo" src={`data:image/avif;base64,${photo}`} alt="" aria-hidden="true" width="240" height="240" decoding="async" />
          </header>
          <div className="cv-col main">
            <section className="cv-sec" data-sec="exp">
              <h2 className="h-work">Experience</h2>
              <div className="cv-entry vedette">
                <span className="what">Full-stack developer — internship</span>
                <span className="when">2026</span>
                <p className="who"><a className="lien" href="https://www.bedvoy.com/">bedvoy.com</a>Bedvoy <span className="where">— Hotel booking by the day</span></p>
                <ul>
                  <li>Direct contact with the client: gathering requirements and acting on feedback.</li>
                  <li>React 19 / TypeScript front end, Express + Prisma + PostgreSQL API.</li>
                  <li>JWT authentication, two-factor, Google sign-in.</li>
                  <li>Capacitor mobile build, admin back-office, PDF invoicing. Docker and GitLab CI.</li>
                </ul>
                <span className="tag">Relation client</span>
                <span className="tag">React 19</span>
                <span className="tag">TypeScript</span>
                <span className="tag">Express</span>
                <span className="tag">Prisma</span>
                <span className="tag">PostgreSQL</span>
              </div>
              <div className="cv-entry">
                <span className="what">Web developer — internship</span>
                <span className="when">2023</span>
                <p className="who">Alliance Technique</p>
                <ul>
                  <li>Google Maps API integration and client management interfaces.</li>
                </ul>
                <span className="tag">JavaScript</span>
                <span className="tag">API Google Maps</span>
              </div>
              <div className="cv-entry">
                <span className="what">Technical services — green spaces</span>
                <span className="when">2022</span>
                <p className="who">Town of Vendin-le-Vieil</p>
                <ul>
                  <li>Green-space upkeep and deliveries.</li>
                </ul>
              </div>
            </section>
            <section className="cv-sec" data-sec="proj">
              <h2 className="h-code">Projects</h2>
              <div className="cv-entry">
                <span className="what">TPU Lens</span>
                <a className="lien" href="https://github.com/zeldarrr/TPU_lens-public-">github.com/zeldarrr/TPU_lens-public-</a>
                <p className="who where">Personal project</p>
                <p className="desc">Capture, OCR and summary on the <strong>Tensor G5 NPU</strong>, no cloud. Manual port of the native LiteRT shim.</p>
                <span className="tag">Kotlin</span>
                <span className="tag">Jetpack Compose</span>
                <span className="tag">ML Kit</span>
                <span className="tag">LiteRT</span>
              </div>
              <div className="cv-entry">
                <span className="what">Self-hosted server</span>
                <a className="lien" href="https://zeldar.dev">zeldar.dev</a>
                <p className="who where">Personal project</p>
                <p className="desc">Fifteen Docker containers in <strong>3.3 GB of RAM</strong>: Caddy reverse proxy, Tailscale access, dashboard written in Go.</p>
                <span className="tag">Go</span>
                <span className="tag">Docker</span>
                <span className="tag">Caddy</span>
                <span className="tag">Tailscale</span>
              </div>
              <div className="cv-entry">
                <span className="what">Management application</span>
                <p className="who where">University project, in pairs</p>
                <p className="desc">Commercial management in Java: clients, stock, PDF invoices, relational database.</p>
                <span className="tag">Java</span>
                <span className="tag">Swing</span>
                <span className="tag">PostgreSQL</span>
              </div>
              <div className="cv-entry">
                <span className="what">Web Marathon</span>
                <a className="lien" href="https://github.com/nezzeur/marathon-web">github.com/nezzeur/marathon-web</a>
                <p className="who where">University hackathon — team</p>
                <p className="desc">A music blog written during the university's web development marathon: article
             authoring, media, search and filters.</p>
                <span className="tag">Laravel</span>
                <span className="tag">Blade</span>
                <span className="tag">Tailwind CSS</span>
              </div>
            </section>
          </div>
          <div className="cv-col side">
            <section className="cv-sec" data-sec="form">
              <h2 className="h-school">Education</h2>
              <div className="cv-entry">
                <span className="what">BUT Informatique (BSc Computer Science) — 3rd year</span>
                <span className="when">2024 — 2027</span>
                <p className="who">IUT de Lens — Université d'Artois</p>
              </div>
              <div className="cv-entry">
                <span className="what">French Baccalauréat — Computer Science & Maths majors</span>
                <span className="when">2024</span>
                <p className="who">Lycée Voltaire, Wingles</p>
              </div>
            </section>
            <section className="cv-sec" data-sec="skills">
              <h2 className="h-deployed_code">Skills</h2>
              <p className="cat">Languages</p>
              <ul className="cv-tiles">
                <li className="cv-tile i-lg-kotlin lg-kotlin">Kotlin</li>
                <li className="cv-tile i-lg-java lg-java">Java</li>
                <li className="cv-tile i-lg-python lg-python">Python</li>
                <li className="cv-tile i-lg-typescript lg-typescript">TypeScript</li>
                <li className="cv-tile i-lg-javascript lg-javascript">JavaScript</li>
                <li className="cv-tile i-lg-php lg-php">PHP</li>
                <li className="cv-tile i-lg-html lg-html">HTML</li>
                <li className="cv-tile i-lg-css lg-css">CSS</li>
                <li className="cv-tile i-lg-bash lg-bash">Bash</li>
              </ul>
              <p className="cat">Front end</p>
              <p className="list">React 19 · Jetpack Compose · Tailwind CSS · Vite · Blade</p>
              <p className="cat">Back end</p>
              <p className="list">Node.js / Express · Laravel · Flask · Prisma · API REST</p>
              <p className="cat">Data</p>
              <p className="list">SQL · PostgreSQL · MySQL · SQLite · Redis</p>
              <p className="cat">Tools & infrastructure</p>
              <p className="list">Git · GitLab CI · Docker · Linux · Caddy</p>
              <p className="cat">Currently learning <span className="list">Go</span></p>
            </section>
            <section className="cv-sec" data-sec="lang">
              <h2 className="h-translate">Languages</h2>
              <ul className="cv-inline">
                <li><b>French</b> — native</li>
                <li><b>English</b> — intermediate, technical documentation daily</li>
              </ul>
            </section>
            <section className="cv-sec" data-sec="interets">
              <h2 className="h-sports_basketball">Interests</h2>
              <p className="list">PC building and maintenance · Club basketball · Video games — strategy and RPG</p>
            </section>
          </div>
          <footer className="cv-foot">
            <span>Luka Blanchard — Full-stack developer</span>
            <span>zeldar.dev · 2026-10-16</span>
          </footer>
        </div>
      </main>
    </>
  );
}
