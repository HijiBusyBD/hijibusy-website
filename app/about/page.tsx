import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About — HijiBusy",
  description:
    "HijiBusy is an AI-native digital product and technology education company. Learn AI engineering, build intelligent systems, and automate everything.",
};

export default function AboutPage() {
  return <AboutClient />;
}
