import type { Metadata } from "next";
import LicenseClient from "./LicenseClient";

export const metadata: Metadata = {
  title: "Digital Product License — HijiBusy",
  description:
    "License terms for HijiBusy digital products — what you can and cannot do with purchased files.",
};

export default function LicensePage() {
  return <LicenseClient />;
}
