import type { Metadata } from "next";
import { siteConfig } from "@/data/siteData";

export const metadata: Metadata = {
  title: `Sales & Service Center | ${siteConfig.name} (${siteConfig.bengaliName})`,
  description: `HijiBusy (হিজিবিজি) offers professional computer repair, chip-level motherboard diagnostics, laptop screen replacements, OS installations, networking setup, and printer servicing in Bangladesh.`,
  alternates: { canonical: `${siteConfig.url}/services` },
  openGraph: {
    title: `Professional IT Services & Computer Repair | ${siteConfig.name}`,
    description: `Chip-level laptop repair, OS setup, LAN networking, printer servicing and more. Transparent pricing with warranty — HijiBusy Bangladesh.`,
    url: `${siteConfig.url}/services`,
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
