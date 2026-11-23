/*
 * Contenu du CV. Source : https://zeldar.dev/data/cv.json (version publique,
 * anonymisée) + coordonnées complètes (nom, e-mail, téléphone, liens) ajoutées
 * à la main. Les champs { fr, en } sont des textes bilingues. Une entrée avec
 * `defaut: false` n'est pas affichée (comme sur le site d'origine).
 */
export type Lang = 'fr' | 'en';
export type L10n = string | { fr: string; en: string };
export type Bullets = { fr: string[]; en: string[] };

interface Entry { id: string; defaut?: boolean }
interface Linkable extends Entry { lien?: string; href?: string }

export interface Experience extends Linkable {
  ic: string; org: L10n; poste: L10n; lieu: L10n; periode: L10n; points: Bullets; tags: string[];
}
export interface Projet extends Linkable {
  ic: string; nom: L10n; role: L10n; desc: L10n; tags: string[];
}
export interface Formation extends Entry {
  ic: string; org: L10n; titre: L10n; periode: L10n; points: Bullets;
}
export interface Competence extends Entry {
  ic: string; cat: L10n; items: (string | [string, string])[]; tuiles?: boolean; enLigne?: boolean;
}
export interface Contact extends Entry { ic: string; k: L10n; v: L10n; href?: string }
export interface Langue extends Entry { nom: L10n; niv: L10n }
export interface Interet extends Entry { ic: string; t: L10n }

export interface CvData {
  identite: { prenom: string; nom: string; titre: L10n; note: L10n; recherche: L10n };
  contact: Contact[];
  liens: Contact[];
  profil: L10n;
  experiences: Experience[];
  projets: Projet[];
  formation: Formation[];
  competences: Competence[];
  langues: Langue[];
  interets: Interet[];
  maj: string;
  reglages: { sections: Record<string, boolean> };
}

