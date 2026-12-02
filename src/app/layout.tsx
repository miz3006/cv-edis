import type { Metadata } from "next";
import { Newsreader, Inter } from "next/font/google";
import "./globals.css";
import LoadingScreen from "./components/LoadingScreen";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.edismizic.si"),
  title: "Edis Mizić · Developer",
  description:
    "Computer science student from Ljubljana looking for an internship. Builds web and mobile apps, creator of KamGremo and Recore. TypeScript, React Native, Next.js, Java, Python, C, SQL.",
  keywords: ["Edis Mizić", "developer", "portfolio", "React Native", "Next.js", "Ljubljana"],
  authors: [{ name: "Edis Mizić" }],
  openGraph: {
    title: "Edis Mizić · Developer",
    description:
      "Computer science student from Ljubljana looking for an internship. Builds web and mobile apps, creator of KamGremo and Recore. TypeScript, React Native, Next.js, Java, Python, C, SQL.",
    url: "https://www.edismizic.si",
    siteName: "Edis Mizić",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Edis Mizić, building web & mobile apps",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Edis Mizić · Developer",
    description:
      "Computer science student from Ljubljana looking for an internship. Builds web and mobile apps, creator of KamGremo and Recore. TypeScript, React Native, Next.js, Java, Python, C, SQL.",
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Edis Mizić",
  url: "https://www.edismizic.si",
  jobTitle: "Web & Mobile Developer",
  address: { "@type": "PostalAddress", addressLocality: "Ljubljana", addressCountry: "SI" },
  email: "mailto:edismizic12@gmail.com",
  sameAs: [
    "https://github.com/miz3006",
    "https://www.linkedin.com/in/edismizic/",
    "https://apps.apple.com/si/app/id6776366819",
  ],
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "University of Ljubljana, Faculty of Computer and Information Science",
  },
  knowsAbout: ["React Native", "Next.js", "TypeScript", "Supabase", "Python", "SQL"],
};

// Runs before first paint: mark the first visit of a session so CSS can show
// the loading screen and stretch the hero delays only when it actually plays.
const loaderGate = `try{if(!sessionStorage.getItem("em-seen")&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("with-loader");sessionStorage.setItem("em-seen","1")}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${inter.variable}`}
    >
      <body className="min-h-screen antialiased">
        <script dangerouslySetInnerHTML={{ __html: loaderGate }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <LoadingScreen />
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
