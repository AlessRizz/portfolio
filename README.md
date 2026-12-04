# Portfolio — Alessandro Rizzioli

Portfolio personale di **Alessandro Rizzioli** (Junior Full Stack Developer), realizzato con **Next.js 16**, **React 19**, **TypeScript** e **Tailwind CSS 4** con export statico per **GitHub Pages**.

## Stack Tecnologico

- **Framework:** Next.js 16 (App Router, `output: "export"`, React Compiler)
- **UI & Styling:** React 19, Tailwind CSS 4 (`@tailwindcss/turbopack`)
- **Linguaggio:** TypeScript
- **Deploy:** GitHub Actions → GitHub Pages

## Script disponibili

```bash
npm run dev        # Avvia il server di sviluppo (http://localhost:3000)
npm run typecheck  # Verifica i tipi TypeScript (tsc --noEmit)
npm run build      # Genera l'export statico nella cartella ./out
npm run start      # Avvia il server Next.js
```

## Variabili d'ambiente

- `NEXT_PUBLIC_BASE_PATH` *(opzionale)*: prefisso del percorso usato durante la build statica (es. `/portfolio` su GitHub Pages, impostato automaticamente in `.github/workflows/deploy.yml`).
