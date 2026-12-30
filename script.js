/* ==========================================================================
   Martial Huot — Portfolio Script
   To update links, projects, or copy later, edit SITE_CONFIG and I18N below.
   ========================================================================== */

const SITE_CONFIG = {
  github: "https://github.com/martialhuot-1",
  linkedin: "https://www.linkedin.com/in/martial-huot",
  itchio: "https://couch-potator.itch.io/",
  rhythmShapesItch: "https://ushermay.itch.io/rhythm-shapes",
  huskMakerItch: "https://couch-potator.itch.io/husk-maker",
  // Paste your Formspree endpoint here, e.g. "https://formspree.io/f/abcd1234"
  formspreeEndpoint: "https://formspree.io/f/xvkrlkvj"
};

const I18N = {
  en: {
    _title: "Martial Huot — Unity & C# Developer | Software Engineer",
    skip: "Skip to content",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.contact": "Contact",

    "hero.status": "Open to Unity, C# & .NET roles",
    "hero.subtitle": "Unity & C# Developer · Software Engineer",
    "hero.lead":
      "Digital engineering graduate from <strong>Télécom SudParis</strong> with industry experience building live multiplayer UI systems at <strong>Bigpoint</strong> and internal mobile SDKs at <strong>Green Panda Games (Ubisoft)</strong>. Fluent in French, English, and German.",
    "hero.ctaProjects": "View selected work",
    "hero.ctaContact": "Get in touch",

    "snapshot.label": "PROFILE SNAPSHOT",
    "snapshot.locationLabel": "Based in",
    "snapshot.locationValue": "Paris, France",
    "snapshot.focusLabel": "Core focus",
    "snapshot.focusValue": "Unity / C#, .NET, C++, UI & tools",
    "snapshot.educationLabel": "Education",
    "snapshot.educationValue": "Télécom SudParis — Eng. Degree (VR/AR)",
    "snapshot.languagesLabel": "Languages",
    "snapshot.languagesValue": "FR (native) · EN (C2) · DE (fluent) · JP (A1)",
    "snapshot.note": "EU work authorization · France / Europe",

    "exp.eyebrow": "01 / TRACK RECORD",
    "exp.title": "Experience",
    "exp.desc":
      "Production game development, mobile SDK engineering, backend modernization, and applied machine learning across France and Germany.",
    "exp.bigpoint.loc": "Hamburg, Germany",
    "exp.bigpoint.role": "Unity Developer",
    "exp.bigpoint.bullets": [
      "Developed and maintained front-end and UI systems in Unity (C#) for the live multiplayer game <em>Farmerama</em>.",
      "Collaborated daily with artists, game designers, and backend engineers in an international production team.",
      "Handled feature planning, performance optimization, and bug resolution across live updates.",
      "Built reusable, maintainable components supported by code reviews and technical documentation (Git, Jira)."
    ],
    "exp.gpg.loc": "Paris, France",
    "exp.gpg.role": "C++ / Unity Developer",
    "exp.gpg.bullets": [
      "Updated and maintained an internal Unity SDK covering monetization, telemetry, and analytics for mobile titles.",
      "Engineered internal tools and supporting systems shipped in late-2023 game releases."
    ],
    "exp.erp.loc": "Hamburg, Germany",
    "exp.erp.role": "Backend Developer (Internship)",
    "exp.erp.bullets": [
      "Migrated and updated order-entry software in Python within an enterprise ERP environment.",
      "Contributed to integration and ongoing maintenance alongside the engineering team."
    ],
    "exp.visio.loc": "Noisy-le-Grand, France",
    "exp.visio.role": "Data Analyst (Internship)",
    "exp.visio.bullets": [
      "Automated vegetation zone classification on satellite imagery using machine learning to monitor a nature reserve in Africa."
    ],

    "proj.eyebrow": "02 / SELECTED WORK",
    "proj.title": "Projects & Case Studies",
    "proj.desc":
      "Playable Unity and Godot game projects alongside archived university prototypes — click any card for an engineering breakdown.",
    "proj.playableBadge": "Playable demo",
    "proj.devBadge": "In development · Playtest",
    "proj.archivedBadge": "Archived · School project",
    "proj.playItch": "Play on itch.io",
    "proj.viewItch": "View on itch.io",
    "proj.details": "Details",

    "proj.rhythm.kind": "Featured Game",
    "proj.rhythm.summary":
      "Rhythm game featuring a custom music analysis algorithm and procedural level generation synchronized to audio tracks.",
    "proj.husk.kind": "Sci-Fi Horror Incremental",
    "proj.husk.summary":
      "My largest solo project to date — a modular Godot 4 incremental game featuring a persistent save &amp; settings system, signal-driven architecture, data-driven resources, and Web/Windows optimization.",
    "proj.doodle.kind": "Arcade Platformer",
    "proj.doodle.summary":
      "Reimagining of a classic arcade platformer built with a custom physics engine and original gameplay mechanics.",
    "proj.gravitime.stack": "Game Design · Dev",
    "proj.gravitime.kind": "Puzzle Platformer",
    "proj.gravitime.summary":
      "Puzzle platformer centered on time and gravity manipulation mechanics, combining spatial reasoning with tight platforming.",

    "gh.eyebrow": "OPEN SOURCE & NEXT UP",
    "gh.text":
      "I'm currently organizing my GitHub profile to publish clean code samples — including a standalone <strong>C# / .NET</strong> showcase project alongside documentation for past game prototypes.",
    "gh.cta": "Follow on GitHub",

    "skills.eyebrow": "03 / TOOLKIT & BACKGROUND",
    "skills.title": "Skills & Education",
    "skills.techTitle": "Technical Stack",
    "skills.languages": "Languages",
    "skills.frameworks": "Engines & Frameworks",
    "skills.tools": "Tools & Workflow",
    "skills.os": "Environments",

    "edu.title": "Education",
    "edu.tsp.degree": "Generalist Digital Engineering Degree (Diplôme d'ingénieur)",
    "edu.tsp.detail":
      "Évry-Courcouronnes · Specialization in Video Games & Digital Interactions (VR / AR interfaces).",
    "edu.tsp.coursework":
      "Other coursework included a software energy efficiency study (Python) and a team-managed music app prototype for a guitarist client.",
    "edu.cpge.degree": "Preparatory Classes (CPGE) — Mathematics & Physics (MP)",
    "edu.cpge.detail":
      "Paris · Intensive foundation in mathematics, algorithms, and engineering sciences.",

    "beyond.title": "Community & Interests",
    "beyond.text":
      "Elected RPG section lead at Télécom SudParis (Club Jeux), member of the Game Dev and Choir clubs. Passionate about video games, tabletop RPGs (game mastering in French and English), and LARP.",

    "contact.eyebrow": "04 / GET IN TOUCH",
    "contact.title": "Let's build something reliable.",
    "contact.desc":
      "Looking for a <strong>Unity / C#</strong> or <strong>.NET Software Engineer</strong> who adapts fast across international teams? Send a message directly here — or reach out on LinkedIn.",
    "contact.linkedinBtn": "Message on LinkedIn",
    "form.nameLabel": "Name",
    "form.namePlaceholder": "Your name",
    "form.emailLabel": "Work email",
    "form.emailPlaceholder": "you@company.com",
    "form.companyLabel": "Company / Role",
    "form.optional": "(optional)",
    "form.companyPlaceholder": "e.g. Studio / Unity Developer",
    "form.messageLabel": "Message",
    "form.messagePlaceholder": "Tell me briefly about the team, role, or project...",
    "form.submitBtn": "Send message",
    "form.sending": "Sending...",
    "form.privacy": "Delivered via Formspree · email kept private",
    "form.success": "Thanks — your message has been sent. I'll reply as soon as I can.",
    "form.validation": "Please fill in your name, a valid email address, and a message.",
    "form.error": "Something went wrong sending your message. Please try again or reach out on LinkedIn.",
    "form.notConfigured": "Form not connected yet — paste your Formspree URL in script.js (SITE_CONFIG.formspreeEndpoint). In the meantime, feel free to message me on LinkedIn.",

    "footer.location": "Paris, France",
    "footer.top": "Back to top ↑",

    "modal.highlights": "Key focus",
    "modal.stack": "Stack & context",
    "modal.noRepoNote": "Source files from this university project are no longer accessible — happy to walk through the design and architecture in an interview.",
    "modal.githubProfile": "View GitHub profile"
  },

  fr: {
    _title: "Martial Huot — Développeur Unity & C# | Ingénieur logiciel",
    skip: "Aller au contenu",
    "nav.experience": "Expérience",
    "nav.projects": "Projets",
    "nav.skills": "Compétences",
    "nav.contact": "Contact",

    "hero.status": "À l'écoute d'opportunités Unity, C# & .NET",
    "hero.subtitle": "Développeur Unity & C# · Ingénieur logiciel",
    "hero.lead":
      "Ingénieur diplômé de <strong>Télécom SudParis</strong>, avec une expérience industrielle en systèmes UI multijoueurs live chez <strong>Bigpoint</strong> et en SDK mobile interne chez <strong>Green Panda Games (Ubisoft)</strong>. Français, anglais et allemand.",
    "hero.ctaProjects": "Voir les projets",
    "hero.ctaContact": "Me contacter",

    "snapshot.label": "EN BREF",
    "snapshot.locationLabel": "Localisation",
    "snapshot.locationValue": "Paris, France",
    "snapshot.focusLabel": "Domaine clé",
    "snapshot.focusValue": "Unity / C#, .NET, C++, UI & outils",
    "snapshot.educationLabel": "Formation",
    "snapshot.educationValue": "Télécom SudParis — Ingénieur (VR/AR)",
    "snapshot.languagesLabel": "Langues",
    "snapshot.languagesValue": "FR (natif) · EN (C2) · DE (courant) · JP (A1)",
    "snapshot.note": "Autorisation UE · France / Europe",

    "exp.eyebrow": "01 / PARCOURS",
    "exp.title": "Expérience",
    "exp.desc":
      "Développement de jeux en production, SDK mobile, migration backend et machine learning appliqué en France et en Allemagne.",
    "exp.bigpoint.loc": "Hambourg, Allemagne",
    "exp.bigpoint.role": "Unity Developer",
    "exp.bigpoint.bullets": [
      "Développement et maintenance des systèmes front-end et UI sous Unity (C#) pour le jeu multijoueur live <em>Farmerama</em>.",
      "Collaboration quotidienne avec les équipes artistes, game designers et développeurs back-end au sein d'une équipe internationale.",
      "Planification des fonctionnalités, optimisation des performances et résolution de bugs sur un produit en exploitation.",
      "Conception de composants réutilisables et maintenables, revues de code et documentation technique (Git, Jira)."
    ],
    "exp.gpg.loc": "Paris, France",
    "exp.gpg.role": "C++ / Unity Developer",
    "exp.gpg.bullets": [
      "Mise à jour et maintenance d'un SDK Unity interne (monétisation, télémétrie, analytics) pour jeux mobiles.",
      "Conception d'outils et de systèmes internes déployés sur les jeux lancés fin 2023."
    ],
    "exp.erp.loc": "Hambourg, Allemagne",
    "exp.erp.role": "Backend Developer (Stage)",
    "exp.erp.bullets": [
      "Migration et mise à jour en Python d'un logiciel de passation de commandes au sein d'un environnement ERP.",
      "Participation à l'intégration et à la maintenance en lien avec l'équipe d'ingénierie."
    ],
    "exp.visio.loc": "Noisy-le-Grand, France",
    "exp.visio.role": "Data Analyst (Stage)",
    "exp.visio.bullets": [
      "Classification automatique par machine learning de zones de végétation sur images satellitaires pour le suivi d'une réserve naturelle en Afrique."
    ],

    "proj.eyebrow": "02 / PROJETS SÉLECTIONNÉS",
    "proj.title": "Projets & études de cas",
    "proj.desc":
      "Projets de jeux Unity et Godot jouables accompagnés de prototypes universitaires archivés — cliquez sur une carte pour afficher le détail.",
    "proj.playableBadge": "Démo jouable",
    "proj.devBadge": "En développement · Playtest",
    "proj.archivedBadge": "Archivé · Projet scolaire",
    "proj.playItch": "Jouer sur itch.io",
    "proj.viewItch": "Voir sur itch.io",
    "proj.details": "Détails",

    "proj.rhythm.kind": "Projet phare",
    "proj.rhythm.summary":
      "Jeu de rythme intégrant un algorithme d'analyse musicale et une génération procédurale de niveaux synchronisés à la musique.",
    "proj.husk.kind": "Incrémental Horreur Sci-Fi",
    "proj.husk.summary":
      "Mon projet solo le plus ambitieux à ce jour : jeu incrémental modulaire sous Godot 4 avec système de sauvegarde/options persistant, architecture pilotée par signaux et ressources, et optimisation Web/Windows.",
    "proj.doodle.kind": "Plateforme arcade",
    "proj.doodle.summary":
      "Relecture d'un jeu de plateforme arcade avec moteur physique personnalisé et mécaniques de gameplay originales.",
    "proj.gravitime.stack": "Game Design · Dev",
    "proj.gravitime.kind": "Plateforme / Réflexion",
    "proj.gravitime.summary":
      "Jeu de plateforme et de réflexion centré sur la manipulation du temps et de la gravité.",

    "gh.eyebrow": "OPEN SOURCE & SUITE",
    "gh.text":
      "Je structure actuellement mon profil GitHub pour publier des exemples de code propres — notamment un projet vitrine en <strong>C# / .NET</strong> ainsi que la documentation de mes prototypes de jeux.",
    "gh.cta": "Voir mon GitHub",

    "skills.eyebrow": "03 / STACK & FORMATION",
    "skills.title": "Compétences & formation",
    "skills.techTitle": "Stack technique",
    "skills.languages": "Langages",
    "skills.frameworks": "Moteurs & frameworks",
    "skills.tools": "Outils & pratiques",
    "skills.os": "Environnements",

    "edu.title": "Formation",
    "edu.tsp.degree": "Diplôme d'ingénieur généraliste du numérique",
    "edu.tsp.detail":
      "Évry-Courcouronnes · Spécialisation Jeux vidéo et Interactions Numériques (interfaces VR / AR).",
    "edu.tsp.coursework":
      "Autres projets académiques : étude d'efficacité énergétique logicielle (Python) et prototype d'application musicale tout-en-un pour un client guitariste.",
    "edu.cpge.degree": "Classes préparatoires aux grandes écoles (CPGE) — option MP",
    "edu.cpge.detail":
      "Paris · Socle intensif en mathématiques, algorithmique et sciences de l'ingénieur.",

    "beyond.title": "Vie associative & centres d'intérêt",
    "beyond.text":
      "Élu responsable de la section Jeux de rôle (Club Jeux, Télécom SudParis) ; membre des clubs Game Dev et Chorale. Passionné de jeux vidéo, de jeux de rôle sur table (animation en français et en anglais) et de GN (LARP).",

    "contact.eyebrow": "04 / CONTACT",
    "contact.title": "Construisons des solutions fiables.",
    "contact.desc":
      "Vous recherchez un développeur <strong>Unity / C#</strong> ou <strong>C# / .NET</strong> à l'aise en équipe internationale ? Envoyez un message ici — ou contactez-moi sur LinkedIn.",
    "contact.linkedinBtn": "Me contacter sur LinkedIn",
    "form.nameLabel": "Nom",
    "form.namePlaceholder": "Votre nom",
    "form.emailLabel": "E-mail professionnel",
    "form.emailPlaceholder": "vous@entreprise.com",
    "form.companyLabel": "Entreprise / Poste",
    "form.optional": "(optionnel)",
    "form.companyPlaceholder": "ex. Studio / Développeur Unity",
    "form.messageLabel": "Message",
    "form.messagePlaceholder": "Présentez brièvement l'équipe, le poste ou le projet...",
    "form.submitBtn": "Envoyer le message",
    "form.sending": "Envoi en cours...",
    "form.privacy": "Transmis via Formspree · e-mail non exposé",
    "form.success": "Merci — votre message a bien été envoyé. Je vous répondrai dès que possible.",
    "form.validation": "Veuillez renseigner votre nom, une adresse e-mail valide et un message.",
    "form.error": "L'envoi a échoué. Veuillez réessayer ou me contacter sur LinkedIn.",
    "form.notConfigured": "Formulaire pas encore connecté — collez votre URL Formspree dans script.js (SITE_CONFIG.formspreeEndpoint). En attendant, contactez-moi sur LinkedIn.",

    "footer.location": "Paris, France",
    "footer.top": "Haut de page ↑",

    "modal.highlights": "Points clés",
    "modal.stack": "Stack & contexte",
    "modal.noRepoNote": "Les fichiers sources de ce projet universitaire ne sont plus accessibles — je serai ravi d'en présenter la conception et l'architecture en entretien.",
    "modal.githubProfile": "Voir le profil GitHub"
  }
};