export const CV: CvData = {
  "identite": {
    "nom": "Blanchard",
    "note": {
      "en": "",
      "fr": ""
    },
    "prenom": "Luka",
    "recherche": {
      "en": "Looking for a 12–14 week internship — March / April 2027",
      "fr": "Recherche d'un stage de 12 à 14 semaines — mars / avril 2027"
    },
    "titre": {
      "en": "Full-stack developer",
      "fr": "Développeur full-stack"
    }
  },
  "contact": [
    {
      "id": "c-mail",
      "ic": "mail",
      "k": "Email",
      "v": "luka.b@outlook.fr",
      "href": "mailto:luka.b@outlook.fr"
    },
    {
      "id": "c-tel",
      "ic": "call",
      "k": {
        "fr": "Téléphone",
        "en": "Phone"
      },
      "v": "06 11 75 47 36",
      "href": "tel:+33611754736"
    },
    {
      "id": "c-lieu",
      "ic": "location_on",
      "k": {
        "fr": "Lieu",
        "en": "Location"
      },
      "v": {
        "fr": "Vendin-le-Vieil (62) — mobile sur Lens / Lille",
        "en": "Vendin-le-Vieil (62) — can commute to Lens / Lille"
      }
    }
  ],
  "liens": [
    {
      "id": "l-portfolio",
      "ic": "person",
      "k": "Portfolio",
      "v": "zeldar.dev",
      "href": "https://zeldar.dev"
    },
    {
      "id": "l-github",
      "ic": "code",
      "k": "GitHub",
      "v": "github.com/zeldarrr",
      "href": "https://github.com/zeldarrr"
    },
    {
      "id": "l-linkedin",
      "ic": "work",
      "k": "LinkedIn",
      "v": "in/luka-blanchard",
      "href": "https://www.linkedin.com/in/luka-blanchard"
    }
  ],
  "profil": {
    "en": "From the React front end to the API, down to the Linux server hosting it.",
    "fr": "Du front React à l'API, jusqu'au serveur Linux qui l'héberge."
  },
  "experiences": [
    {
      "defaut": true,
      "href": "https://www.bedvoy.com/",
      "ic": "hotel",
      "id": "bedvoy",
      "lien": "bedvoy.com",
      "lieu": {
        "en": "Hotel booking by the day",
        "fr": "Réservation d'hôtels à la journée"
      },
      "org": {
        "en": "Bedvoy",
        "fr": "Bedvoy"
      },
      "periode": {
        "en": "2026",
        "fr": "2026"
      },
      "points": {
        "en": [
          "Direct contact with the client: gathering requirements and acting on feedback.",
          "React 19 / TypeScript front end, Express + Prisma + PostgreSQL API.",
          "JWT authentication, two-factor, Google sign-in.",
          "Capacitor mobile build, admin back-office, PDF invoicing. Docker and GitLab CI."
        ],
        "fr": [
          "Échanges directs avec le client : recueil des besoins et prise en compte des retours.",
          "Front React 19 / TypeScript et API Express + Prisma + PostgreSQL.",
          "Authentification JWT, double facteur, connexion Google.",
          "Version mobile Capacitor, back-office, facturation PDF. Docker et CI GitLab."
        ]
      },
      "poste": {
        "en": "Full-stack developer — internship",
        "fr": "Développeur full-stack — stage"
      },
      "tags": [
        "Relation client",
        "React 19",
        "TypeScript",
        "Express",
        "Prisma",
        "PostgreSQL"
      ]
    },
    {
      "defaut": true,
      "ic": "terminal",
      "id": "alliance",
      "lieu": {
        "en": "",
        "fr": ""
      },
      "org": {
        "en": "Alliance Technique",
        "fr": "Alliance Technique"
      },
      "periode": {
        "en": "2023",
        "fr": "2023"
      },
      "points": {
        "en": [
          "Google Maps API integration and client management interfaces."
        ],
        "fr": [
          "API Google Maps et interfaces de gestion des clients."
        ]
      },
      "poste": {
        "en": "Web developer — internship",
        "fr": "Développeur web — stage"
      },
      "tags": [
        "JavaScript",
        "API Google Maps"
      ]
    },
    {
      "defaut": true,
      "ic": "forest",
      "id": "espaces-verts",
      "lieu": {
        "en": "",
        "fr": ""
      },
      "org": {
        "fr": "Ville de Vendin-le-Vieil",
        "en": "Town of Vendin-le-Vieil"
      },
      "periode": {
        "en": "2022",
        "fr": "2022"
      },
      "points": {
        "en": [
          "Green-space upkeep and deliveries."
        ],
        "fr": [
          "Entretien des espaces verts et livraisons."
        ]
      },
      "poste": {
        "en": "Technical services — green spaces",
        "fr": "Agent du service technique — espaces verts"
      },
      "tags": []
    }
  ],
  "projets": [
    {
      "defaut": true,
      "desc": {
        "en": "Capture, OCR and summary on the <strong>Tensor G5 NPU</strong>, no cloud. Manual port of the native LiteRT shim.",
        "fr": "Capture, OCR et résumé sur le <strong>NPU du Tensor G5</strong>, sans cloud. Portage manuel du shim natif LiteRT."
      },
      "ic": "neurology",
      "id": "tpulens",
      "nom": {
        "en": "TPU Lens",
        "fr": "TPU Lens"
      },
      "role": {
        "en": "Personal project",
        "fr": "Projet personnel"
      },
      "tags": [
        "Kotlin",
        "Jetpack Compose",
        "ML Kit",
        "LiteRT"
      ],
      "lien": "github.com/zeldarrr/TPU_lens-public-",
      "href": "https://github.com/zeldarrr/TPU_lens-public-"
    },
    {
      "defaut": true,
      "desc": {
        "en": "Fifteen Docker containers in <strong>3.3 GB of RAM</strong>: Caddy reverse proxy, Tailscale access, dashboard written in Go.",
        "fr": "Quinze conteneurs Docker dans très peu de mémoire : reverse proxy Caddy, accès Tailscale, tableau de bord écrit en Go."
      },
      "href": "https://zeldar.dev",
      "ic": "dns",
      "id": "serveur",
      "lien": "zeldar.dev",
      "nom": {
        "en": "Self-hosted server",
        "fr": "Serveur auto-hébergé"
      },
      "role": {
        "en": "Personal project",
        "fr": "Projet personnel"
      },
      "tags": [
        "Go",
        "Docker",
        "Caddy",
        "Tailscale"
      ]
    },
    {
      "defaut": false,
      "desc": {
        "en": "Film catalogue in Laravel: entries, filters, ratings. Team project, on GitLab.",
        "fr": "Catalogue de films sous Laravel : fiches, filtres, notation. En équipe, sur\n             GitLab."
      },
      "href": "",
      "ic": "library_music",
      "id": "cinehub",
      "lien": "",
      "nom": {
        "en": "CineHub",
        "fr": "CineHub"
      },
      "role": {
        "en": "University project, team",
        "fr": "Projet de BUT, en équipe"
      },
      "tags": [
        "Laravel",
        "GitLab",
        "MySQL"
      ]
    },
    {
      "defaut": true,
      "desc": {
        "en": "Commercial management in Java: clients, stock, PDF invoices, relational database.",
        "fr": "Gestion commerciale en Java : clients, stocks, factures PDF, base relationnelle."
      },
      "href": "",
      "ic": "developer_board",
      "id": "gestion",
      "lien": "",
      "nom": {
        "en": "Management application",
        "fr": "Application de gestion"
      },
      "role": {
        "en": "University project, in pairs",
        "fr": "Projet de BUT, en binôme"
      },
      "tags": [
        "Java",
        "Swing",
        "PostgreSQL"
      ]
    },
    {
      "defaut": true,
      "desc": {
        "en": "A music blog written during the university's web development marathon: article\n             authoring, media, search and filters.",
        "fr": "Blog musical écrit en 24 h pendant le marathon de développement web de l'IUT :\n             rédaction d'articles, médias, recherche et filtres."
      },
      "ic": "library_music",
      "id": "marathon",
      "nom": {
        "en": "Web Marathon",
        "fr": "Marathon Web"
      },
      "role": {
        "en": "University hackathon — team",
        "fr": "Marathon de l'IUT — en équipe"
      },
      "tags": [
        "Laravel",
        "Blade",
        "Tailwind CSS"
      ],
      "lien": "github.com/nezzeur/marathon-web",
      "href": "https://github.com/nezzeur/marathon-web"
    },
    {
      "defaut": false,
      "desc": {
        "en": "A Python REST API generating cocktail quizzes from an external API: HTTP calls, JSON\n             handling and its own exposed routes.",
        "fr": "API REST en Python qui génère des quiz sur les cocktails à partir d'une API externe :\n             appels HTTP, manipulation de JSON et exposition de ses propres routes."
      },
      "href": "",
      "ic": "code",
      "id": "cocktail",
      "lien": "",
      "nom": {
        "en": "Cocktail API",
        "fr": "API Cocktail"
      },
      "role": {
        "en": "University project",
        "fr": "Projet de BUT"
      },
      "tags": [
        "Python",
        "API REST",
        "JSON"
      ]
    }
  ],
  "formation": [
    {
      "defaut": true,
      "ic": "school",
      "id": "but",
      "org": {
        "en": "IUT de Lens — Université d'Artois",
        "fr": "IUT de Lens — Université d'Artois"
      },
      "periode": {
        "en": "2024 — 2027",
        "fr": "2024 — 2027"
      },
      "points": {
        "en": [],
        "fr": []
      },
      "titre": {
        "en": "BUT Informatique (BSc Computer Science) — 3rd year",
        "fr": "BUT Informatique — 3e année"
      }
    },
    {
      "defaut": true,
      "ic": "menu_book",
      "id": "bac",
      "org": {
        "en": "Lycée Voltaire, Wingles",
        "fr": "Lycée Voltaire, Wingles"
      },
      "periode": {
        "en": "2024",
        "fr": "2024"
      },
      "points": {
        "en": [],
        "fr": []
      },
      "titre": {
        "en": "French Baccalauréat — Computer Science & Maths majors",
        "fr": "Baccalauréat général — spécialités NSI et Mathématiques"
      }
    }
  ],
  "competences": [
    {
      "cat": {
        "en": "Languages",
        "fr": "Langages"
      },
      "defaut": true,
      "ic": "code",
      "id": "langages",
      "items": [
        [
          "Kotlin",
          "lg-kotlin"
        ],
        [
          "Java",
          "lg-java"
        ],
        [
          "Python",
          "lg-python"
        ],
        [
          "TypeScript",
          "lg-typescript"
        ],
        [
          "JavaScript",
          "lg-javascript"
        ],
        [
          "PHP",
          "lg-php"
        ],
        [
          "HTML",
          "lg-html"
        ],
        [
          "CSS",
          "lg-css"
        ],
        [
          "Bash",
          "lg-bash"
        ]
      ],
      "tuiles": true
    },
    {
      "cat": {
        "en": "Front end",
        "fr": "Front-end"
      },
      "defaut": true,
      "ic": "apps",
      "id": "front",
      "items": [
        "React 19",
        "Jetpack Compose",
        "Tailwind CSS",
        "Vite",
        "Blade"
      ]
    },
    {
      "cat": {
        "en": "Back end",
        "fr": "Back-end"
      },
      "defaut": true,
      "ic": "dns",
      "id": "back",
      "items": [
        "Node.js / Express",
        "Laravel",
        "Flask",
        "Prisma",
        "API REST"
      ]
    },
    {
      "cat": {
        "en": "Data",
        "fr": "Données"
      },
      "defaut": true,
      "ic": "postgresql",
      "id": "donnees",
      "items": [
        "SQL",
        "PostgreSQL",
        "MySQL",
        "SQLite",
        "Redis"
      ]
    },
    {
      "cat": {
        "en": "Tools & infrastructure",
        "fr": "Outils & infrastructure"
      },
      "defaut": true,
      "ic": "docker",
      "id": "outils",
      "items": [
        "Git",
        "GitLab CI",
        "Docker",
        "Linux",
        "Caddy"
      ]
    },
    {
      "cat": {
        "en": "Currently learning",
        "fr": "En apprentissage"
      },
      "defaut": true,
      "enLigne": true,
      "ic": "school",
      "id": "apprentissage",
      "items": [
        "Go"
      ]
    },
    {
      "cat": {
        "en": "Familiar with",
        "fr": "Notions"
      },
      "defaut": false,
      "ic": "search",
      "id": "notions",
      "items": [
        "Angular",
        "Capacitor",
        "ML Kit",
        "S3"
      ]
    }
  ],
  "langues": [
    {
      "id": "fr",
      "niv": {
        "en": "native",
        "fr": "langue maternelle"
      },
      "nom": {
        "en": "French",
        "fr": "Français"
      }
    },
    {
      "id": "en",
      "niv": {
        "en": "intermediate, technical documentation daily",
        "fr": "intermédiaire, documentation technique au quotidien"
      },
      "nom": {
        "en": "English",
        "fr": "Anglais"
      }
    }
  ],
  "interets": [
    {
      "ic": "memory",
      "id": "hw",
      "t": {
        "en": "PC building and maintenance",
        "fr": "Montage et maintenance PC"
      }
    },
    {
      "ic": "sports_basketball",
      "id": "basket",
      "t": {
        "en": "Club basketball",
        "fr": "Basket en club"
      }
    },
    {
      "ic": "sports_esports",
      "id": "jeux",
      "t": {
        "en": "Video games — strategy and RPG",
        "fr": "Jeux vidéo — stratégie et RPG"
      }
    }
  ],
  "maj": "2026-10-16",
  "reglages": {
    "sections": {
      "exp": true,
      "form": true,
      "interets": true,
      "lang": true,
      "profil": false,
      "proj": true,
      "skills": true
    }
  }
};
