import type { Metadata } from "next";
import localFont from "next/font/local";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://alessrizz.github.io"),
  title: "Alessandro Rizzioli | Junior Fullstack Developer",
  description:
    "Portfolio di Alessandro Rizzioli — Junior Fullstack Developer specializzato in JavaScript, React, Next.js, Angular, Node.js, PHP e Python.",
  keywords: [
    "Alessandro Rizzioli",
    "Fullstack Developer",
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
    title: "Alessandro Rizzioli | Junior Fullstack Developer",
    description:
      "Portfolio di Alessandro Rizzioli — Junior Fullstack Developer specializzato in JavaScript, React, Next.js, Angular, Node.js e PHP.",
    url: "https://alessrizz.github.io/portfolio/",
    siteName: "Alessandro Rizzioli Portfolio",
    type: "website",
    locale: "it_IT",
    images: [
      {
        url: "/portfolio/og-image.png",
        width: 1200,
        height: 630,
        alt: "Alessandro Rizzioli — Junior Fullstack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alessandro Rizzioli | Junior Fullstack Developer",
    description:
      "Portfolio di Alessandro Rizzioli — Junior Fullstack Developer specializzato in JavaScript, React, Next.js, Angular, Node.js e PHP.",
    images: ["/portfolio/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="it"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
