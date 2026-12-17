import Image from "next/image";
import { basePath } from "@/lib/site";

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="py-24 px-6 focus:outline-none" aria-labelledby="about-heading">
      <div className="mx-auto max-w-4xl">
        <h2 id="about-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-center">
          Chi Sono
        </h2>
        <div className="mt-2 mx-auto w-16 h-1 rounded-full bg-accent" aria-hidden="true" />

        <div className="mt-12 grid gap-8 md:grid-cols-2 items-center">
          {/* Real Photo with gradient border */}
          <div className="flex justify-center">
            <div className="relative w-60 h-60 sm:w-72 sm:h-72 rounded-2xl bg-linear-to-br from-blue-600 via-blue-400 to-blue-600 p-1 shadow-2xl shadow-blue-500/15">
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-card-bg">
                <Image
                  src={`${basePath}/alessandro.webp`}
                  alt="Alessandro Rizzioli, Junior Full Stack Developer"
                  width={288}
                  height={288}
                  loading="lazy"
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500 motion-reduce:transition-none motion-reduce:hover:scale-100"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 text-muted leading-relaxed">
            <p>
              Sono <strong className="text-foreground">Alessandro Rizzioli</strong>,
              un Junior Full Stack Developer attivo in{" "}
              <strong className="text-foreground">provincia di Verona</strong> e disponibile
              per collaborazioni in tutto il Veneto e da remoto, con la passione per lo sviluppo
              web e le tecnologie moderne.
            </p>
            <p>
              Mi dedico alla creazione di applicazioni web complete, dal frontend
              interattivo al backend robusto, utilizzando le tecnologie più
              richieste dal mercato come React, Angular, Next.js, Node.js, PHP e Python.
            </p>
            <p>
              Cerco sempre di scrivere codice pulito, manutenibile e performante,
              con un&apos;attenzione particolare alla user experience, all&apos;accessibilità e al
              design responsive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}