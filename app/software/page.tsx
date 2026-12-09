import type { Metadata } from "next";
import SoftwareClient from "./SoftwareClient";

export const metadata: Metadata = {
  title: "Software — HijiBusy",
  description:
    "HijiBusy Micro-SaaS — AI-native software tools for developers, engineers and digital businesses. Products validated by real demand.",
};

export default function SoftwarePage() {
  return <SoftwareClient />;
}
