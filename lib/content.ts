export const locales = ["en", "de", "es"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (value: string): value is Locale => locales.includes(value as Locale);
export const email = "adrian.batistaberinger@gmail.com";
export const linkedin = "https://www.linkedin.com/in/adri%C3%A1n-batista-beringer-b511b0325";
export const github = "https://github.com/adrianbb05";

type Project = {
  slug: string;
  type: string;
  url?: string;
  source?: string;
};

export type StackTechItem = {
  name: string;
  role: string;
  detail: string;
};

export type StackSlide = {
  id: string;
  title: string;
  scope: string;
  summary: string;
  items: readonly StackTechItem[];
};

export const projects: Project[] = [
  {
    slug: "erasmuscompass",
    type: "Independent product",
    url: "https://www.erasmuscompass.com/en/about",
    source: "https://www.erasmuscompass.com/en/about",
  },
  {
    slug: "applai",
    type: "Team project",
  },
];

export const copy = {
  en: {
    nav: ["Overview", "About", "Experience", "Projects", "Tech Stack", "Contact"],
    navLabel: "Main navigation",
    skip: "Skip to content",
    menu: "Menu",
    language: "Language",
    headerCta: "Email",
    contact: "Get in touch",
    visit: "Visit product",
    backToTop: "Back to top",
    jobExperience: "Job experience",
    contribution: "Adrian’s contribution",
    contactTitle: "Have a project in mind?",
    contactText:
      "If you’d like to talk about software, products, or working together, send me an email.",
    email: "Email Adrian",
    linkedin: "LinkedIn",
    github: "GitHub",
    heroEyebrow: "SOFTWARE DEVELOPER · BUSINESS INFORMATION SYSTEMS STUDENT",
    heroLine1: "Think beyond code.",
    heroLine2: "Build what matters.",
    heroText:
      "I’m Adrian Batista Beringer. I develop product software at encoway, study Business Information Systems in Bremen, and founded ErasmusCompass.",
    independent: "Independent product",
    team: "Team project",
    aboutTitle: "About Adrian.",
    aboutBody:
      "I’m a software developer studying Business Information Systems in Bremen. I’m also interested in building products of my own.",
    aboutSecondary:
      "After completing vocational training in application development, I now combine my studies with professional software development and independent product work.",
    aboutAgeUnit: "years old",
    aboutLanguage: "Languages",
    aboutLanguages: [
      { code: "ES", name: "Spanish", level: "Native or bilingual" },
      { code: "DE", name: "German", level: "Native or bilingual" },
      { code: "CA", name: "Catalan", level: "Professional working" },
      { code: "EN", name: "English", level: "Professional working" },
    ],
    experienceTitle: "Experience.",
    present: "Present",
    encowaySummary:
      "I work in CPQ (Configure, Price, Quote), developing core product features and adapting them for clients in project work.",
    exp1: "Working student · Business Information Systems",
    exp2: "Apprentice · Application Development",
    exp3: "IT Intern",
    earlierRoles: "Earlier hospitality experience",
    exp4: "Service Staff",
    exp5: "Service Staff · Part-time",
    eduTitle: "Education",
    university: "University of Bremen",
    edu1: "B.Sc. Business Informatics",
    edu1Note: "In progress · expected completion 2029",
    edu2: "IT specialist · Application Development",
    edu2Note: "Vocational education · completed 2026",
    projectsTitle: "Projects.",
    stackTitle: "Technologies.",
    stackSubtitle:
      "Each technology is shown with the project or professional experience it belongs to.",
    stackSlides: [
      {
        id: "experience",
        title: "Job experience",
        scope: "Professional practice",
        summary:
          "Backend, frontend, database, and infrastructure technologies from my professional experience. They are not assigned to a single employer.",
        items: [
          {
            name: "Java",
            role: "Backend",
            detail: "Object-oriented application logic and maintainable enterprise codebases.",
          },
          {
            name: "Spring Boot",
            role: "Framework",
            detail: "Production Java services, dependency management, and configuration.",
          },
          {
            name: "REST",
            role: "API Design",
            detail: "HTTP service endpoints, contracts, and client-server communication.",
          },
          {
            name: "React",
            role: "Frontend",
            detail: "Component-driven user interfaces and interactive client state.",
          },
          {
            name: "SQL",
            role: "Database",
            detail: "Relational data modeling, querying, and persistence.",
          },
          {
            name: "Docker",
            role: "Containers",
            detail: "Containerized application builds and consistent runtime environments.",
          },
          {
            name: "Traefik",
            role: "Reverse Proxy",
            detail: "HTTP routing and reverse-proxy handling for containerized services.",
          },
          {
            name: "GitLab",
            role: "Version Control",
            detail: "Git repository hosting and collaboration in professional work.",
          },
        ],
      },
      {
        id: "erasmuscompass",
        title: "ErasmusCompass",
        scope: "Independent product",
        summary:
          "End-to-end web stack powering a searchable, city-by-city student guide with accounts, saved tips, discussions, and private checklists.",
        items: [
          {
            name: "Next.js",
            role: "Framework",
            detail: "App routing, server rendering, and structured multi-city pages.",
          },
          {
            name: "Supabase",
            role: "Backend & Auth",
            detail: "User accounts, saved tips, likes, discussions, and checklist data.",
          },
          { name: "Vercel", role: "Hosting", detail: "Production deployment and web delivery." },
          {
            name: "SEO",
            role: "Discoverability",
            detail:
              "Search-friendly city and guide pages so incoming students find tips organically.",
          },
          {
            name: "shadcn/ui",
            role: "UI Components",
            detail: "Accessible, composable interface primitives for search, filters, and forms.",
          },
          {
            name: "Tailwind CSS",
            role: "Styling",
            detail: "Utility-first responsive layout and visual consistency across devices.",
          },
          {
            name: "GitHub",
            role: "Version Control",
            detail: "Git repository hosting and project collaboration.",
          },
        ],
      },
      {
        id: "applai",
        title: "ApplAI",
        scope: "Team project",
        summary:
          "Full-stack AI application dashboard built in a team to generate, edit, save, filter, and organize cover letters with a local LLM.",
        items: [
          {
            name: "Next.js",
            role: "Framework",
            detail: "Dashboard application architecture and interactive cover-letter workflows.",
          },
          {
            name: "Tailwind CSS",
            role: "Styling",
            detail: "Responsive dashboard layout and consistent component spacing.",
          },
          {
            name: "shadcn/ui",
            role: "UI Components",
            detail: "Reusable forms, dialogs, and controls for onboarding and editing.",
          },
          {
            name: "Supabase",
            role: "Backend & Auth",
            detail: "Authentication and persistent storage for user profiles and letters.",
          },
          {
            name: "Drizzle ORM",
            role: "Data Layer",
            detail: "Type-safe database schema definitions and SQL queries.",
          },
          {
            name: "Llama / Ollama",
            role: "Local LLM",
            detail: "Local large-language-model inference for AI-assisted cover-letter drafts.",
          },
          {
            name: "Docker",
            role: "Containers",
            detail: "Reproducible local service setup across the team environment.",
          },
          {
            name: "GitHub",
            role: "Version Control",
            detail: "Git repository hosting and team collaboration.",
          },
        ],
      },
    ],
    erasmusTitle: "ErasmusCompass",
    erasmusShort:
      "A city-by-city guide for students to discover and share places, advice, and practical tips.",
    erasmusProblem:
      "Students arriving in a new city need useful local knowledge that is easy to find and share.",
    erasmusSolution:
      "Visitors can choose a city, search and sort tips, and read details and discussions. According to the site, account holders can save, like, discuss, and share tips, and keep a private checklist.",
    erasmusRole: "I founded and develop ErasmusCompass.",
    erasmusSource: "Source for product features: ErasmusCompass About page.",
    applaiTitle: "ApplAI",
    applaiShort: "A team-built dashboard for creating and organizing AI-assisted cover letters.",
    applaiProblem:
      "The team set out to give users a structured way to prepare, edit, and manage cover letters.",
    applaiSolution:
      "The dashboard includes onboarding, profile management, and AI-assisted cover-letter creation and editing. Users can also save, filter, and delete their letters.",
    applaiRole:
      "As part of the ApplAI team, I worked on database setup, onboarding, LLM integration, and cover-letter workflows. I also contributed dashboard components, refactoring, and service documentation.",
    applaiSource: "Project details provided by Adrian.",
    problem: "The need",
    solution: "The product",
    metadataDescription:
      "Software developer and Business Information Systems student. Projects, experience, and product thinking by Adrian Batista Beringer.",
  },
  de: {
    nav: ["Start", "Über mich", "Erfahrung", "Projekte", "Technologien", "Kontakt"],
    navLabel: "Hauptnavigation",
    skip: "Zum Inhalt springen",
    menu: "Menü",
    language: "Sprache",
    headerCta: "E-Mail",
    contact: "Kontakt",
    visit: "Produkt besuchen",
    backToTop: "Nach oben",
    jobExperience: "Berufserfahrung",
    contribution: "Adrians Beitrag",
    contactTitle: "Eine Idee, die sich lohnt?",
    contactText:
      "Für Gespräche über Software, Produkte oder Zusammenarbeit erreichst du mich per E-Mail.",
    email: "Adrian schreiben",
    linkedin: "LinkedIn",
    github: "GitHub",
    heroEyebrow: "SOFTWAREENTWICKLER · WIRTSCHAFTSINFORMATIK-STUDENT",
    heroLine1: "Über Code hinausdenken.",
    heroLine2: "Entwickeln, was zählt.",
    heroText:
      "Ich bin Adrian Batista Beringer – ich entwickle Produktsoftware bei encoway in Bremen, studiere Wirtschaftsinformatik und habe ErasmusCompass gegründet.",
    independent: "Eigenständiges Produkt",
    team: "Teamprojekt",
    aboutTitle: "Über Adrian.",
    aboutBody:
      "Ich bin Softwareentwickler und studiere Wirtschaftsinformatik in Bremen. Dabei denke ich gern auch unternehmerisch.",
    aboutSecondary:
      "Nach meiner Ausbildung zum Fachinformatiker für Anwendungsentwicklung verbinde ich heute mein Studium mit beruflicher Softwareentwicklung und der Arbeit an eigenen Produkten.",
    aboutAgeUnit: "Jahre alt",
    aboutLanguage: "Sprachen",
    aboutLanguages: [
      { code: "ES", name: "Spanisch", level: "Muttersprachlich oder zweisprachig" },
      { code: "DE", name: "Deutsch", level: "Muttersprachlich oder zweisprachig" },
      { code: "CA", name: "Katalanisch", level: "Beruflich einsetzbar" },
      { code: "EN", name: "Englisch", level: "Beruflich einsetzbar" },
    ],
    experienceTitle: "Erfahrung.",
    present: "heute",
    encowaySummary:
      "Ich entwickle Kernfunktionen für CPQ-Produkte (Configure, Price, Quote) und passe sie in Projekten an die Anforderungen von Kunden an.",
    exp1: "Werkstudent · Wirtschaftsinformatik",
    exp2: "Auszubildender · Anwendungsentwicklung",
    exp3: "Praktikant im IT-Bereich",
    earlierRoles: "Frühere Tätigkeiten im Gastgewerbe",
    exp4: "Servicekraft",
    exp5: "Servicekraft · Minijob",
    eduTitle: "Ausbildung und Studium",
    university: "Universität Bremen",
    edu1: "B.Sc. Wirtschaftsinformatik",
    edu1Note: "Im Studium · voraussichtlicher Abschluss 2029",
    edu2: "Fachinformatiker · Anwendungsentwicklung",
    edu2Note: "Berufsausbildung · abgeschlossen 2026",
    projectsTitle: "Projekte.",
    stackTitle: "Technologien.",
    stackSubtitle:
      "Die Technologien sind den jeweiligen Projekten oder der Berufserfahrung zugeordnet.",
    stackSlides: [
      {
        id: "experience",
        title: "Berufserfahrung",
        scope: "Berufliche Praxis",
        summary:
          "Backend-, Frontend-, Datenbank- und Infrastrukturtechnologien aus meiner Berufserfahrung. Sie sind keinem einzelnen Arbeitgeber zugeordnet.",
        items: [
          {
            name: "Java",
            role: "Backend",
            detail: "Objektorientierte Anwendungslogik und wartbare Codebasen.",
          },
          {
            name: "Spring Boot",
            role: "Framework",
            detail: "Java-Services, Konfiguration und strukturiertes Backend-Setup.",
          },
          {
            name: "REST",
            role: "API-Design",
            detail: "HTTP-Schnittstellen und Kommunikation zwischen Client und Server.",
          },
          {
            name: "React",
            role: "Frontend",
            detail: "Komponentenbasierte Benutzeroberflächen und interaktive Zustandsverwaltung.",
          },
          {
            name: "SQL",
            role: "Datenbank",
            detail: "Relationale Datenmodellierung, Abfragen und Datenhaltung.",
          },
          {
            name: "Docker",
            role: "Container",
            detail: "Containerisierte Builds und reproduzierbare Laufzeitumgebungen.",
          },
          {
            name: "Traefik",
            role: "Reverse Proxy",
            detail: "HTTP-Routing und Reverse-Proxy-Steuerung für containerisierte Dienste.",
          },
          {
            name: "GitLab",
            role: "Versionsverwaltung",
            detail: "Hosting von Git-Repositories und Zusammenarbeit im beruflichen Umfeld.",
          },
        ],
      },
      {
        id: "erasmuscompass",
        title: "ErasmusCompass",
        scope: "Eigenständiges Produkt",
        summary:
          "Web-Stack für einen durchsuchbaren Stadtführer mit Nutzerkonten, gespeicherten Tipps, Diskussionen und einer privaten Checkliste.",
        items: [
          {
            name: "Next.js",
            role: "Framework",
            detail: "App-Routing, Server-Rendering und strukturierte Stadtseiten.",
          },
          {
            name: "Supabase",
            role: "Backend und Auth",
            detail:
              "Nutzerkonten, gespeicherte Tipps, Likes, Diskussionen und private Checklisten.",
          },
          {
            name: "Vercel",
            role: "Hosting",
            detail: "Produktions-Deployment und Auslieferung im Web.",
          },
          {
            name: "SEO",
            role: "Auffindbarkeit",
            detail: "Suchfreundliche Stadt- und Ratgeberseiten für Studierende.",
          },
          {
            name: "shadcn/ui",
            role: "UI-Komponenten",
            detail: "Wiederverwendbare Oberflächenbausteine für Suche, Filter und Formulare.",
          },
          {
            name: "Tailwind CSS",
            role: "Styling",
            detail: "Utility-basiertes, responsives Layout über alle Bildschirmgrößen.",
          },
          {
            name: "GitHub",
            role: "Versionsverwaltung",
            detail: "Hosting von Git-Repositories und Zusammenarbeit am Projekt.",
          },
        ],
      },
      {
        id: "applai",
        title: "ApplAI",
        scope: "Teamprojekt",
        summary:
          "Im Team entwickeltes KI-Dashboard zum Erstellen, Bearbeiten, Speichern, Filtern und Organisieren von Anschreiben mit lokalem LLM.",
        items: [
          {
            name: "Next.js",
            role: "Framework",
            detail: "Dashboard-Architektur und interaktive Workflows für Anschreiben.",
          },
          {
            name: "Tailwind CSS",
            role: "Styling",
            detail: "Responsives Dashboard-Layout und konsistente UI-Abstände.",
          },
          {
            name: "shadcn/ui",
            role: "UI-Komponenten",
            detail: "Wiederverwendbare Formulare, Dialoge und Steuerelemente.",
          },
          {
            name: "Supabase",
            role: "Backend und Auth",
            detail: "Authentifizierung und dauerhafte Speicherung von Profilen und Anschreiben.",
          },
          {
            name: "Drizzle ORM",
            role: "Datenzugriff",
            detail: "Typsichere Datenbankschemas und SQL-Abfragen.",
          },
          {
            name: "Llama / Ollama",
            role: "Lokales LLM",
            detail: "Lokale Sprachmodell-Integration für KI-gestützte Textentwürfe.",
          },
          {
            name: "Docker",
            role: "Container",
            detail: "Einheitliches lokales Service-Setup für das gesamte Team.",
          },
          {
            name: "GitHub",
            role: "Versionsverwaltung",
            detail: "Hosting von Git-Repositories und Zusammenarbeit im Team.",
          },
        ],
      },
    ],
    erasmusTitle: "ErasmusCompass",
    erasmusShort:
      "Ein Stadtführer, in dem Studierende Orte, Ratschläge und praktische Tipps entdecken und teilen.",
    erasmusProblem:
      "Wer neu in einer Stadt ist, braucht lokales Wissen, das leicht zu finden und zu teilen ist.",
    erasmusSolution:
      "Besucher können eine Stadt auswählen, Tipps suchen und sortieren sowie Details und Diskussionen lesen. Laut Website können Nutzer mit einem Konto Tipps speichern, liken, diskutieren und teilen sowie eine private Checkliste führen.",
    erasmusRole: "Ich habe ErasmusCompass gegründet und entwickle das Produkt.",
    erasmusSource: "Quelle für die Produktfunktionen: Über-uns-Seite von ErasmusCompass.",
    applaiTitle: "ApplAI",
    applaiShort:
      "Ein im Team entwickeltes Dashboard zum Erstellen und Organisieren KI-gestützter Anschreiben.",
    applaiProblem:
      "Das Team wollte eine übersichtliche Möglichkeit schaffen, Anschreiben vorzubereiten, zu bearbeiten und zu verwalten.",
    applaiSolution:
      "Das Dashboard umfasst Onboarding, Profilverwaltung und KI-gestützte Erstellung und Bearbeitung von Anschreiben. Nutzer können ihre Anschreiben außerdem speichern, filtern und löschen.",
    applaiRole:
      "Im ApplAI-Team habe ich am Datenbank-Setup, am Onboarding, an der LLM-Integration und an den Abläufen rund um Anschreiben mitgearbeitet. Dazu kamen Dashboard-Komponenten, Refactoring und die Dokumentation der Services.",
    applaiSource: "Projektinformationen von Adrian.",
    problem: "Die Ausgangslage",
    solution: "Das Produkt",
    metadataDescription:
      "Softwareentwickler und Wirtschaftsinformatik-Student. Projekte, Erfahrung und Produktdenken von Adrian Batista Beringer.",
  },
  es: {
    nav: ["Inicio", "Sobre mí", "Experiencia", "Proyectos", "Tecnologías", "Contacto"],
    navLabel: "Navegación principal",
    skip: "Saltar al contenido",
    menu: "Menú",
    language: "Idioma",
    headerCta: "Correo",
    contact: "Contacto",
    visit: "Visitar el producto",
    backToTop: "Volver arriba",
    jobExperience: "Experiencia laboral",
    contribution: "Mi contribución",
    contactTitle: "¿Tienes un proyecto en mente?",
    contactText:
      "Si quieres hablar de software, productos o una posible colaboración, escríbeme por correo.",
    email: "Escribir a Adrian",
    linkedin: "LinkedIn",
    github: "GitHub",
    heroEyebrow: "DESARROLLADOR DE SOFTWARE · ESTUDIANTE DE INFORMÁTICA DE GESTIÓN",
    heroLine1: "Piensa más allá del código.",
    heroLine2: "Crea lo que importa.",
    heroText:
      "Soy Adrian Batista Beringer. Desarrollo software de producto en encoway, estudio Informática Empresarial en Bremen y fundé ErasmusCompass.",
    independent: "Producto independiente",
    team: "Proyecto en equipo",
    aboutTitle: "Sobre Adrian.",
    aboutBody:
      "Soy desarrollador de software y estudio Informática Empresarial en Bremen. También me interesa crear productos propios.",
    aboutSecondary:
      "Después de formarme como técnico en desarrollo de aplicaciones, ahora compagino la universidad con mi trabajo como desarrollador y con proyectos propios.",
    aboutAgeUnit: "años",
    aboutLanguage: "Idiomas",
    aboutLanguages: [
      { code: "ES", name: "Español", level: "Nativo o bilingüe" },
      { code: "DE", name: "Alemán", level: "Nativo o bilingüe" },
      { code: "CA", name: "Catalán", level: "Nivel profesional" },
      { code: "EN", name: "Inglés", level: "Nivel profesional" },
    ],
    experienceTitle: "Experiencia.",
    present: "actualidad",
    encowaySummary:
      "Trabajo en el ámbito de CPQ (Configure, Price, Quote): desarrollo funciones centrales del producto y adapto esas funciones a las necesidades de los clientes en proyectos.",
    exp1: "Desarrollador de software · estudiante universitario",
    exp2: "Aprendiz de desarrollo de aplicaciones",
    exp3: "Becario de informática",
    earlierRoles: "Experiencia previa en hostelería",
    exp4: "Personal de servicio",
    exp5: "Personal de servicio · Minijob",
    eduTitle: "Estudios y formación",
    university: "Universidad de Bremen",
    edu1: "Grado en Informática Empresarial",
    edu1Note: "En curso · finalización prevista en 2029",
    edu2: "Técnico especialista en desarrollo de aplicaciones",
    edu2Note: "Formación profesional · finalizada en 2026",
    projectsTitle: "Proyectos.",
    stackTitle: "Tecnologías.",
    stackSubtitle:
      "Cada tecnología aparece junto al proyecto o la experiencia profesional correspondiente.",
    stackSlides: [
      {
        id: "experience",
        title: "Experiencia laboral",
        scope: "Práctica profesional",
        summary:
          "Tecnologías de backend, frontend, bases de datos e infraestructura utilizadas en mi trabajo, sin atribuirlas a una empresa concreta.",
        items: [
          {
            name: "Java",
            role: "Backend",
            detail: "Lógica de aplicación orientada a objetos y bases de código mantenibles.",
          },
          {
            name: "Spring Boot",
            role: "Framework",
            detail: "Servicios Java, configuración y arquitectura backend.",
          },
          {
            name: "REST",
            role: "Diseño de API",
            detail: "Interfaces HTTP y comunicación entre cliente y servidor.",
          },
          {
            name: "React",
            role: "Frontend",
            detail: "Interfaces basadas en componentes y gestión de estado en cliente.",
          },
          {
            name: "SQL",
            role: "Base de datos",
            detail: "Modelado relacional, consultas y persistencia de datos.",
          },
          {
            name: "Docker",
            role: "Contenedores",
            detail: "Empaquetado en contenedores y entornos de ejecución consistentes.",
          },
          {
            name: "Traefik",
            role: "Proxy inverso",
            detail: "Enrutamiento HTTP y gestión de tráfico para servicios en contenedores.",
          },
          {
            name: "GitLab",
            role: "Control de versiones",
            detail: "Alojamiento de repositorios Git y colaboración en el trabajo.",
          },
        ],
      },
      {
        id: "erasmuscompass",
        title: "ErasmusCompass",
        scope: "Producto independiente",
        summary:
          "Tecnologías de una guía por ciudades con cuentas, consejos guardados, conversaciones y una lista de tareas privada.",
        items: [
          {
            name: "Next.js",
            role: "Framework",
            detail: "Enrutamiento de la aplicación, renderizado en servidor y páginas por ciudad.",
          },
          {
            name: "Supabase",
            role: "Backend y autenticación",
            detail:
              "Cuentas de usuario, consejos guardados, «me gusta», conversaciones y listas privadas.",
          },
          {
            name: "Vercel",
            role: "Alojamiento",
            detail: "Despliegue en producción y distribución web.",
          },
          {
            name: "SEO",
            role: "Visibilidad",
            detail: "Páginas estructuradas por ciudad para facilitar la búsqueda orgánica.",
          },
          {
            name: "shadcn/ui",
            role: "Componentes de interfaz",
            detail: "Componentes reutilizables para búsquedas, filtros y formularios.",
          },
          {
            name: "Tailwind CSS",
            role: "Estilos",
            detail: "Diseño adaptable y consistente en escritorio y móvil.",
          },
          {
            name: "GitHub",
            role: "Control de versiones",
            detail: "Alojamiento de repositorios Git y colaboración en el proyecto.",
          },
        ],
      },
      {
        id: "applai",
        title: "ApplAI",
        scope: "Proyecto en equipo",
        summary:
          "Dashboard desarrollado en equipo para crear, editar, guardar, filtrar y organizar cartas de presentación con ayuda de un modelo de IA local.",
        items: [
          {
            name: "Next.js",
            role: "Framework",
            detail: "Estructura del dashboard y flujos interactivos para redactar cartas.",
          },
          {
            name: "Tailwind CSS",
            role: "Estilos",
            detail: "Diseño adaptable y espaciado coherente en el dashboard.",
          },
          {
            name: "shadcn/ui",
            role: "Componentes de interfaz",
            detail:
              "Formularios, cuadros de diálogo y controles reutilizables para el registro y la edición.",
          },
          {
            name: "Supabase",
            role: "Backend y autenticación",
            detail: "Autenticación y almacenamiento de perfiles y cartas.",
          },
          {
            name: "Drizzle ORM",
            role: "Datos",
            detail: "Esquema tipado de base de datos y consultas SQL.",
          },
          {
            name: "Llama / Ollama",
            role: "LLM local",
            detail: "Inferencia local para asistir en la redacción de borradores.",
          },
          {
            name: "Docker",
            role: "Contenedores",
            detail: "Entorno de servicios reproducible para todo el equipo.",
          },
          {
            name: "GitHub",
            role: "Control de versiones",
            detail: "Alojamiento de repositorios Git y colaboración en equipo.",
          },
        ],
      },
    ],
    erasmusTitle: "ErasmusCompass",
    erasmusShort:
      "Una guía por ciudades para descubrir y compartir lugares, recomendaciones y consejos prácticos entre estudiantes.",
    erasmusProblem:
      "Al llegar a una ciudad nueva, los estudiantes necesitan consejos locales fáciles de encontrar y compartir.",
    erasmusSolution:
      "Los visitantes pueden elegir una ciudad, buscar y ordenar consejos, y leer sus detalles y conversaciones. Según el sitio, quienes tienen una cuenta pueden guardar consejos, darles «me gusta», comentarlos y compartirlos, además de llevar una lista de tareas privada.",
    erasmusRole: "Fundé y desarrollo ErasmusCompass.",
    erasmusSource: "Fuente de las funciones del producto: página «Acerca de» de ErasmusCompass.",
    applaiTitle: "ApplAI",
    applaiShort:
      "Un dashboard creado en equipo para redactar y organizar cartas de presentación con ayuda de la IA.",
    applaiProblem:
      "El equipo quería facilitar la preparación, edición y gestión de cartas de presentación.",
    applaiSolution:
      "El dashboard incluye onboarding, gestión del perfil y creación y edición de cartas con ayuda de la IA. También permite guardarlas, filtrarlas y eliminarlas.",
    applaiRole:
      "Como parte del equipo de ApplAI, trabajé en la base de datos, el onboarding, la integración del modelo de IA y los flujos de las cartas. También contribuí a los componentes del dashboard, la refactorización y la documentación de los servicios.",
    applaiSource: "Información del proyecto proporcionada por Adrian.",
    problem: "La necesidad",
    solution: "El producto",
    metadataDescription:
      "Adrian Batista Beringer: desarrollador de software y estudiante de Informática Empresarial. Conoce mis proyectos y experiencia.",
  },
} as const;

export const sectionIds = ["top", "about", "experience", "projects", "stack", "contact"] as const;
export const experienceDates = {
  en: [
    "Oct 2026",
    "Aug 2023 — Jun 2026",
    "Aug — Sep 2022",
    "Sep 2021 — Aug 2023",
    "Jul — Aug 2021",
  ],
  de: [
    "Okt. 2026",
    "Aug. 2023 — Juni 2026",
    "Aug. — Sep. 2022",
    "Sep. 2021 — Aug. 2023",
    "Juli — Aug. 2021",
  ],
  es: [
    "oct. 2026",
    "ago. 2023 — jun. 2026",
    "ago. — sept. 2022",
    "sept. 2021 — ago. 2023",
    "jul. — ago. 2021",
  ],
} as const;

export function projectType(locale: Locale, slug: string) {
  return slug === "erasmuscompass" ? copy[locale].independent : copy[locale].team;
}

export function projectContent(locale: Locale, slug: string) {
  const t = copy[locale];
  return slug === "erasmuscompass"
    ? {
        title: t.erasmusTitle,
        short: t.erasmusShort,
        problem: t.erasmusProblem,
        solution: t.erasmusSolution,
        role: t.erasmusRole,
        source: t.erasmusSource,
      }
    : {
        title: t.applaiTitle,
        short: t.applaiShort,
        problem: t.applaiProblem,
        solution: t.applaiSolution,
        role: t.applaiRole,
        source: t.applaiSource,
      };
}
