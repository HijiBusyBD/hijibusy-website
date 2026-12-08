import type { Metadata } from "next";
import { Montserrat, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/data/siteData";
import { LanguageProvider } from "@/context/LanguageContext";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["latin", "bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `HijiBusy — AI Engineering Academy & Digital Products`,
    template: `%s | HijiBusy`,
  },
  description:
    "HijiBusy is an AI-native education and digital product company — practical AI engineering, intelligent automation, agentic AI, LLM & RAG courses, and digital tools.",
  keywords: [
    "HijiBusy", "হিজিবিজি", "AI Engineering Course", "Agentic AI",
    "LangGraph", "RAG Engineering", "n8n Automation", "LLM Engineering",
    "MCP", "AI Infrastructure", "AI Academy Bangladesh", "hijibusy.com.bd",
  ],
  authors: [{ name: "HijiBusy", url: siteConfig.url }],
  creator: "HijiBusy",
  publisher: "HijiBusy",
  metadataBase: new URL(siteConfig.url),
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title: "HijiBusy — AI Engineering Academy & Digital Products",
    description:
      "Learn AI engineering, build intelligent systems, and automate everything. Practical courses on agentic AI, RAG, LLMs, automation, and AI infrastructure.",
    url: siteConfig.url,
    siteName: "HijiBusy",
    locale: "en_BD",
    type: "website",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "HijiBusy — Practical AI Engineering Products & Education" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HijiBusy — Practical AI Engineering Products & Education",
    description: "Build. Learn. Automate. Grow. — practical AI engineering products and self-paced education.",
  },
  icons: { icon: "/favicon.svg" },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": `${siteConfig.url}/#organization`,
  name: "HijiBusy",
  alternateName: ["HijiBusy", "হিজিবিজি"],
  description:
    "AI-native digital product and technology education company offering practical AI engineering, intelligent automation, and advanced technical education.",
  url: siteConfig.url,
  email: siteConfig.email,
  image: `${siteConfig.url}/logo.svg`,
  sameAs: [`https://wa.me/${siteConfig.whatsappNumber}`, siteConfig.github],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${montserrat.variable} ${hindSiliguri.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-gray-950 antialiased text-gray-100">
        <LanguageProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:font-semibold focus:text-sm focus:shadow-lg"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-grow">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
