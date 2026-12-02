import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "#person",
      name: "Alessandro Rizzioli",
      jobTitle: "Junior Fullstack Developer",
      description:
        "Junior Fullstack Developer specializzato nello sviluppo web moderno con JavaScript, TypeScript, React, Next.js, Angular, Node.js, PHP, Python, HTML, CSS, Tailwind CSS e Bootstrap.",
      image: `${basePath}/alessandro.jpg`,
      email: "mailto:alessandro.rizzioli@tiscali.it",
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
        "Fullstack Development",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "#website",
      name: "Alessandro Rizzioli | Junior Fullstack Developer Portfolio",
      description:
        "Portfolio personale di Alessandro Rizzioli — Junior Fullstack Developer.",
      inLanguage: "it-IT",
      author: {
        "@id": "#person",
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
            "@type": "WebApplication",
            name: "EventHub",
            description:
              "Piattaforma full stack per la scoperta, creazione e prenotazione di eventi con React, Node.js, Express, PostgreSQL e autenticazione JWT.",
            url: "https://github.com/AlessRizz/bw2-team2",
            applicationCategory: "BusinessApplication",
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
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-700 focus:text-white focus:font-semibold focus:rounded-md focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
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
      <main id="main-content" className="flex-1">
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
