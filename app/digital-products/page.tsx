import type { Metadata } from "next";
import DigitalProductsClient from "./DigitalProductsClient";

export const metadata: Metadata = {
  title: "Digital Products — HijiBusy",
  description:
    "Technical e-books, AI engineering guides, developer toolkits, architecture blueprints, and automation resources. Reusable digital products for AI engineers and developers.",
};

export default function DigitalProductsPage() {
  return <DigitalProductsClient />;
}
