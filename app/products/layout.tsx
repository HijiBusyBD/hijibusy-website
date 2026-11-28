import type { Metadata } from "next";
import { siteConfig } from "@/data/siteData";

export const metadata: Metadata = {
  title: `Computer & Technology Store | ${siteConfig.name} (${siteConfig.bengaliName})`,
  description: `Browse HijiBusy's curated lineup of laptops, desktops, networking gear, server components, electronic maker kits, and technician tools. All backed by genuine warranties.`,
  alternates: { canonical: `${siteConfig.url}/products` },
  openGraph: {
    title: `Technology Products & Hardware Supplies | ${siteConfig.name}`,
    description: `Laptops, workstations, Wi-Fi 6 routers, NAS storage, dev boards, and repair toolkits — HijiBusy Computer & Technology Store, Bangladesh.`,
    url: `${siteConfig.url}/products`,
  },
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
