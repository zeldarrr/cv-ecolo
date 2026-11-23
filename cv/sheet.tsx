/*
 * Rendu du CV : port en React de cv.js (zeldar.dev). Le HTML produit et les
 * classes CSS sont ceux du site d'origine. Composant 100 % serveur : la page
 * est générée une fois au build et livrée sans aucun JavaScript.
 */

import {
  CV,
  type Bullets,
  type Competence,
  type Experience,
  type Formation,
  type L10n,
  type Lang,
  type Projet,
} from './cv-data';
import photoAvif from './photo/photo-240.avif';
import photoWebp from './photo/photo-240.webp';

type Section = { id: string; col: 'main' | 'side'; ic: string; fr: string; en: string };

/* Sections : identifiants stables, indépendants de la langue. */
const SECTIONS: Section[] = [
  { id: 'profil', col: 'main', ic: 'person', fr: 'Accroche', en: 'Profile' },
  { id: 'exp', col: 'main', ic: 'work', fr: 'Expérience', en: 'Experience' },
  { id: 'proj', col: 'main', ic: 'code', fr: 'Projets', en: 'Projects' },
  { id: 'form', col: 'side', ic: 'school', fr: 'Formation', en: 'Education' },
  { id: 'skills', col: 'side', ic: 'deployed_code', fr: 'Compétences', en: 'Skills' },
  { id: 'lang', col: 'side', ic: 'translate', fr: 'Langues', en: 'Languages' },
  { id: 'interets', col: 'side', ic: 'sports_basketball', fr: "Centres d'intérêt", en: 'Interests' },
];

/* Une entrée avec `defaut: false` n'est pas affichée. */
const visible = (x: { defaut?: boolean }) => x.defaut !== false;
const sectionVisible = (id: string) => CV.reglages.sections[id] !== false;

const nomItem = (it: string | [string, string]) => (Array.isArray(it) ? it[0] : it);

/* ---------- petits composants ---------- */