const PROJECTS = {
  "rhythm-shapes": {
    tags: ["Unity", "C#", "Audio Analysis", "Procedural Generation"],
    links: [
      { labelKey: "proj.playItch", url: SITE_CONFIG.rhythmShapesItch, primary: true }
    ],
    en: {
      meta: "UNITY / C#  ·  PLAYABLE ON ITCH.IO",
      title: "Rhythm Shapes",
      summary:
        "A rhythm game built in Unity and C# designed around automatic music analysis and procedural level creation so tracks drive the gameplay dynamically.",
      highlights: [
        "Implemented a music analysis algorithm to extract rhythmic cues directly from audio files.",
        "Built procedural level generation translating detected beats into playable shape patterns.",
        "Published a playable build on itch.io."
      ]
    },
    fr: {
      meta: "UNITY / C#  ·  JOUABLE SUR ITCH.IO",
      title: "Rhythm Shapes",
      summary:
        "Jeu de rythme développé sous Unity (C#) reposant sur l'analyse automatique de la musique et la génération procédurale de niveaux synchronisés au morceau.",
      highlights: [
        "Conception d'un algorithme d'analyse musicale pour détecter les temps et repères rythmiques.",
        "Génération procédurale de niveaux traduisant la musique en séquences jouables.",
        "Publication d'une version jouable directement sur itch.io."
      ]
    }
  },
  "husk-maker": {
    tags: ["Godot 4", "GDScript", "Save System", "Modular Architecture", "GL Compatibility", "HTML5 & Windows"],
    links: [
      { labelKey: "proj.viewItch", url: SITE_CONFIG.huskMakerItch, primary: true }
    ],
    en: {
      meta: "GODOT 4  ·  HTML5 & WINDOWS  ·  IN DEVELOPMENT",
      title: "HUSK_MAKER",
      summary:
        "My largest-scale solo project compared to earlier games — a multi-scene Godot 4 incremental built to practice persistent save systems, clean modular code, and lean cross-platform optimization.",
      highlights: [
        "Persistent save & settings system: implemented ConfigFile-based persistence via dedicated GlobalState and Settings autoloads, tracking multi-run progression, meta-upgrades, unlocked endings, and display/accessibility options with safe reset handling.",
        "Modular, decoupled architecture: split logic into focused single-responsibility systems (simulation core, upgrade manager, metabolic controller, terminal logger, UI manager) connected via Godot signals so gameplay math, visuals, and persistence stay independent.",
        "Data-driven & optimized: authored upgrades as reusable .tres custom resources using runtime-only state tracking (zero resource mutation), and moved rendering to GL Compatibility for leaner performance across both desktop and HTML5 builds.",
        "Larger production scope: spans a full multi-scene flow (title, live simulation, meta-progression archive, endings, pause, options, transitions), shipped as both Web and Windows playtest builds on itch.io."
      ]
    },
    fr: {
      meta: "GODOT 4  ·  HTML5 & WINDOWS  ·  EN DÉVELOPPEMENT",
      title: "HUSK_MAKER",
      summary:
        "Mon projet solo le plus conséquent par rapport à mes précédents jeux — un jeu incrémental multi-scènes sous Godot 4 axé sur la persistance des données, la modularité du code et l'optimisation multiplateforme.",
      highlights: [
        "Système de sauvegarde & options persistant : persistance via ConfigFile et autoloads dédiés (GlobalState, Settings) suivant la progression multi-parties, les méta-améliorations, les fins débloquées et les préférences d'accessibilité, avec réinitialisation sécurisée.",
        "Architecture modulaire découplée : séparation claire en systèmes spécialisés (cœur de simulation, gestionnaire d'améliorations, contrôleur métabolique, logger terminal, UI) reliés par signaux Godot.",
        "Approche pilotée par données & optimisation : améliorations définies en ressources .tres réutilisables avec état d'exécution isolé (sans mutation des assets), et migration vers GL Compatibility pour de meilleures performances Web (HTML5) et Windows.",
        "Envergure accrue : boucle multi-scènes complète (titre, simulation temps réel, archive de méta-progression, fins, pause, options, transitions), déployée en playtest Web et Windows sur itch.io."
      ]
    }
  },
  "doodle-fall": {
    tags: ["C++ / Unity", "Custom Physics", "Arcade Platformer"],
    links: [],
    en: {
      meta: "ARCADE PLATFORMER  ·  ARCHIVED SCHOOL PROJECT",
      title: "Doodle Fall",
      summary:
        "A fresh take on classic vertical arcade platformers, built around a custom physics engine and original gameplay twists.",
      highlights: [
        "Designed and integrated a custom physics engine tailored to arcade jump-and-fall responsiveness.",
        "Experimented with original mechanics extending the classic platformer loop.",
        "Focused on readable game feel and clean separation of simulation logic."
      ]
    },
    fr: {
      meta: "PLATEFORME ARCADE  ·  PROJET SCOLAIRE ARCHIVÉ",
      title: "Doodle Fall",
      summary:
        "Relecture d'un jeu de plateforme arcade classique intégrant un moteur physique personnalisé et des mécaniques originales.",
      highlights: [
        "Développement et intégration d'un moteur physique sur mesure adapté à la réactivité arcade.",
        "Ajout de mécaniques originales renouvelant la boucle de gameplay classique.",
        "Attention portée au game feel et à la clarté de la logique de simulation."
      ]
    }
  },
  gravitime: {
    tags: ["Puzzle Platformer", "Gameplay Programming", "Level Design"],
    links: [],
    en: {
      meta: "PUZZLE PLATFORMER  ·  ARCHIVED SCHOOL PROJECT",
      title: "Gravitime",
      summary:
        "A puzzle platformer exploring the interaction between time manipulation and gravity shifts across compact, logic-driven stages.",
      highlights: [
        "Combined gravity alteration with time-based mechanics to create multi-step spatial puzzles.",
        "Prototyped movement and interaction rules supporting responsive platforming.",
        "Balanced puzzle readability with progressive mechanical complexity."
      ]
    },
    fr: {
      meta: "PLATEFORME / RÉFLEXION  ·  PROJET SCOLAIRE ARCHIVÉ",
      title: "Gravitime",
      summary:
        "Jeu de plateforme et de réflexion explorant l'interaction entre manipulation du temps et changement de gravité.",
      highlights: [
        "Combinaison de mécaniques de gravité et de temps pour concevoir des énigmes spatiales.",
        "Prototypage de règles de déplacement réactives et cohérentes.",
        "Équilibre entre lisibilité des niveaux et progression de la difficulté."
      ]
    }
  }
};

