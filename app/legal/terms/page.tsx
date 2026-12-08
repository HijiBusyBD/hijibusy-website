import type { Metadata } from "next";
import TermsClient from "./TermsClient";

export const metadata: Metadata = {
  title: "Terms of Service — HijiBusy",
  description:
    "Terms of Service for HijiBusy digital products, Academy courses and website use.",
};

export default function TermsPage() {
  return <TermsClient />;
}
