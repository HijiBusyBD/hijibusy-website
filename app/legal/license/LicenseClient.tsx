"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { siteConfig } from "@/data/siteData";

const LAST_UPDATED = "December 2024";

export default function LicenseClient() {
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
            <strong className="text-amber-300">Draft — not yet in effect.</strong> This document is a draft for founder review. It has not been approved. The scope of the Personal License vs Team License distinction should be confirmed before publication.
          </p>
        </div>

        <h1 className="text-3xl font-bold text-white mb-2">Digital Product License</h1>
        <p className="text-sm text-gray-500 mb-10">Last updated: {LAST_UPDATED}</p>

        <div className="prose prose-invert prose-sm max-w-none text-gray-300 space-y-8">

          <section>
            <h2 className="text-lg font-bold text-white mb-3">About this license</h2>
            <p>
              When you purchase a digital product from HijiBusy (including automation workflow packs, agent templates, MCP server kits, guides, blueprints and toolkits), you are purchasing a <strong>limited, non-exclusive license</strong> to use the product, not ownership of the intellectual property.
            </p>
            <p>
              This license governs what you may and may not do with the files you receive. By purchasing and downloading a product, you agree to these terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Personal License — what is included</h2>
            <p className="text-sm text-gray-500 mb-4">The Personal License is the default license for all single-user purchases.</p>

            <div className="space-y-2">
              {[
                "Use the product in your own projects (personal, freelance or commercial)",
                "Modify and adapt the product for your own use",
                "Deploy workflows in your own or your employer's environment",
                "Use the product to deliver services to your own clients as part of a broader solution you provide",
                "Create derivative works for internal use",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 bg-emerald-950/20 border border-emerald-500/15 rounded-xl px-4 py-3">
                  <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Personal License — what is not permitted</h2>

            <div className="space-y-2">
              {[
                "Resell, redistribute, sublicense or give away the product files themselves",
                "Include the product files in a product bundle you sell or distribute",
                "Share access credentials or download links with others",
                "Publish the product's source files (workflow JSON, code) publicly (e.g. on GitHub) in a form that substitutes for purchasing",
                "Represent the product as your own original work when distributing",
                "Use the product to build a competing product that is substantially derived from it",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 bg-red-950/20 border border-red-500/15 rounded-xl px-4 py-3">
                  <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Team License</h2>
            <p>
              A Team License permits multiple members of the same organisation to use the product internally. If you need a team license, contact us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-blue-400 hover:text-blue-300">
                {siteConfig.email}
              </a>{" "}
              to discuss pricing.
            </p>
            <p className="text-xs text-gray-500 mt-2 italic">
              [Founder note: Decide whether team licensing will be a multiplied personal license price (e.g. 5× for teams up to 10) or negotiated per-enquiry before publication.]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Academy course content</h2>
            <p>
              Course materials (video lessons, written guides, code examples, project files) provided as part of an Academy course are licensed for personal educational use only.
              You may not:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 mt-2">
              <li>Record, re-host or redistribute course video content</li>
              <li>Share access credentials with others</li>
              <li>Use course materials to deliver training to others without a written agreement with HijiBusy</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Attribution</h2>
            <p>
              Attribution is not required when you use purchased products in your own work. If you publicly discuss or write about a HijiBusy product, attribution is appreciated but not mandatory.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Warranty disclaimer</h2>
            <p>
              Products are provided "as is". HijiBusy makes no warranty that products will work in every environment, integrate with every version of a third-party tool, or meet every use case.
              Products include documentation to help you configure and troubleshoot — please follow the documentation before requesting support.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">License termination</h2>
            <p>
              This license terminates automatically if you breach any of its terms.
              Upon termination, you must delete all copies of the product files in your possession.
              HijiBusy reserves the right to take appropriate legal action for material license violations.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Questions</h2>
            <p>
              Licensing enquiries:{" "}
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
          <Link href="/legal/refund" className="text-blue-400 hover:text-blue-300">Refund Policy</Link>
        </div>
      </div>
    </div>
  );
}
