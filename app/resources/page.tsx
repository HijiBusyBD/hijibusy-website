import type { Metadata } from "next";
import ResourcesClient from "./ResourcesClient";

export const metadata: Metadata = {
  title: "Resources — HijiBusy",
  description:
    "Technical articles, tutorials, AI engineering guides, automation how-tos, and technology resources. English and Bengali content for AI engineers and developers.",
};

export default function ResourcesPage() {
  return <ResourcesClient />;
}
