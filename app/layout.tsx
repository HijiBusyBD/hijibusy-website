import type { Metadata } from "next";
import { Montserrat, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloating from "@/components/WhatsAppFloating";
import { siteConfig } from "@/data/siteData";
import { LanguageProvider } from "@/context/LanguageContext";

// Montserrat — brand typography per HijiBusy Brand Identity Guidelines Board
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
    default: `${siteConfig.name} (${siteConfig.bengaliName}) — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: `HijiBusy (হিজিবিজি) is an integrated Business & Technology Center in Bangladesh — technology retail, IT repair, hands-on digital training (AI, Cloud, Linux, DevOps) and citizen digital services.`,
  keywords: [
    "HijiBusy", "হিজিবিজি", "Bangladesh Technology Center", "Training & Technology Center",
    "Computer Repair Bangladesh", "Laptop Repair Bangladesh", "AI Training Bangladesh",
    "Cloud Computing Course Bangladesh", "DevOps Linux Workshop", "Computer Shop Bangladesh",
    "Mobile Phone Shop Bangladesh", "Citizen Digital Services", "hijibusy.com.bd",
  ],
  authors: [{ name: "HijiBusy Team", url: siteConfig.url }],
  creator: "HijiBusy",
  publisher: "HijiBusy",
  metadataBase: new URL(siteConfig.url),
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.heroSubheadline,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_BD",
    type: "website",
    images: [{ url: "/logo.svg", width: 800, height: 600, alt: `${siteConfig.name} Biz & Tech Center` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.heroSubheadline,
  },
  icons: { icon: "/favicon.svg" },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "ComputerStore"],
      "@id": `${siteConfig.url}/#business`,
      "name": siteConfig.legalName,
      "alternateName": ["HijiBusy", "হিজিবিজি"],
      "description": "Integrated Business & Technology Center in Bangladesh — technology retail, IT repair, digital training and citizen services.",
      "url": siteConfig.url,
      "telephone": siteConfig.phone,
      "email": siteConfig.email,
      "priceRange": "৳৳",
      "image": `${siteConfig.url}/logo.svg`,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Narayanpur Bazar Bus Stand, 1st Floor, Guthia",
        "addressLocality": "Wazirpur",
        "addressRegion": "Barishal",
        "postalCode": "8531",
        "addressCountry": "BD",
      },
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday"], "opens": "09:00", "closes": "21:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Friday"], "opens": "15:00", "closes": "21:00" },
      ],
      "sameAs": [`https://wa.me/${siteConfig.whatsappNumber}`],
    },
    {
      "@type": "EducationalOrganization",
      "@id": `${siteConfig.url}/#training`,
      "name": "HijiBusy Training & Technology Center",
      "alternateName": "হিজিবিজি ট্রেনিং ও প্রযুক্তি কেন্দ্র",
      "url": `${siteConfig.url}/training`,
      "telephone": siteConfig.phone,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Narayanpur Bazar Bus Stand, 1st Floor, Guthia",
        "addressLocality": "Wazirpur",
        "addressRegion": "Barishal",
        "postalCode": "8531",
        "addressCountry": "BD",
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${montserrat.variable} ${hindSiliguri.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }} />
      </head>
      <body className="min-h-screen flex flex-col bg-surface-page antialiased text-ink-dark">
        <LanguageProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-brand-royal focus:text-white focus:font-semibold focus:text-sm focus:shadow-lg"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-grow">{children}</main>
          <Footer />
          <WhatsAppFloating />
        </LanguageProvider>
      </body>
    </html>
  );
}
