import Image from "next/image";
import { basePath } from "@/lib/site";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  link?: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imagePosition?: string;
  isTeam: boolean;
}

const projects: Project[] = [
  {
    title: "Smetto Quando Voglio",
    subtitle: "Sito Web Ufficiale Band • SPA",
    description:
      "Sito web ufficiale della cover band pop-rock veronese, sviluppato come SPA con React, Vite e Tailwind CSS. Include gestione date dei concerti live, storia del gruppo, scaletta musicale, widget WhatsApp e form contatti con EmailJS.",
    tags: ["React", "Vite", "Tailwind CSS", "JavaScript", "EmailJS"],
    link: "https://www.smettoquandovoglio.org",
    image: `${basePath}/projects/smettoquandovoglio.webp`,
    imageWidth: 800,
    imageHeight: 420,
    isTeam: false,
  },
  {
    title: "Fausto Rizzioli",
    subtitle: "Portfolio Artistico & Vetrina • SPA",
    description:
      "Sito web e portfolio artistico dedicato alle opere pittoriche e decorazioni su mobili di Fausto Rizzioli. Realizzato in React e TypeScript (TSX) con Vite, routing client-side (React Router DOM), galleria interattiva con lightbox modale e styling con Tailwind CSS.",
    tags: ["React", "TypeScript", "React Router", "Vite", "Tailwind CSS"],
    link: "https://faustorizzioli.altervista.org",
    image: `${basePath}/projects/faustorizzioli.webp`,
    imageWidth: 700,
    imageHeight: 515,
    isTeam: false,
  },
  {
    title: "EventHub",
    subtitle: "Progetto di Gruppo • Full Stack Web App",
    description:
      "Piattaforma full stack per la scoperta, creazione e prenotazione di eventi. Frontend in React, backend REST in Node.js/Express con database PostgreSQL, autenticazione sicura JWT, permessi basati su ruoli (admin, organizer, participant) e upload multimediale.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "JWT", "Team Project"],
    link: "https://github.com/AlessRizz/bw2-team2",
    image: `${basePath}/projects/eventhub.jpg`,
    imageWidth: 1024,
    imageHeight: 525,
    isTeam: true,
  },
  {
    title: "LegalDoc",
    subtitle: "Progetto di Gruppo • Web App Gestionale",
    description:
      "Web app gestionale per studi legali progettata per archiviare, organizzare e condividere in sicurezza fascicoli, pratiche e anagrafiche clienti. Include anteprima locale di PDF e file .docx, invio email con allegati, gestione multi-utente con approvazione admin e misure di sicurezza dedicate alla protezione dei dati riservati.",
    tags: ["PHP 8", "MySQL / MariaDB", "HTML5", "CSS3", "PHPMailer", "Team Project"],
    image: `${basePath}/projects/legaldoc.webp`,
    imageWidth: 1024,
    imageHeight: 522,
    imagePosition: "object-left",
    isTeam: true,
  },
];

export default function Projects() {
  return (
    <section id="projects" tabIndex={-1} className="py-24 px-6 focus:outline-none" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-6xl">
        <h2
          id="projects-heading"
          className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-center"
        >
          Progetti
        </h2>
        <div className="mt-2 mx-auto w-16 h-1 rounded-full bg-accent" aria-hidden="true" />

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className={`group relative flex h-full flex-col justify-between rounded-2xl border border-card-border bg-card-bg p-5 overflow-hidden${
                project.link
                  ? " transition-all hover:-translate-y-1 hover:border-accent hover:shadow-xl hover:shadow-blue-500/5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent"
                  : ""
              }`}
            >
              <div>
                {/* Visual image preview */}
                <div className="aspect-video w-full rounded-xl bg-card-border relative overflow-hidden mb-5">
                  <Image
                    src={project.image}
                    alt={`Anteprima di ${project.title}`}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    loading="lazy"
                    className={`w-full h-full object-cover ${
                      project.imagePosition ?? "object-center"
                    }${
                      project.link
                        ? " group-hover:scale-105 transition-transform duration-300 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        : ""
                    }`}
                  />

                  {/* Team project badge if applicable */}
                  {project.isTeam && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-700 text-white shadow-md backdrop-blur-sm">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      >
                        <path d="M7 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM14.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM1.615 16.428a1.224 1.224 0 0 1-.569-1.175 6.002 6.002 0 0 1 11.908 0c.058.467-.172.92-.57 1.174A9.953 9.953 0 0 1 7 18a9.953 9.953 0 0 1-5.385-1.572ZM14.5 16h-.106c.07-.297.088-.611.048-.933a7.47 7.47 0 0 0-1.588-3.755 4.502 4.502 0 0 1 5.874 2.636.818.818 0 0 1-.36.98A7.465 7.465 0 0 1 14.5 16Z" />
                      </svg>
                      Progetto di Gruppo
                    </span>
                  )}

                  {/* External link badge overlay */}
                  {project.link && (
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 p-1.5 rounded-full bg-background/90 backdrop-blur-sm text-foreground shadow-sm group-hover:text-accent transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-4 h-4"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.25 5.5a.75.75 0 0 0-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 0 0 .75-.75v-4a.75.75 0 0 1 1.5 0v4A2.25 2.25 0 0 1 12.75 17h-8.5A2.25 2.25 0 0 1 2 14.75v-8.5A2.25 2.25 0 0 1 4.25 4h4a.75.75 0 0 1 0 1.5h-4Z"
                          clipRule="evenodd"
                        />
                        <path
                          fillRule="evenodd"
                          d="M6.194 12.753a.75.75 0 0 0 1.06.053L16.5 4.44v2.81a.75.75 0 0 0 1.5 0v-4.5a.75.75 0 0 0-.75-.75h-4.5a.75.75 0 0 0 0 1.5h2.553l-9.056 8.194a.75.75 0 0 0-.053 1.06Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  )}
                </div>

                <p className="text-xs font-mono uppercase tracking-wider text-accent mb-1 font-semibold">
                  {project.subtitle}
                </p>
                <h3
                  className={`text-lg font-bold text-foreground${
                    project.link ? " group-hover:text-accent transition-colors" : ""
                  }`}
                >
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent supports-[selector(:has(*))]:focus-visible:outline-none rounded"
                    >
                      {project.title}
                      <span className="sr-only"> (si apre in una nuova scheda)</span>
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {project.description}
                </p>
              </div>

              <ul role="list" className="mt-5 pt-4 border-t border-card-border/60 flex flex-wrap gap-2" aria-label={`Tecnologie di ${project.title}`}>
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="inline-block rounded-full bg-tag-bg text-tag-text border border-tag-border px-2.5 py-1 text-xs font-semibold"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}