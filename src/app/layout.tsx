import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/providers/theme-provider";
import SmoothScroll from "@/components/providers/smooth-scroll";
import PageTransition from "@/components/providers/page-transition";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Analytics from "@/lib/analytics";
import { personalInfo, projects } from "@/data/portfolio";
import "./globals.css";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fontDisplay = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://bilalelhamri.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${personalInfo.name} | ${personalInfo.title}`,
    template: `%s | ${personalInfo.name}`,
  },
  description: personalInfo.summary,
  keywords: [
    personalInfo.name,
    "Développeur Full-Stack",
    "Full Stack Developer",
    "Portfolio",
    "PHP",
    "JavaScript",
    "MySQL",
    "React",
    "Next.js",
    "Larache",
    "Maroc",
  ],
  authors: [
    {
      name: personalInfo.name,
      url: personalInfo.github,
    },
  ],
  creator: personalInfo.name,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: baseUrl,
    title: `${personalInfo.name} | ${personalInfo.title}`,
    description: personalInfo.summary,
    siteName: `${personalInfo.name} — Portfolio`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${personalInfo.name} — ${personalInfo.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} | ${personalInfo.title}`,
    description: personalInfo.summary,
    images: ["/og-image.png"],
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
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: baseUrl,
  },
  category: "portfolio",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sameAs = [personalInfo.github, personalInfo.linkedin, personalInfo.twitter].filter(
    Boolean
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.name,
    jobTitle: personalInfo.title,
    email: personalInfo.email,
    telephone: personalInfo.phone,
    address: personalInfo.location,
    url: baseUrl,
    sameAs,
    knowsAbout: projects.map((p) => p.title),
  };

  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable}`}
    >
      <body className="relative min-h-screen bg-background text-foreground overflow-x-clip">
        <script
          id="ld-json"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Analytics />
          <Toaster
            position="top-right"
            toastOptions={{
              className:
                "!bg-surface !border !border-border !text-foreground !shadow-xl !backdrop-blur-xl",
            }}
          />
          <SmoothScroll>
            <PageTransition>
              <div className="relative flex min-h-screen flex-col">
                <Navbar />
                <main className="flex-1 relative">{children}</main>
                <Footer />
              </div>
            </PageTransition>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
