import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = localFont({
  src: "../../public/fonts/GeistVF.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "../../public/fonts/GeistMonoVF.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const siteTitle = "Alessandro Rizzioli | Junior Full Stack Developer — Verona";
const siteDescription =
  "Alessandro Rizzioli, Junior Full Stack Developer in provincia di Verona e da remoto. Applicazioni web con React, Next.js, Angular, Node.js, PHP e Python.";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  alternates: {
    canonical: "/",
  },
  title: siteTitle,
  description: siteDescription,
  referrer: "strict-origin-when-cross-origin",
  keywords: [
    "Alessandro Rizzioli",
    "Full Stack Developer",
    "Full Stack Developer Verona",
    "Sviluppatore Web Verona",
    "Sviluppatore Web Provincia di Verona",
    "Web Developer Veneto",
    "Sviluppatore Full Stack Remoto",
    "JavaScript",
    "React",
    "Next.js",
    "Angular",
    "Node.js",
    "PHP",
    "Python",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Bootstrap",
    "Portfolio",
  ],
  authors: [{ name: "Alessandro Rizzioli" }],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: "Alessandro Rizzioli Portfolio",
    type: "website",
    locale: "it_IT",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Alessandro Rizzioli — Junior Full Stack Developer in provincia di Verona",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "JsrYhf0C4y7eSKnluTLG-Hzz80g1jQh_tWIek9e8L9k",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('color-scheme') || localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      var meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.content = stored;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="it"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
