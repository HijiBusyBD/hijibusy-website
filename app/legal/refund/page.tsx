import type { Metadata } from "next";
import RefundClient from "./RefundClient";

export const metadata: Metadata = {
  title: "Refund Policy — HijiBusy",
  description:
    "HijiBusy refund and cancellation policy for digital products and Academy courses.",
};

export default function RefundPage() {
  return <RefundClient />;
}
