"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { email, github, linkedin, type Locale } from "@/lib/content";

type Entry = { id: number; command: string; output: string[] };
type Topic = "about" | "projects" | "applai" | "erasmus" | "experience" | "skills" | "contact" | "links";

function renderTerminalLine(line: string) {
  if (!line) return "\u00a0";
  return line.split(/(https:\/\/[^\s]+|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi).map((part, index) => {
    if (part.startsWith("https://")) return <a key={index} href={part} target="_blank" rel="noopener noreferrer">{part}</a>;
    if (/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(part)) return <a key={index} href={`mailto:${part}`}>{part}</a>;
    return part;
  });
}

const terminalCopy = {
  en: {
    launch: "Terminal",
    close: "Close terminal",
    minimize: "Minimize terminal",
    maximize: "Expand terminal",
    restore: "Restore terminal size",
    title: "adrian@os: ~",
    welcome: "Adrian Batista Beringer",
    start: "Type help for commands, or ask a question.",
    input: "Enter a command or question",
    run: "Run",
    unknown: "Command not found. Type help to see what is available.",
    help: [
      "Available commands",
      "  whoami                 About Adrian",
      "  ls projects            List projects",
      "  cat projects/applai    ApplAI case study",
      "  cat projects/erasmus   ErasmusCompass case study",
      "  experience             Work and education",
      "  skills                 Technologies",
      "  contact                Contact details",
      "  links                  GitHub and LinkedIn",
      "  clear                  Clear the terminal",
      "",
      "You can also ask a question in plain language.",
    ],
    about: [
      "Adrian Batista Beringer",
      "Software developer and Business Information Systems student in Bremen.",
      "At encoway, I work in the CPQ (Configure, Price, Quote) domain across product development (core functionality) and project development (client adaptations).",
      "I founded and develop ErasmusCompass.",
      "Languages: Spanish & German (native/bilingual), Catalan & English (professional working).",
    ],
    projects: [
      "projects/",
      "  erasmuscompass  City guide for students · founder and developer",
      "  applai          AI-assisted cover-letter dashboard · team project",
      "",
      "Use cat projects/erasmus or cat projects/applai for details.",
    ],
    applai: [
      "ApplAI · team project",
      "A dashboard for generating, editing, saving, and organizing AI-assisted cover letters.",
      "Stack: Next.js, Tailwind CSS, shadcn/ui, Supabase, Drizzle ORM, Llama / Ollama, Docker.",
      "My contributions: database setup, onboarding, LLM integration, cover-letter workflows, dashboard components, refactoring, and service documentation.",
    ],
    erasmus: [
      "ErasmusCompass · founder and developer",
      "A city-by-city guide where students discover and share places and advice.",
      "Visitors can choose a city, search and sort tips, and read details and discussions.",
      "Stack: Next.js, Supabase, Vercel, SEO, shadcn/ui, Tailwind CSS.",
      "Website: https://www.erasmuscompass.com/en/about",
    ],
    experience: [
      "Experience",
      "  Oct 2026–Present   Working student, encoway GmbH · Bremen",
      "  Aug 2023–Jun 2026  Apprentice, application development, encoway GmbH · Bremen",
      "  Aug–Sep 2022       IT intern, team neusta Unternehmensgruppe · Bremen",
      "  Sep 2021–Aug 2023  Service staff, THE CAMP DE MAR Hotel & Resort",
      "  Jul–Aug 2021       Service staff, ABOREA Resort",
      "",
      "Education",
      "  2026–2029          B.Sc. Business Informatics, University of Bremen (in progress)",
      "  2023–2026          IT specialist · Application Development, Schulzentrum SII Utbremen Bremen",
    ],
    skills: [
      "Technology",
      "  Job experience  REST · Java · Spring Boot · React · SQL · Docker · Traefik",
      "  ErasmusCompass  Next.js · Supabase · Vercel · SEO · shadcn/ui · Tailwind CSS",
      "  ApplAI          Next.js · Tailwind CSS · shadcn/ui · Supabase · Drizzle ORM · Llama / Ollama · Docker",
      "",
      "Technologies are scoped to the named project or job experience.",
    ],
    contact: [`Email     ${email}`, `GitHub    ${github}`, `LinkedIn  ${linkedin}`],
    links: [`GitHub    ${github}`, `LinkedIn  ${linkedin}`, `Email     ${email}`],
  },
  de: {
    launch: "Terminal",
    close: "Terminal schließen",
    minimize: "Terminal minimieren",
    maximize: "Terminal vergrößern",
    restore: "Terminalgröße wiederherstellen",
    title: "adrian@os: ~",
    welcome: "Adrian Batista Beringer",
    start: "Gib help ein oder stelle eine Frage.",
    input: "Befehl oder Frage eingeben",
    run: "Starten",
    unknown: "Befehl nicht gefunden. Gib help ein, um die Befehle zu sehen.",
    help: [
      "Verfügbare Befehle",
      "  whoami                 Über Adrian",
      "  ls projects            Projekte anzeigen",
      "  cat projects/applai    ApplAI im Detail",
      "  cat projects/erasmus   ErasmusCompass im Detail",
      "  experience             Arbeit und Ausbildung",
      "  skills                 Technologien",
      "  contact                Kontakt",
      "  links                  GitHub und LinkedIn",
      "  clear                  Terminal leeren",
      "",
      "Du kannst auch eine Frage formulieren.",
    ],
    about: [
      "Adrian Batista Beringer",
      "Softwareentwickler und Wirtschaftsinformatik-Student in Bremen.",
      "Bei encoway arbeite ich im CPQ-Umfeld (Configure, Price, Quote) in der Produkt- (Kernfunktionen) und Projektentwicklung (Anpassungen für Kunden).",
      "Ich habe ErasmusCompass gegründet und entwickle das Produkt.",
      "Sprachen: Spanisch & Deutsch (Muttersprache/zweisprachig), Katalanisch & Englisch (beruflich).",
    ],
    projects: [
      "projects/",
      "  erasmuscompass  Stadtführer für Studierende · Gründer und Entwickler",
      "  applai          KI-gestützte Anschreiben · Teamprojekt",
      "",
      "Mehr Details: cat projects/erasmus oder cat projects/applai.",
    ],
    applai: [
      "ApplAI · Teamprojekt",
      "Ein Dashboard zum Erstellen, Bearbeiten, Speichern und Organisieren KI-gestützter Anschreiben.",
      "Stack: Next.js, Tailwind CSS, shadcn/ui, Supabase, Drizzle ORM, Llama / Ollama, Docker.",
      "Meine Beiträge: Datenbank, Onboarding, LLM-Integration, Anschreiben-Workflows, Dashboard-Komponenten, Refactoring und Service-Dokumentation.",
    ],
    erasmus: [
      "ErasmusCompass · Gründer und Entwickler",
      "Ein Stadtführer, in dem Studierende Orte und Tipps entdecken und teilen.",
      "Besucher können eine Stadt wählen, Tipps suchen und sortieren sowie Details und Diskussionen lesen.",
      "Stack: Next.js, Supabase, Vercel, SEO, shadcn/ui, Tailwind CSS.",
      "Website: https://www.erasmuscompass.com/en/about",
    ],
    experience: [
      "Erfahrung",
      "  Okt. 2026–Heute    Werkstudent, encoway GmbH · Bremen",
      "  Aug. 2023–Jun 2026 Ausbildung Anwendungsentwicklung, encoway GmbH · Bremen",
      "  Aug.–Sep. 2022     IT-Praktikant, team neusta Unternehmensgruppe · Bremen",
      "  Sep. 2021–Aug 2023 Servicekraft, THE CAMP DE MAR Hotel & Resort",
      "  Juli–Aug. 2021     Servicekraft, ABOREA Resort",
      "",
      "Bildung",
      "  2026–2029          B.Sc. Wirtschaftsinformatik, Universität Bremen (laufend)",
      "  2023–2026          Fachinformatiker · Anwendungsentwicklung, Schulzentrum SII Utbremen Bremen",
    ],
    skills: [
      "Technologien",
      "  Berufserfahrung REST · Java · Spring Boot · React · SQL · Docker · Traefik",
      "  ErasmusCompass  Next.js · Supabase · Vercel · SEO · shadcn/ui · Tailwind CSS",
      "  ApplAI          Next.js · Tailwind CSS · shadcn/ui · Supabase · Drizzle ORM · Llama / Ollama · Docker",
      "",
      "Die Technologien beziehen sich auf das jeweilige Projekt oder die Berufserfahrung.",
    ],
    contact: [`E-Mail    ${email}`, `GitHub    ${github}`, `LinkedIn  ${linkedin}`],
    links: [`GitHub    ${github}`, `LinkedIn  ${linkedin}`, `E-Mail    ${email}`],
  },
  es: {
    launch: "Terminal",
    close: "Cerrar terminal",
    minimize: "Minimizar terminal",
    maximize: "Ampliar terminal",
    restore: "Restaurar tamaño de terminal",
    title: "adrian@os: ~",
    welcome: "Adrian Batista Beringer",
    start: "Escribe help o haz una pregunta.",
    input: "Escribe un comando o una pregunta",
    run: "Ejecutar",
    unknown: "Comando no encontrado. Escribe help para ver los comandos.",
    help: [
      "Comandos disponibles",
      "  whoami                 Sobre Adrian",
      "  ls projects            Ver proyectos",
      "  cat projects/applai    Detalles de ApplAI",
      "  cat projects/erasmus   Detalles de ErasmusCompass",
      "  experience             Trabajo y formación",
      "  skills                 Tecnologías",
      "  contact                Contacto",
      "  links                  GitHub y LinkedIn",
      "  clear                  Limpiar la terminal",
      "",
      "También puedes hacer una pregunta normal.",
    ],
    about: [
      "Adrian Batista Beringer",
      "Desarrollador de software y estudiante de Sistemas de Información en Bremen.",
      "En encoway trabajo en el ámbito CPQ (Configure, Price, Quote) en desarrollo de producto (funcionalidades centrales) y desarrollo de proyectos (adaptaciones para clientes).",
      "Fundé ErasmusCompass y desarrollo el producto.",
      "Idiomas: español y alemán (nativo/bilingüe), catalán e inglés (competencia profesional).",
    ],
    projects: [
      "projects/",
      "  erasmuscompass  Guía urbana para estudiantes · fundador y desarrollador",
      "  applai          Cartas de presentación con IA · proyecto en equipo",
      "",
      "Más detalles: cat projects/erasmus o cat projects/applai.",
    ],
    applai: [
      "ApplAI · proyecto en equipo",
      "Un panel para generar, editar, guardar y organizar cartas de presentación asistidas por IA.",
      "Tecnologías: Next.js, Tailwind CSS, shadcn/ui, Supabase, Drizzle ORM, Llama / Ollama, Docker.",
      "Mis aportaciones: base de datos, registro, integración del modelo, flujo de cartas, componentes del panel, refactorización y documentación.",
    ],
    erasmus: [
      "ErasmusCompass · fundador y desarrollador",
      "Una guía por ciudades donde estudiantes descubren y comparten lugares y consejos.",
      "Se puede elegir ciudad, buscar y ordenar consejos, y leer detalles y conversaciones.",
      "Tecnologías: Next.js, Supabase, Vercel, SEO, shadcn/ui, Tailwind CSS.",
      "Web: https://www.erasmuscompass.com/en/about",
    ],
    experience: [
      "Experiencia",
      "  oct. 2026–Actualidad  Estudiante trabajador, encoway GmbH · Bremen",
      "  ago. 2023–jun. 2026   Formación en desarrollo de aplicaciones, encoway GmbH · Bremen",
      "  ago.–sept. 2022       Prácticas de informática, team neusta Unternehmensgruppe · Bremen",
      "  sept. 2021–ago. 2023  Personal de servicio, THE CAMP DE MAR Hotel & Resort",
      "  jul.–ago. 2021        Personal de servicio, ABOREA Resort",
      "",
      "Formación",
      "  2026–2029             Grado en Sistemas de Información, Universidad de Bremen (en curso)",
      "  2023–2026             Especialista informático · Desarrollo de aplicaciones, Schulzentrum SII Utbremen Bremen",
    ],
    skills: [
      "Tecnologías",
      "  Experiencia     REST · Java · Spring Boot · React · SQL · Docker · Traefik",
      "  ErasmusCompass  Next.js · Supabase · Vercel · SEO · shadcn/ui · Tailwind CSS",
      "  ApplAI          Next.js · Tailwind CSS · shadcn/ui · Supabase · Drizzle ORM · Llama / Ollama · Docker",
      "",
      "Las tecnologías corresponden al proyecto o a la experiencia laboral indicada.",
    ],
    contact: [`Correo    ${email}`, `GitHub    ${github}`, `LinkedIn  ${linkedin}`],
    links: [`GitHub    ${github}`, `LinkedIn  ${linkedin}`, `Correo    ${email}`],
  },
} as const;

function resolveTopic(raw: string): Topic | "help" | "clear" | null {
  const q = raw.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
  if (!q) return null;
  if (/^(clear|cls|limpiar)$/.test(q)) return "clear";
  if (/^(help|hilfe|ayuda|\?|hi|hello|hallo|hola)$/.test(q)) return "help";
  if (/^(whoami|pwd|about|uber|sobre)$/.test(q)) return "about";
  if (/^(ls|ls projects|dir|projects|projekte|proyectos)$/.test(q)) return "projects";
  if (/^(cat )?projects\/(applai|apply)$/.test(q)) return "applai";
  if (/^(cat )?projects\/(erasmus|erasmuscompass)$/.test(q)) return "erasmus";
  if (/^(experience|erfahrung|experiencia|education|bildung|formacion)$/.test(q)) return "experience";
  if (/^(skills|stack|technologien|tecnologias)$/.test(q)) return "skills";
  if (/^(contact|kontakt|contacto)$/.test(q)) return "contact";
  if (/^(links|enlaces)$/.test(q)) return "links";
  if (/applai|apply|cover.?letter|anschreiben|carta/.test(q)) return "applai";
  if (/erasmus|compass/.test(q)) return "erasmus";
  if (/project|projekt|proyect|portfolio/.test(q)) return "projects";
  if (/experien|erfahr|career|karrier|trayector|encoway|cpq|ausbildung|practica|arbeit|educat|bildung|formacion|univ|stud|bremen|neusta/.test(q)) return "experience";
  if (/skill|stack|tech|technolog|java|react|sql|docker|next|vercel|typescript|supabase|ollama|llama|drizzle|tailwind|shadcn|seo|rest|traefik|spring/.test(q)) return "skills";
  if (/contact|kontakt|email|e-mail|correo|mail|reach/.test(q)) return "contact";
  if (/github|linkedin|link|enlace/.test(q)) return "links";
  if (/about|uber|sobre|who|wer|quien|adrian|lang|sprache|idioma|english|german|spanish|catalan|deutsch|espanol/.test(q)) return "about";
  return null;
}

export function Terminal({ locale }: { locale: Locale }) {
  const t = terminalCopy[locale];
  const [open, setOpen] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const [query, setQuery] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const commandHistory = useRef<string[]>([]);
  const historyIndex = useRef(0);
  const nextEntryId = useRef(1);

  function minimizeTerminal() {
    setOpen(false);
    launcherRef.current?.focus();
  }

  function closeTerminal() {
    setOpen(false);
    setMaximized(false);
    setQuery("");
    setEntries([]);
    commandHistory.current = [];
    historyIndex.current = 0;
    launcherRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);
  useEffect(() => { if (open && outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight; }, [entries, open]);
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) minimizeTerminal();
        else setOpen(true);
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "l" && open) {
        event.preventDefault(); setEntries([]);
      }
      if (event.key === "Escape" && open) minimizeTerminal();
      if (event.key === "Tab" && open && panelRef.current) {
        const focusable = [...panelRef.current.querySelectorAll<HTMLElement>('button, input, a')];
        const first = focusable[0], last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function execute(value: string) {
    const command = value.trim();
    if (!command) return;
    commandHistory.current.push(command);
    historyIndex.current = commandHistory.current.length;
    const topic = resolveTopic(command);
    if (topic === "clear") setEntries([]);
    else {
      const id = nextEntryId.current++;
      setEntries(current => [...current, { id, command, output: topic ? [...t[topic]] : [t.unknown] }].slice(-24));
    }
    setQuery("");
    inputRef.current?.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); execute(query); }
  function inputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp") { event.preventDefault(); historyIndex.current = Math.max(0, historyIndex.current - 1); setQuery(commandHistory.current[historyIndex.current] ?? ""); }
    if (event.key === "ArrowDown") { event.preventDefault(); historyIndex.current = Math.min(commandHistory.current.length, historyIndex.current + 1); setQuery(commandHistory.current[historyIndex.current] ?? ""); }
  }

  return <>
    <button ref={launcherRef} type="button" className="terminal-launcher" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}><span className="terminal-symbol" aria-hidden="true">&gt;_</span>{t.launch}<kbd>⌘ K</kbd></button>
    {open && <div className="terminal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) minimizeTerminal(); }}>
      <section ref={panelRef} className={`terminal-panel${maximized ? " terminal-panel-maximized" : ""}`} role="dialog" aria-modal="true" aria-label={t.title}>
        <div className="terminal-titlebar"><div className="terminal-window-dots"><button type="button" className="terminal-control-close" onClick={closeTerminal} aria-label={t.close} title={t.close}/><button type="button" className="terminal-control-minimize" onClick={minimizeTerminal} aria-label={t.minimize} title={t.minimize}/><button type="button" className="terminal-control-maximize" onClick={() => setMaximized(value => !value)} aria-label={maximized ? t.restore : t.maximize} aria-pressed={maximized} title={maximized ? t.restore : t.maximize}/></div><strong>{t.title}</strong><span aria-hidden="true"/></div>
        <div ref={outputRef} className="terminal-output" role="log" aria-live="polite" aria-relevant="additions text">
          <div className="terminal-welcome"><strong>{t.welcome}</strong><span>{t.start}</span></div>
          {entries.map((entry) => <div className="terminal-entry" key={entry.id}><div className="terminal-command"><span>adrian@os:~$</span> {entry.command}</div><div className="terminal-response">{entry.output.map((line, lineIndex) => <div key={lineIndex}>{renderTerminalLine(line)}</div>)}</div></div>)}
        </div>
        <form className="terminal-form" onSubmit={submit}><label htmlFor="terminal-query">adrian@os:~$</label><input ref={inputRef} id="terminal-query" value={query} onChange={event => setQuery(event.target.value)} onKeyDown={inputKeyDown} aria-label={t.input} autoComplete="off" spellCheck={false}/><button type="submit">{t.run}</button></form>
      </section>
    </div>}
  </>;
}
