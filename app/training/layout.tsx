import type { Metadata } from "next";
import { siteConfig } from "@/data/siteData";

export const metadata: Metadata = {
  title: `Training & Technology Center | ${siteConfig.name} (${siteConfig.bengaliName})`,
  description: `Hands-on courses in AI & Generative AI, AWS Cloud, Linux & DevOps, Networking, Computer Fundamentals, and STEM electronics at HijiBusy Training Center, Bangladesh.`,
  alternates: { canonical: `${siteConfig.url}/training` },
  openGraph: {
    title: `Practical IT & AI Training Courses | ${siteConfig.name}`,
    description: `Small-batch, lab-based training in AI, Cloud/AWS, Linux DevOps, Networking, and Computer Fundamentals. Real hardware, real projects — HijiBusy Bangladesh.`,
    url: `${siteConfig.url}/training`,
  },
};

export default function TrainingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