// State
let currentLang = "en";
let lastFocusedElement = null;

function detectInitialLang() {
  try {
    const saved = localStorage.getItem("mh-lang");
    if (saved === "fr" || saved === "en") return saved;
  } catch {
    // ignore storage errors
  }
  return (navigator.language || "").toLowerCase().startsWith("fr") ? "fr" : "en";
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.title = dict._title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  document.querySelectorAll("[data-i18n-list]").forEach((ul) => {
    const key = ul.getAttribute("data-i18n-list");
    const items = dict[key];
    if (Array.isArray(items)) {
      ul.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  try {
    localStorage.setItem("mh-lang", lang);
  } catch {
    // ignore
  }
}

// Language switcher
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const lang = btn.getAttribute("data-lang");
    if (lang && lang !== currentLang) {
      applyLanguage(lang);
    }
  });
});

// Mobile menu
const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Case-study modal
const modalBackdrop = document.getElementById("project-modal");
const modalDialog = modalBackdrop?.querySelector(".modal");
const modalClose = document.getElementById("modal-close");

function openProjectModal(projectId) {
  const project = PROJECTS[projectId];
  if (!project || !modalBackdrop || !modalDialog) return;

  lastFocusedElement = document.activeElement;
  const copy = project[currentLang];
  const dict = I18N[currentLang];

  document.getElementById("modal-meta").textContent = copy.meta;
  document.getElementById("modal-title").textContent = copy.title;
  document.getElementById("modal-summary").textContent = copy.summary;
  document.getElementById("modal-highlights").innerHTML = copy.highlights
    .map((h) => `<li>${h}</li>`)
    .join("");
  document.getElementById("modal-tags").innerHTML = project.tags
    .map((t) => `<span class="chip">${t}</span>`)
    .join("");

  const linksContainer = document.getElementById("modal-links");
  if (project.links.length > 0) {
    linksContainer.innerHTML = project.links
      .map(
        (l) =>
          `<a class="btn ${l.primary ? "btn-primary" : "btn-secondary"}" href="${l.url}" target="_blank" rel="noopener noreferrer">${dict[l.labelKey] || l.label}</a>`
      )
      .join("");
  } else {
    linksContainer.innerHTML = `<p style="margin:0;width:100%;font-size:0.86rem;color:var(--text-muted);">${dict["modal.noRepoNote"]}</p><a class="btn btn-secondary" href="${SITE_CONFIG.github}" target="_blank" rel="noopener noreferrer">${dict["modal.githubProfile"]}</a>`;
  }

  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  modalDialog.focus();
}

