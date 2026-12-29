import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { personSchema, websiteSchema, profilePageSchema, projectsSchema } from "@/lib/jsonld";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shashidhar-portfolio.netlify.app"),
  referrer: 'origin-when-cross-origin',

  title: {
    default: "Shashidhar Naik | Full Stack React & Node.js Developer, Bangalore",
    template: "%s | Shashidhar Naik",
  },
  description:
    "Shashidhar Naik is a Full Stack Developer in Bangalore with 5+ years building enterprise web apps in React, Node.js, TypeScript, Vue and Svelte.",

  keywords: [
    "Shashidhar Naik",
    "Shashidhar Naik Portfolio",
    "shashidhar developer",
    "Software Engineer II",
    "Full Stack Developer",
    "Full Stack Developer Portfolio",
    "Frontend Lead",
    "JavaScript Engineer",
    "JavaScript Developer",
    "React Developer",
    "React.js Developer",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "MERN Stack Developer",
    "MEVN Stack Developer",
    "Vue.js Developer",
    "Svelte Developer",
    "SvelteKit Developer",
    "Full Stack Developer Bangalore",
    "React Developer Bangalore",
    "Python Developer",
    "Warehouse Management System Developer",
    "Enterprise Web Application Developer",
    "Open Source Developer",
    "NPM Package Author",
    "Software Engineer Bangalore",
    "Web Developer India",
    "Developer Portfolio",
    "Web Application Portfolio",
    "Software Engineer Portfolio India",
  ],

  authors: [{ name: "Shashidhar Naik", url: "https://shashidhar-portfolio.netlify.app" }],
  creator: "Shashidhar Naik",
  publisher: "Shashidhar Naik",

  applicationName: "Shashidhar Naik Portfolio",
  category: "technology",
  classification: "Software Engineer Portfolio",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Open Graph ────────────────────────────────────────────────────────────
  openGraph: {
    type: "website",
    title: "Shashidhar Naik | Full Stack Developer Portfolio",
    description:
      "Software Engineer II with 5+ years of experience. React, Next.js, Node.js, TypeScript. Frontend Lead for enterprise Warehouse Management System. Open source contributor.",
    url: "https://shashidhar-portfolio.netlify.app",
    siteName: "Shashidhar Naik Portfolio",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shashidhar Naik — Full Stack Developer Portfolio Preview",
        type: "image/png",
      },
    ],
  },

  // ── Twitter Card ──────────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: "Shashidhar Naik | Full Stack Developer — React, Node.js, Next.js",
    description:
      "Software Engineer II specializing in scalable enterprise web apps. Expert in MERN/MEVN stack and open source tools.",
    images: [
      {
        url: "/og-image.png",
        alt: "Shashidhar Naik Portfolio Preview",
      },
    ],
  },

  // ── Icons ─────────────────────────────────────────────────────────────────
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48 32x32 16x16", type: "image/x-icon" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  manifest: "/manifest.json",

  other: {
    "msapplication-TileColor": "#0f172a",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* ── Theme color (Chrome/Android) ── */}
        <meta name="theme-color" content="#0f172a" />
        <meta name="color-scheme" content="dark" />

        {/* ── JSON-LD: Person Schema ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />

        {/* ── JSON-LD: WebSite Schema ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

        {/* ── JSON-LD: ProfilePage Schema ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
        />

        {/* ── JSON-LD: Projects ItemList Schema ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
