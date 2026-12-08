"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { siteConfig } from "@/data/siteData";

const LAST_UPDATED = "December 2024";

export default function RefundClient() {
  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-gray-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-blue-400 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            HijiBusy
          </Link>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Draft notice */}
        <div className="flex items-start gap-3 bg-amber-500/5 border border-amber-500/20 rounded-xl px-5 py-4 mb-10">
          <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-amber-200/80 leading-relaxed">
            <strong className="text-amber-300">Draft — not yet in effect.</strong> This document is a draft for founder review. It has not been approved. The refund window and eligibility criteria should be reviewed against consumer protection obligations in Bangladesh and international jurisdictions before publication.
          </p>
        </div>

        <h1 className="text-3xl font-bold text-white mb-2">Refund Policy</h1>
        <p className="text-sm text-gray-500 mb-10">Last updated: {LAST_UPDATED}</p>

        <div className="prose prose-invert prose-sm max-w-none text-gray-300 space-y-8">

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Our approach</h2>
            <p>
              HijiBusy sells digital products and educational content. Because digital files are delivered immediately on purchase and cannot be "returned" in the traditional sense, our refund policy is intentionally limited — but we stand behind the quality of what we sell.
            </p>
            <p>
              If a product does not work as described, is materially defective, or was purchased in error before download, we will work with you to resolve the issue.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Digital products (Automation Lab, Digital Foundry)</h2>

            <h3 className="text-base font-semibold text-gray-200 mt-5 mb-2">Eligible for a refund</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>The product is materially different from its description on the product page</li>
              <li>The product files are corrupt, incomplete or inaccessible and we are unable to resolve the issue within 5 business days</li>
              <li>You purchased the product in error and have not yet downloaded or accessed the files</li>
            </ul>

            <h3 className="text-base font-semibold text-gray-200 mt-5 mb-2">Not eligible for a refund</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>You have downloaded or accessed the files</li>
              <li>You changed your mind after purchase</li>
              <li>The product requires configuration that you have not attempted (refer to documentation first)</li>
              <li>You purchased the wrong product and have already downloaded it</li>
              <li>You do not have the technical environment required (requirements are stated on the product page)</li>
            </ul>

            <h3 className="text-base font-semibold text-gray-200 mt-5 mb-2">Time limit</h3>
            <p>
              Refund requests must be submitted within <strong>7 days</strong> of the original purchase date.
            </p>
            {/* LEGAL NOTE: Some jurisdictions grant consumers a statutory 14-day cooling-off right for digital goods
                not yet accessed. The EU/UK Consumer Rights Directive applies to EU/UK customers.
                Bangladesh consumer protection law should be reviewed. Consider whether a 14-day window is safer. */}
            <p className="text-xs text-gray-500 mt-2 italic">
              [Founder note: Consider extending to 14 days if EU/UK customers are targeted, to meet statutory rights.]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Academy courses</h2>

            <h3 className="text-base font-semibold text-gray-200 mt-5 mb-2">Before course access is granted</h3>
            <p>
              If you paid for a course but access has not yet been granted (e.g. a pre-launch enrollment), you may cancel and receive a full refund within 14 days of payment.
            </p>

            <h3 className="text-base font-semibold text-gray-200 mt-5 mb-2">After course access is granted</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>If you have not started the course: refund within 7 days of access being granted</li>
              <li>If you have completed less than 20% of the course: refund within 14 days of purchase, at our discretion</li>
              <li>If you have completed 20% or more: no refund, unless the course has a material defect</li>
            </ul>
            <p className="text-xs text-gray-500 mt-2 italic">
              [Founder note: The 20% threshold is a draft suggestion. Adjust based on what you can track in the LMS once it is built.]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Subscriptions and memberships</h2>
            <p>
              Subscription and membership products are not currently offered. This section will be updated when such products launch.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">How to request a refund</h2>
            <ol className="list-decimal list-inside space-y-2 text-gray-400">
              <li>
                Email{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-blue-400 hover:text-blue-300">
                  {siteConfig.email}
                </a>{" "}
                with the subject line: <strong className="text-gray-300">Refund Request — [Order ID]</strong>
              </li>
              <li>Include your order ID, the product name, and the reason for the request</li>
              <li>We will acknowledge your request within 2 business days</li>
              <li>If approved, the refund will be processed via the original payment method within 5–10 business days</li>
            </ol>
            <p className="mt-3">
              Processing times depend on your payment provider. Bank transfer refunds to Bangladesh accounts may take longer than card refunds.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Chargebacks</h2>
            <p>
              If you initiate a chargeback or payment dispute without first contacting us, we reserve the right to dispute the chargeback and to suspend access to purchased products during the dispute period.
              We encourage you to contact us first — we respond quickly and aim to resolve issues directly.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Contact</h2>
            <p>
              Refund enquiries:{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-blue-400 hover:text-blue-300">
                {siteConfig.email}
              </a>
            </p>
          </section>

        </div>

        {/* Legal nav */}
        <div className="mt-14 pt-8 border-t border-gray-800 flex flex-wrap gap-4 text-sm">
          <Link href="/legal/terms" className="text-blue-400 hover:text-blue-300">Terms of Service</Link>
          <Link href="/legal/privacy" className="text-blue-400 hover:text-blue-300">Privacy Policy</Link>
          <Link href="/legal/license" className="text-blue-400 hover:text-blue-300">Digital Product License</Link>
        </div>
      </div>
    </div>
  );
}