function Icon({ name, cls = '' }: { name: string; cls?: string }) {
  return (
    <svg className={`md-icon ${cls}`.trim()} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

/* Les textes du CV n'utilisent que <strong> : on le rend en JSX plutôt que
   d'injecter du HTML. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(<strong>.*?<\/strong>)/g).map((part, i) =>
        part.startsWith('<strong>') ? <strong key={i}>{part.slice(8, -9)}</strong> : part,
      )}
    </>
  );
}

function Tags({ list }: { list?: string[] }) {
  if (!list?.length) return null;
  return (
    <div className="cv-tags">
      {list.map((x) => (
        <span key={x}>{x}</span>
      ))}
    </div>
  );
}

/* Un lien du CV ne pointe que vers https:, mailto: ou le site lui-même. */
const sur = (h?: string) => typeof h === 'string' && /^(https:|mailto:|tel:|\/)/i.test(h.trim());

function Lien({ x }: { x: { lien?: string; href?: string } }) {
  if (!x.lien || !sur(x.href)) return null;
  return (
    <span className="lien">
      <a href={x.href!.trim()}>{x.lien}</a>
    </span>
  );
}

/* ---------- la feuille ---------- */

export function Sheet({ lang }: { lang: Lang }) {
  /* Les champs sont soit une chaîne unique, soit { fr, en }. */
  const t = (v: L10n | undefined) =>
    v == null ? '' : typeof v === 'string' ? v : (v[lang] ?? v.fr ?? '');
  const Bul = ({ points }: { points: Bullets }) => {
    const p = points?.[lang] ?? [];
    return p.length ? (
      <ul>
        {p.map((x) => (
          <li key={x}>
            <Rich text={x} />
          </li>
        ))}
      </ul>
    ) : null;
  };

  const entryExp = (e: Experience, i: number) => {
    const ou = t(e.lieu);
    return (
      <div key={e.id} className={`cv-entry${i === 0 ? ' vedette' : ''}`}>
        <div className="row">
          <span className="what">{t(e.poste)}</span>
          <span className="when">{t(e.periode)}</span>
        </div>
        <p className="who">
          <Lien x={e} />
          {t(e.org)}
          {ou && (
            <>
              {' '}
              <span className="where">— {ou}</span>
            </>
          )}
        </p>
        <Bul points={e.points} />
        <Tags list={e.tags} />
      </div>
    );
  };

  const entryProj = (p: Projet) => (
    <div key={p.id} className="cv-entry">
      <div className="row">
        <span className="what">{t(p.nom)}</span>
        <Lien x={p} />
      </div>
      <p className="who">
        <span className="where">{t(p.role)}</span>
      </p>
      <p className="desc">
        <Rich text={t(p.desc)} />
      </p>
      <Tags list={p.tags} />
    </div>
  );

  const entryForm = (f: Formation) => (
    <div key={f.id} className="cv-entry">
      <div className="row">
        <span className="what">{t(f.titre)}</span>
        <span className="when">{t(f.periode)}</span>
      </div>
      <p className="who">{t(f.org)}</p>
      <Bul points={f.points} />
    </div>
  );

  const skill = (c: Competence) => {
    if (c.enLigne) {
      return (
        <div key={c.id} className="cv-skill inline">
          <p className="cat">
            {t(c.cat)} <span className="list">{c.items.map(nomItem).join(' · ')}</span>
          </p>
        </div>
      );
    }
    return (
      <div key={c.id} className="cv-skill">
        <p className="cat">{t(c.cat)}</p>
        {c.tuiles ? (
          <ul className="cv-tiles">
            {c.items.map((it) => {
              const [nom, ic] = Array.isArray(it) ? it : [it, null];
              return (
                <li key={nom} className={`cv-tile ${ic ?? ''}`.trim()}>
                  {ic && <Icon name={ic} />}
                  <span>{nom}</span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="list">{c.items.map(nomItem).join(' · ')}</p>
        )}
      </div>
    );
  };

  /* Titre de section : l'icône dans une forme Material 3 Expressive, puis le nom. */
  const section = (s: Section, inner: React.ReactNode[] | React.ReactNode) => {
    if (Array.isArray(inner) && inner.length === 0) return null;
    return (
      <section key={s.id} className="cv-sec" data-sec={s.id}>
        <h2>
          <span className="cv-forme" aria-hidden="true">
            <Icon name={s.ic} />
          </span>
          {s[lang]}
        </h2>
        {inner}
      </section>
    );
  };

  const body = (col: 'main' | 'side') =>
    SECTIONS.filter((s) => s.col === col && sectionVisible(s.id)).map((s) => {
      switch (s.id) {
        case 'profil':
          return section(s, <p><Rich text={t(CV.profil)} /></p>);
        case 'exp':
          return section(s, CV.experiences.filter(visible).map(entryExp));
        case 'proj':
          return section(s, CV.projets.filter(visible).map(entryProj));
        case 'form':
          return section(s, CV.formation.filter(visible).map(entryForm));
        case 'skills':
          return section(s, CV.competences.filter(visible).map(skill));
        case 'lang':
          return section(
            s,
            <ul className="cv-inline">
              {CV.langues.filter(visible).map((l) => (
                <li key={l.id}>
                  <b>{t(l.nom)}</b> — {t(l.niv)}
                </li>
              ))}
            </ul>,
          );
        case 'interets':
          return section(
            s,
            <p className="list">{CV.interets.filter(visible).map((i) => t(i.t)).join(' · ')}</p>,
          );
      }
      return null;
    });

  const id = CV.identite;
  const note = t(id.note);
  const contacts = CV.contact.concat(CV.liens).filter(visible);

  return (
    <div className="cv-scale">
      <header className="cv-head">
        <div className="cv-head-txt">
          <h1>
            <span>{id.prenom}</span> {id.nom}
          </h1>
          <p className="cv-title">
            {t(id.titre)}
            {note && (
              <>
                {' '}
                <span className="note">· {note}</span>
              </>
            )}
          </p>
          {t(id.recherche) && (
            <p className="cv-cible">
              <Icon name="flag" cls="sm" />
              <span>{t(id.recherche)}</span>
            </p>
          )}
          <ul className="cv-contact">
            {contacts.map((c) => (
              <li key={c.id}>
                <Icon name={c.ic} />
                {c.href ? <a href={c.href}>{t(c.v)}</a> : t(c.v)}
              </li>
            ))}
          </ul>
        </div>
        {/* Photo décorative (comme sur le CV d'origine). AVIF d'abord, WebP en secours :
            le navigateur ne télécharge qu'un seul fichier (~6 Kio). width/height évitent
            tout décalage de mise en page. */}
        <picture>
          <source type="image/avif" srcSet={photoAvif.src} />
          <img
            className="cv-photo"
            src={photoWebp.src}
            alt=""
            aria-hidden="true"
            width={photoWebp.width}
            height={photoWebp.height}
            decoding="async"
          />
        </picture>
      </header>
      <div className="cv-body">
        <div className="cv-col main">{body('main')}</div>
        <div className="cv-col side">{body('side')}</div>
      </div>
      <footer className="cv-foot">
        <span>
          {id.prenom} {id.nom} — {t(id.titre)}
        </span>
        <span>
          zeldar.dev · {CV.maj}
        </span>
      </footer>
    </div>
  );
}

/* Icônes réellement affichées : seules celles-là sont embarquées dans la page
   (le sprite d'origine en contient 47, la page en utilise une vingtaine). */
export function iconesUtilisees(): Set<string> {
  const s = new Set<string>(['flag']);
  SECTIONS.filter((x) => sectionVisible(x.id)).forEach((x) => s.add(x.ic));
  CV.contact.concat(CV.liens).filter(visible).forEach((c) => s.add(c.ic));
  CV.competences
    .filter(visible)
    .forEach((c) => c.tuiles && c.items.forEach((it) => Array.isArray(it) && s.add(it[1])));
  return s;
}
