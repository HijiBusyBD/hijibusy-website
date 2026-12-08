"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { siteConfig } from "@/data/siteData";

const LAST_UPDATED = "December 2024";

export default function PrivacyClient() {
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
            <strong className="text-amber-300">Draft — not yet in effect.</strong> This document is a draft for founder review and has not been approved. Jurisdiction-specific assumptions are noted inline. Do not publish until explicitly approved.
          </p>
        </div>

        <h1 className="text-3xl font-bold text-white mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-10">Last updated: {LAST_UPDATED}</p>

        <div className="prose prose-invert prose-sm max-w-none text-gray-300 space-y-8">

          <section>
            <h2 className="text-lg font-bold text-white mb-3">1. Overview</h2>
            <p>
              HijiBusy ("<strong>we</strong>", "<strong>our</strong>") is committed to protecting the privacy of our visitors and customers.
              This Privacy Policy explains what personal data we collect, how we use it, and your rights regarding it.
            </p>
            <p>
              This policy applies to the website at{" "}
              <a href="https://hijibusy.com.bd" className="text-blue-400 hover:text-blue-300">hijibusy.com.bd</a> and
              all associated services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">2. Data we collect</h2>

            <h3 className="text-base font-semibold text-gray-200 mt-5 mb-2">2.1 Data you provide directly</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Name and email address (when registering, enrolling, or joining a waitlist)</li>
              <li>Message content (when you contact us via our contact form or WhatsApp)</li>
              <li>Payment information (processed by our payment provider — we do not store card details)</li>
              <li>Account credentials (email and hashed password)</li>
            </ul>

            <h3 className="text-base font-semibold text-gray-200 mt-5 mb-2">2.2 Data collected automatically</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>IP address and approximate geographic location</li>
              <li>Browser type and version</li>
              <li>Pages visited and time spent</li>
              <li>Referring URL</li>
              <li>Device type</li>
            </ul>
            <p className="text-xs text-gray-500 mt-2 italic">
              [Founder note: Specify which analytics tool is in use (e.g. Cloudflare Web Analytics, Plausible, Google Analytics). Each has different data-collection implications.]
            </p>

            <h3 className="text-base font-semibold text-gray-200 mt-5 mb-2">2.3 Cookies and similar technologies</h3>
            <p>
              We use cookies and similar technologies for session management, security and analytics.
              We do not use third-party advertising cookies.
            </p>
            <p className="text-xs text-gray-500 mt-2 italic">
              [Founder note: If a cookie consent banner is added, update this section accordingly.]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">3. How we use your data</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>To create and manage your account</li>
              <li>To process orders and deliver purchased products</li>
              <li>To send transactional emails (order confirmation, delivery, receipt)</li>
              <li>To respond to your enquiries and support requests</li>
              <li>To send product and course update notifications (you may opt out at any time)</li>
              <li>To improve our website and services through aggregated analytics</li>
              <li>To comply with legal obligations</li>
            </ul>
            <p className="mt-3">
              We do not sell your personal data to third parties. We do not use your data for automated profiling or targeted advertising.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">4. Legal basis for processing</h2>
            <p>
              We process personal data on the following legal bases:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 mt-2">
              <li><strong className="text-gray-300">Contract:</strong> To fulfil our obligations when you purchase a product or enrol in a course</li>
              <li><strong className="text-gray-300">Legitimate interests:</strong> To improve our services and prevent fraud</li>
              <li><strong className="text-gray-300">Consent:</strong> For marketing communications, which you may withdraw at any time</li>
              <li><strong className="text-gray-300">Legal obligation:</strong> Where required by applicable law</li>
            </ul>
            {/* LEGAL NOTE: GDPR applies to EU visitors. Bangladesh's Digital Security Act and Personal Data Protection
                Act (draft) may also apply. Confirm applicability with legal counsel. */}
            <p className="text-xs text-gray-500 mt-2 italic">
              [Founder note: If EU customers are targeted, full GDPR compliance (DPA, lawful basis documentation, data subject rights) is required.]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">5. Data sharing</h2>
            <p>We may share your data with:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 mt-2">
              <li><strong className="text-gray-300">Payment processors</strong> — to complete transactions (they process payment data under their own privacy policies)</li>
              <li><strong className="text-gray-300">Email service providers</strong> — to send transactional and notification emails</li>
              <li><strong className="text-gray-300">Cloud infrastructure providers</strong> — to host the website and store data securely</li>
              <li><strong className="text-gray-300">Analytics providers</strong> — aggregated, anonymised usage data only</li>
            </ul>
            <p className="mt-3">
              We require all third-party processors to maintain appropriate security standards and to process data only as instructed.
            </p>
            <p className="text-xs text-gray-500 mt-2 italic">
              [Founder note: List specific third-party vendors (e.g. Cloudflare, Resend/Postmark, Supabase) once they are confirmed.]
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">6. Data retention</h2>
            <p>
              We retain your data for as long as your account is active or as needed to provide our services.
              Order and transaction records are retained for 7 years for accounting and legal compliance purposes.
              You may request deletion of your account and associated data; legal retention requirements may prevent complete deletion of transaction records.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">7. Your rights</h2>
            <p>Depending on your location, you may have the right to:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 mt-2">
              <li>Access the personal data we hold about you</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data ("right to be forgotten")</li>
              <li>Object to or restrict certain processing</li>
              <li>Receive your data in a portable format</li>
              <li>Withdraw consent for marketing communications at any time</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, contact us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-blue-400 hover:text-blue-300">
                {siteConfig.email}
              </a>. We will respond within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">8. Security</h2>
            <p>
              We implement appropriate technical and organisational measures to protect your personal data from unauthorised access, disclosure, alteration or destruction.
              These include HTTPS encryption, access controls, and regular security reviews.
            </p>
            <p>
              No data transmission over the internet is completely secure. While we take reasonable precautions, we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">9. International data transfers</h2>
            <p>
              Our infrastructure may store data in cloud regions outside Bangladesh. Where data is transferred internationally, we ensure appropriate safeguards are in place.
            </p>
            {/* LEGAL NOTE: If EU customers are served, Standard Contractual Clauses or equivalent mechanisms
                may be required for transfers from EU to non-adequate countries. */}
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">10. Children's privacy</h2>
            <p>
              Our services are intended for users aged 16 and over. We do not knowingly collect personal data from children under 16.
              If you believe a child under 16 has provided data to us, contact us and we will delete it promptly.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">11. Changes to this policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Material changes will be communicated via email or a prominent notice on our website.
              The "Last updated" date at the top reflects when changes were last made.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">12. Contact</h2>
            <p>
              Privacy-related enquiries:{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-blue-400 hover:text-blue-300">
                {siteConfig.email}
              </a>
            </p>
          </section>

        </div>

        {/* Legal nav */}
        <div className="mt-14 pt-8 border-t border-gray-800 flex flex-wrap gap-4 text-sm">
          <Link href="/legal/terms" className="text-blue-400 hover:text-blue-300">Terms of Service</Link>
          <Link href="/legal/refund" className="text-blue-400 hover:text-blue-300">Refund Policy</Link>
          <Link href="/legal/license" className="text-blue-400 hover:text-blue-300">Digital Product License</Link>
        </div>
      </div>
    </div>
  );
}
