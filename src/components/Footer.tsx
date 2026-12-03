export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-card-border py-8 px-6" aria-label="Piè di pagina">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">
          © {currentYear} Alessandro Rizzioli. Tutti i diritti riservati.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/AlessRizz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Profilo GitHub di Alessandro Rizzioli (si apre in una nuova scheda)"
            className="text-sm text-muted hover:text-foreground transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-1"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/alessandro-rizzioli"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Profilo LinkedIn di Alessandro Rizzioli (si apre in una nuova scheda)"
            className="text-sm text-muted hover:text-foreground transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-1"
          >
            LinkedIn
          </a>
          <a
            href="mailto:alessandro.rizzioli@tiscali.it"
            aria-label="Invia un'email ad Alessandro Rizzioli"
            className="text-sm text-muted hover:text-foreground transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-1"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
