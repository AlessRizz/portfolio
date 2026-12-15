"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export default function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    getClientYear,
    getServerYear
  );

  return (
    <footer className="border-t border-card-border py-8 px-6" aria-label="Piè di pagina">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">
          © {currentYear} Alessandro Rizzioli. Tutti i diritti riservati.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/AlessRizz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Profilo GitHub di Alessandro Rizzioli (si apre in una nuova scheda)"
            className="inline-flex items-center min-h-9 px-2 py-1.5 text-sm text-muted hover:text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/alessandro-rizzioli"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Profilo LinkedIn di Alessandro Rizzioli (si apre in una nuova scheda)"
            className="inline-flex items-center min-h-9 px-2 py-1.5 text-sm text-muted hover:text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
          >
            LinkedIn
          </a>
          <a
            href="mailto:alessandro.rizzioli@tiscali.it"
            aria-label="Invia un'email ad Alessandro Rizzioli"
            className="inline-flex items-center min-h-9 px-2 py-1.5 text-sm text-muted hover:text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
