import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { siteUrl } from "@/lib/site";

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;
const profilePageId = `${siteUrl}/#profilepage`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: "Alessandro Rizzioli",
      jobTitle: "Junior Full Stack Developer",
      description:
        "Junior Full Stack Developer attivo in provincia di Verona, in Veneto e da remoto, specializzato nello sviluppo web moderno con JavaScript, TypeScript, React, Next.js, Angular, Node.js, PHP, Python, HTML, CSS, Tailwind CSS e Bootstrap.",
      image: `${siteUrl}/alessandro.webp`,
      url: `${siteUrl}/`,
      email: "alessandro.rizzioli@tiscali.it",
      workLocation: {
        "@type": "Place",
        name: "Provincia di Verona, Veneto",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Verona",
          addressRegion: "Veneto",
          addressCountry: "IT",
        },
      },
      mainEntityOfPage: {
        "@id": profilePageId,
      },
      sameAs: [
        "https://github.com/AlessRizz",
        "https://www.linkedin.com/in/alessandro-rizzioli",
      ],
      knowsAbout: [
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Angular",
        "Node.js",
        "PHP",
        "Python",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Bootstrap",
        "PostgreSQL",
        "REST API",
        "Full Stack Development",
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${siteUrl}/`,
      name: "Alessandro Rizzioli | Junior Full Stack Developer Portfolio",
      description:
        "Portfolio personale di Alessandro Rizzioli — Junior Full Stack Developer in provincia di Verona e da remoto.",
      inLanguage: "it-IT",
      author: {
        "@id": personId,
      },
    },
    {
      "@type": "ProfilePage",
      "@id": profilePageId,
      url: `${siteUrl}/`,
      name: "Alessandro Rizzioli | Junior Full Stack Developer — Verona",
      description:
        "Portfolio di Alessandro Rizzioli — Junior Full Stack Developer in provincia di Verona, in Veneto e da remoto, specializzato in JavaScript, React, Next.js, Angular, Node.js, PHP e Python.",
      inLanguage: "it-IT",
      isPartOf: {
        "@id": websiteId,
      },
      mainEntity: {
        "@id": personId,
      },
    },
    {
      "@type": "ItemList",
      name: "Progetti in evidenza",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: "EventHub",
            description:
              "Piattaforma full stack per la scoperta, creazione e prenotazione di eventi con React, Node.js, Express, PostgreSQL e autenticazione JWT.",
            url: "https://github.com/AlessRizz/bw2-team2",
            codeRepository: "https://github.com/AlessRizz/bw2-team2",
            programmingLanguage: ["JavaScript", "SQL"],
            image: `${siteUrl}/projects/eventhub.jpg`,
            author: {
              "@id": personId,
            },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "WebSite",
            name: "Smetto Quando Voglio",
            description:
              "Sito web ufficiale SPA della cover band pop-rock veronese realizzato con React, Vite, Tailwind CSS e form contatti EmailJS.",
            url: "https://www.smettoquandovoglio.org",
            image: `${siteUrl}/projects/smettoquandovoglio.webp`,
            author: {
              "@id": personId,
            },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "WebSite",
            name: "Fausto Rizzioli",
            description:
              "Portfolio artistico e vetrina SPA delle opere pittoriche e decorazioni su mobili realizzato con React, TypeScript (TSX), Vite e Tailwind CSS.",
            url: "https://faustorizzioli.altervista.org",
            image: `${siteUrl}/projects/faustorizzioli.webp`,
            author: {
              "@id": personId,
            },
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-btn-primary focus:text-white focus:font-semibold focus:rounded-md focus:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Salta al contenuto principale
      </a>

      {/* Rich Snippets / JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
