import React from "react";
import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import CategoryCards from "@/components/CategoryCards";
import WhyUsSection from "@/components/WhyUsSection";
import TrainingSection from "@/components/TrainingSection";
import ProductShowcase from "@/components/ProductShowcase";
import MissionBanner from "@/components/MissionBanner";
import ContactSection from "@/components/ContactSection";
import { siteConfig } from "@/data/siteData";

export const metadata: Metadata = {
  alternates: { canonical: siteConfig.url },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryCards />
      <WhyUsSection />
      <TrainingSection />
      <ProductShowcase />
      <MissionBanner />
      <ContactSection />
    </>
  );
}
