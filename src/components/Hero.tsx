import Image from "next/image";
import { basePath } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="hero"
      tabIndex={-1}
      aria-label="Presentazione principale"
      className="relative flex flex-col items-center justify-center min-h-dvh px-6 pt-28 pb-16 text-center overflow-hidden focus:outline-none"
    >
      {/* Background ambient lighting - purely GPU-composited, zero repaint */}
      <div className="absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-linear-to-b from-blue-500/5 via-transparent to-blue-400/5" />
        <div className="absolute top-1/4 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-blue-500/10 rounded-full blur-3xl transform-gpu" />
        <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-80 h-64 sm:h-80 bg-blue-400/10 rounded-full blur-3xl transform-gpu" />
      </div>

      <div className="max-w-3xl animate-fade-in-up">
        {/* Profile Avatar */}
        <div className="relative mx-auto mb-6 w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-linear-to-tr from-blue-600 to-blue-400 shadow-xl shadow-blue-500/20">
          <div className="relative w-full h-full rounded-full overflow-hidden bg-card-bg">
            <Image
              src={`${basePath}/alessandro.webp`}
              alt="Alessandro Rizzioli"
              width={128}
              height={128}
              preload
              fetchPriority="high"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        <p className="text-sm font-mono uppercase tracking-widest text-accent mb-3 font-semibold">
          Junior Full Stack Developer
        </p>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight text-foreground">
          Ciao, sono{" "}
          <span className="bg-linear-to-r from-accent to-accent-light bg-clip-text text-transparent forced-colors:bg-none forced-colors:text-[CanvasText]">
            Alessandro
          </span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-muted max-w-xl mx-auto leading-relaxed">
          Creo applicazioni web moderne, performanti e responsive.
          Appassionato di clean code e nuove tecnologie.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-btn-primary hover:bg-btn-primary-hover px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Vedi i miei progetti
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 5.25 7.5 7.5 7.5-7.5m-15 6 7.5 7.5 7.5-7.5"
              />
            </svg>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-card-border px-8 py-3.5 text-sm font-semibold text-foreground hover:bg-card-bg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Contattami
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="mt-10 sm:mt-14 animate-scroll-hint" aria-hidden="true">
        <div className="w-6 h-10 rounded-full border-2 border-muted flex justify-center pt-2">
          <div className="w-1 h-2 bg-muted rounded-full animate-scroll-wheel" />
        </div>
      </div>
    </section>
  );
}