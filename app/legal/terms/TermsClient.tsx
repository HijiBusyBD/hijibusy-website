"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { siteConfig } from "@/data/siteData";

const LAST_UPDATED = "December 2024";
const EFFECTIVE_DATE = "December 2024";

export default function TermsClient() {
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
            <strong className="text-amber-300">Draft — not yet in effect.</strong> This document is a draft for founder review. It has not been approved and does not constitute a legal agreement. Jurisdiction-specific assumptions are noted in comments. Do not publish until explicitly approved.
          </p>
        </div>

        <h1 className="text-3xl font-bold text-white mb-2">Terms of Service</h1>
        <p className="text-sm text-gray-500 mb-10">
          Last updated: {LAST_UPDATED} · Effective: {EFFECTIVE_DATE}
        </p>

        <div className="prose prose-invert prose-sm max-w-none text-gray-300 space-y-8">

          <section>
            <h2 className="text-lg font-bold text-white mb-3">1. Who we are</h2>
            <p>
              <strong>HijiBusy Biz & Tech Center</strong> ("<strong>HijiBusy</strong>", "<strong>Company</strong>", "<strong>we</strong>", "<strong>our</strong>") operates the website at{" "}
              <a href="https://hijibusy.com.bd" className="text-blue-400 hover:text-blue-300">hijibusy.com.bd</a> and
              provides digital products, educational content and related services.
            </p>
            <p className="mt-2 text-gray-400">
              HijiBusy Biz & Tech Center is a business registered in Bangladesh.
            </p>
            <p className="text-xs text-gray-500 mt-2 italic">
              [Founder note: Insert the applicable legal form (e.g. sole proprietorship / partnership / limited company) and the registration or trade licence number once confirmed with the relevant Bangladesh authority (RJSC for companies, local City Corporation / municipality for trade licences). Do not publish until this is verified.]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">2. Acceptance</h2>
            <p>
              By accessing or using this website or purchasing any product, you agree to these Terms. If you do not agree, do not use our services.
              These Terms apply to all visitors, customers and users of the website.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">3. Products and services</h2>
            <p>
              HijiBusy offers digital products (automation workflows, templates, guides, toolkits), educational programs and courses, and related digital resources.
              All products are delivered digitally. No physical goods are shipped.
            </p>
            <p>
              Products described as "<strong>in development</strong>", "<strong>coming soon</strong>" or "<strong>planned</strong>" are not yet available for purchase.
              We do not accept payment for unavailable products except through an explicit pre-order or waitlist arrangement where terms are stated at the point of registration.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">4. Accounts</h2>
            <p>
              Certain features may require an account. You are responsible for maintaining the confidentiality of your credentials and for all activity under your account.
              You must provide accurate information when creating an account.
            </p>
            <p>
              We reserve the right to suspend or terminate accounts that violate these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">5. Payments and billing</h2>
            <p>
              Prices are displayed in USD or BDT as indicated. Payment is processed through our designated payment provider. We do not store payment card details on our servers.
            </p>
            <p>
              All sales are subject to applicable taxes. For customers in Bangladesh, applicable VAT or service charges may apply.
            </p>
            {/* LEGAL NOTE: Confirm applicable tax obligations for Bangladesh-based digital goods sales
                and cross-border digital service sales before publication. */}
            <p className="text-xs text-gray-500 mt-2 italic">
              [Founder note: Confirm applicable tax treatment with an accountant before publication.]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">6. Refunds</h2>
            <p>
              Refunds are governed by our{" "}
              <Link href="/legal/refund" className="text-blue-400 hover:text-blue-300">Refund Policy</Link>.
              Due to the digital nature of our products, refunds are limited. Please read the Refund Policy before purchasing.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">7. Intellectual property</h2>
            <p>
              All content on this website — including text, code, workflows, templates, graphics, course materials and documentation — is owned by HijiBusy or its licensors and is protected by applicable copyright and intellectual property law.
            </p>
            <p>
              Purchased digital products are licensed to you under the terms stated in the{" "}
              <Link href="/legal/license" className="text-blue-400 hover:text-blue-300">Digital Product License</Link>.
              You may not resell, redistribute or sublicense any purchased product without written permission.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">8. Acceptable use</h2>
            <p>You agree not to:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 mt-2">
              <li>Use our services for unlawful purposes</li>
              <li>Attempt to gain unauthorised access to our systems</li>
              <li>Reverse-engineer, decompile or extract source materials beyond what is explicitly permitted</li>
              <li>Resell, redistribute or sublicense purchased digital products</li>
              <li>Misrepresent your identity or affiliation</li>
              <li>Use automated tools to scrape or harvest our content at scale</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">9. Educational content — accuracy and currency</h2>
            <p>
              AI engineering, automation and technology evolve rapidly. While we aim to keep course and product content current, we do not warrant that all information is complete, accurate or up to date at any given time.
            </p>
            <p>
              Certificates issued by HijiBusy are certificates of <strong>course completion</strong> only.
              They do not constitute professional certification, accreditation or any representation of employment eligibility.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">10. Disclaimer of warranties</h2>
            <p>
              Our services are provided "<strong>as is</strong>" and "<strong>as available</strong>" without warranties of any kind, express or implied, including but not limited to merchantability, fitness for a particular purpose, or non-infringement.
            </p>
            <p>
              We do not warrant that our website will be uninterrupted, error-free or free of viruses.
              Workflow and automation products are provided as starting points; they require configuration for your specific environment and we do not guarantee outcomes.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">11. Limitation of liability</h2>
            <p>
              To the maximum extent permitted by applicable law, HijiBusy shall not be liable for any indirect, incidental, special, consequential or punitive damages arising from your use of our services or products, even if we have been advised of the possibility of such damages.
            </p>
            <p>
              Our total liability for any claim arising from these Terms or your use of our services shall not exceed the amount you paid to us in the twelve months preceding the claim.
            </p>
            {/* LEGAL NOTE: Bangladesh consumer protection law may limit liability disclaimers.
                Review with local counsel before publication. */}
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">12. Privacy</h2>
            <p>
              Your use of our services is also governed by our{" "}
              <Link href="/legal/privacy" className="text-blue-400 hover:text-blue-300">Privacy Policy</Link>,
              which is incorporated into these Terms by reference.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">13. Third-party services</h2>
            <p>
              Our website and products may integrate with or reference third-party services (OpenAI, Anthropic, n8n, AWS, Google, etc.).
              These are independent companies with their own terms and pricing. We are not responsible for their products, services or pricing changes.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">14. Changes to these Terms</h2>
            <p>
              We may update these Terms from time to time. Material changes will be communicated via email or a notice on the website at least 14 days before they take effect.
              Continued use of our services after the effective date constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">15. Governing law</h2>
            <p>
              These Terms are governed by the laws of Bangladesh. Any disputes shall be subject to the exclusive jurisdiction of the courts of Bangladesh.
            </p>
            {/* LEGAL NOTE: Cross-border customers (international) may have consumer rights under their own jurisdiction.
                Consider an international customer addendum or arbitration clause. */}
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">16. Contact</h2>
            <p>
              Questions about these Terms may be directed to:{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-blue-400 hover:text-blue-300">
                {siteConfig.email}
              </a>
            </p>
          </section>

        </div>

        {/* Legal nav */}
        <div className="mt-14 pt-8 border-t border-gray-800 flex flex-wrap gap-4 text-sm">
          <Link href="/legal/privacy" className="text-blue-400 hover:text-blue-300">Privacy Policy</Link>
          <Link href="/legal/refund" className="text-blue-400 hover:text-blue-300">Refund Policy</Link>
          <Link href="/legal/license" className="text-blue-400 hover:text-blue-300">Digital Product License</Link>
        </div>
      </div>
    </div>
  );
}