function closeProjectModal() {
  if (!modalBackdrop || modalBackdrop.hidden) return;
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

document.querySelectorAll(".open-modal-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    openProjectModal(btn.getAttribute("data-project"));
  });
});

modalClose?.addEventListener("click", closeProjectModal);
modalBackdrop?.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeProjectModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeProjectModal();
});

// Scroll reveal
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
}

// Subtle interactive hero constellation canvas
function initHeroCanvas() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas || prefersReducedMotion) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  const mouse = { x: null, y: null };
  const maxDist = 135;

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    const count = Math.min(44, Math.max(18, Math.floor((width * height) / 22000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 1
    }));
  }

  function step() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      if (mouse.x !== null) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 160) {
          p.x -= (dx / dist) * 0.18;
          p.y -= (dy / dist) * 0.18;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(125, 211, 252, 0.5)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / maxDist) * 0.16})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(step);
  }

  canvas.parentElement?.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  canvas.parentElement?.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener("resize", resize);
  resize();
  step();
}

// Formspree contact form
function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("contact-submit");
  const submitLabel = submitBtn?.querySelector("span");
  if (!form || !statusEl || !submitBtn || !submitLabel) return;

  const endpoint = (SITE_CONFIG.formspreeEndpoint || "").trim();
  if (endpoint) {
    form.setAttribute("action", endpoint);
  }

  function setStatus(type, key) {
    statusEl.className = `form-status is-${type}`;
    statusEl.textContent = I18N[currentLang][key] || "";
    statusEl.hidden = false;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const dict = I18N[currentLang];

    if (!endpoint) {
      setStatus("info", "form.notConfigured");
      return;
    }

    if (!form.checkValidity()) {
      setStatus("error", "form.validation");
      form.reportValidity();
      return;
    }

    submitBtn.disabled = true;
    submitLabel.textContent = dict["form.sending"];
    statusEl.hidden = true;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        form.reset();
        setStatus("success", "form.success");
      } else {
        setStatus("error", "form.error");
      }
    } catch {
      setStatus("error", "form.error");
    } finally {
      submitBtn.disabled = false;
      submitLabel.textContent = I18N[currentLang]["form.submitBtn"];
    }
  });
}

// Initialize
document.getElementById("year").textContent = String(new Date().getFullYear());
applyLanguage(detectInitialLang());
initContactForm();
initHeroCanvas();
