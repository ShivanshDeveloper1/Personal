import type { Metadata } from "next";
import { Archivo_Black, Geist, Geist_Mono, Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./context/ThemeContext";
import Footer from "./components/Footer";
import Script from "next/script"; // ✅ Needed for Analytics & Schema
import WhatsAppButton from "./components/common/WhatsAppButton";
import LayoutWrapper from "./components/LayoutWrapper";
import { SITE_URL, safeJsonLd } from "@/lib/site";
import CallButton from "./components/common/CallButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-plus-inter",
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  variable: "--font-archivo-black-font",
  weight: "400",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Shivansh Singh | Freelance Web Developer in India (WebContractor)",
    template: "%s | Shivansh Singh",
  },
  description:
    "Hire Shivansh Singh (WebContractor) — Freelance Web Developer in India specializing in high-performance Next.js, React, and MERN stack websites, SaaS, and business web applications.",
  keywords: [
    "freelance web developer",
    "freelance web developer in India",
    "hire freelance web developer India",
    "website developer for small business",
    "Next.js developer India",
    "React developer portfolio",
    "MERN stack developer",
    "Shivansh Singh web developer",
    "WebContractor",
    "freelance website developer Saharanpur",
    "website banwane ke liye developer",
  ],
  authors: [{ name: "Shivansh Singh", url: SITE_URL }],
  creator: "Shivansh Singh",
  publisher: "Shivansh Singh",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Shivansh Singh — WebContractor",
    title: "Shivansh Singh | Freelance Web Developer in India",
    description:
      "Modern, fast, and SEO-optimized website development for businesses and startups across India and worldwide.",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Shivansh Singh - Freelance Web Developer in India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivansh Singh | Freelance Web Developer in India",
    description:
      "Modern, fast, and SEO-optimized website development for businesses and startups across India and worldwide.",
    creator: "@shivansh_dev",
    images: [`${SITE_URL}/og-image.jpg`],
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
  verification: {
    google: "9eL-WwJ0bTffj0Jc4Ld_p-v9Q0Ww7kZq1x4",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  "name": "Shivansh Singh",
  "alternateName": ["Shivansh", "WebContractor"],
  "url": SITE_URL,
  "image": `${SITE_URL}/hero-image.jpg`,
  "jobTitle": "Freelance Web Developer & Full Stack Engineer",
  "description":
    "Freelance web developer based in Saharanpur, Uttar Pradesh, India, delivering high-performance Next.js, React, and MERN stack websites and web applications for businesses across India and worldwide.",
  "knowsAbout": [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Full Stack Web Development",
    "Search Engine Optimization (SEO)",
    "Performance Optimization",
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Saharanpur",
    "addressRegion": "Uttar Pradesh",
    "addressCountry": "IN",
  },
  "sameAs": [
    "https://github.com/ShivanshSingh25",
    "https://linkedin.com/in/shivansh-singh-web-developer",
    "https://www.instagram.com/shivanshdeveloper",
    "https://x.com/shivansh_dev",
    "https://youtube.com/@shivanshsingh-dev",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta
          name="google-site-verification"
          content="vPZg4f2w5q3J4v9Q0Ww7kZq1x4"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(personSchema),
          }}
        />
      </head>

      <body
        className={`bg-white transition-colors dark:bg-gray-900 dark:text-white ${plusJakarta.variable} ${inter.variable} ${geistSans.variable} ${geistMono.variable} ${archivoBlack.variable}`}
      >
        {/* ✅ 1. Load Google Analytics Library */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-5570D915LB"
        />

        {/* ✅ 2. Configure Google Analytics */}
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-5570D915LB');
          `}
        </Script>

        <ThemeProvider>
          <LayoutWrapper />
          <main className="min-h-screen ">{children}</main>
          <Footer />
          <WhatsAppButton phoneNumber="917618550475" />
          <CallButton phoneNumber="917618550475" />
        </ThemeProvider>
      </body>
    </html>
  );
}
