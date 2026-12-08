"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import {
  ArrowLeft, Workflow, FileText, Shield, MessageSquare,
  CheckCircle, ChevronDown, ChevronUp, Package, Clock, AlertTriangle,
} from "lucide-react";

const workflows = [
  {
    id: "email-triage",
    name: "AI Email Triage",
    bengaliName: "AI ইমেইল ট্রিয়াজ",
    description: "Automatically reads incoming emails, classifies intent using an LLM, scores priority, routes to the right channel, and drafts a reply for human review. No email is sent automatically.",
    bengaliDescription: "স্বয়ংক্রিয়ভাবে ইনকামিং ইমেইল পড়ে, LLM দিয়ে উদ্দেশ্য শ্রেণীবদ্ধ করে, অগ্রাধিকার স্কোর করে, সঠিক চ্যানেলে রুট করে এবং মানব পর্যালোচনার জন্য একটি উত্তর তৈরি করে।",
    tech: ["n8n", "OpenAI / Anthropic", "Gmail or IMAP"],
    steps: [
      "Trigger on new email via Gmail node or IMAP",
      "Extract subject, sender, body text",
      "Classify intent with structured LLM prompt (support / sales / general / spam)",
      "Score priority (1–3) based on content signals",
      "Route to Slack channel or webhook by category",
      "Draft reply via LLM, store for human approval",
      "Log full record to Google Sheets or Airtable",
    ],
    featured: true,
  },
  {
    id: "ai-research",
    name: "AI Research Automation",
    bengaliName: "AI রিসার্চ অটোমেশন",
    description: "Takes a research topic as input, searches multiple sources, retrieves and summarises content, then produces a structured report with citations. Designed for recurring research tasks.",
    bengaliDescription: "একটি রিসার্চ বিষয় ইনপুট হিসেবে নেয়, একাধিক সোর্স সার্চ করে, কন্টেন্ট রিট্রিভ ও সারসংক্ষেপ করে, তারপর উদ্ধৃতি সহ একটি কাঠামোবদ্ধ রিপোর্ট তৈরি করে।",
    tech: ["n8n", "OpenAI", "HTTP Request nodes"],
    steps: [
      "Accept topic via webhook or scheduled trigger",
      "Search using configured search API",
      "Fetch and extract text from top results",
      "Summarise each source with LLM",
      "Synthesise into structured report with citations",
      "Deliver via email, Slack, or save to Notion/Drive",
    ],
    featured: false,
  },
  {
    id: "doc-extraction",
    name: "Document Extraction & Summarisation",
    bengaliName: "ডকুমেন্ট এক্সট্রাকশন ও সারসংক্ষেপ",
    description: "Accepts PDF or text documents, extracts structured data using an LLM with a defined schema, and produces a JSON output plus a plain-language summary.",
    bengaliDescription: "PDF বা টেক্সট ডকুমেন্ট গ্রহণ করে, একটি নির্ধারিত স্কিমা সহ LLM ব্যবহার করে কাঠামোবদ্ধ ডেটা এক্সট্র্যাক্ট করে এবং JSON আউটপুট ও সাধারণ ভাষার সারসংক্ষেপ তৈরি করে।",
    tech: ["n8n", "OpenAI", "PDF / file nodes"],
    steps: [
      "Accept document via email attachment, webhook or file watch",
      "Extract text content (PDF parser or OCR fallback)",
      "Run structured extraction prompt against defined JSON schema",
      "Validate output against schema",
      "Generate plain-language summary",
      "Store results and trigger downstream workflow",
    ],
    featured: false,
  },
];

const faqs = [
  {
    q: "Do I need to know how to code?",
    a: "No. All workflows are built in n8n's visual editor. You need to understand how to configure nodes, set environment variables, and read the included documentation — no programming required for the core workflows.",
  },
  {
    q: "What is included in the kit?",
    a: "Workflow JSON export files (importable into n8n), a setup and installation guide, environment variable reference, API credential setup instructions, error handling notes, security and privacy guidance, a versioned changelog, and troubleshooting guidance.",
  },
  {
    q: "Which version of n8n do these workflows support?",
    a: "The kit targets n8n 1.x (self-hosted or cloud). Minimum version requirements are documented per workflow. The kit is tested against the documented versions — if you use a significantly older or newer version, minor adjustments may be needed.",
  },
  {
    q: "What LLM providers are supported?",
    a: "The workflows are configured for OpenAI by default and include notes for switching to Anthropic or other OpenAI-compatible APIs. API costs are your own — the kit does not include API credits.",
  },
  {
    q: "Can I modify the workflows for my own use?",
    a: "Yes. The included license permits modification and use in your own projects. Redistribution and resale of the workflow files themselves is not permitted.",
  },
  {
    q: "Is there a support channel?",
    a: "Support is provided via email and WhatsApp for setup questions covered in the documentation. The kit is designed to be independently installable — if you can follow the documentation, you should not need hands-on help.",
  },
];

export default function StarterKitClient() {
  const { t, isBengali } = useLanguage();
  const bn = isBengali ? "font-bengali" : "";
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ email: "", note: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `HijiBusy Automation Starter Kit — Waitlist\n\nEmail: ${form.email}\nNote: ${form.note}`
    );
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${text}`, "_blank");
    setSubmitted(true);
  };

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">

      {/* Breadcrumb */}
      <div className="border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/automation"
            className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("Automation Lab", "অটোমেশন ল্যাব")}
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="py-14 border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold">
              <Workflow className="w-3.5 h-3.5" />
              {t("Automation Lab", "অটোমেশন ল্যাব")}
            </span>
            <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
              {t("In Development — Join Waitlist", "তৈরি হচ্ছে — ওয়েটলিস্টে যোগ দিন")}
            </span>
          </div>

          <h1 className={`text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight ${bn}`}>
            {t("HijiBusy AI Automation Starter Kit", "হিজিবিজি AI অটোমেশন স্টার্টার কিট")}
          </h1>

          <p className={`text-lg text-gray-400 leading-relaxed mb-8 max-w-2xl ${bn}`}>
            {t(
              "A practical collection of tested n8n automation workflows for AI-powered business tasks — email triage, research automation, and document extraction. Independently installable. Fully documented.",
              "AI-চালিত বিজনেস টাস্কের জন্য পরীক্ষিত n8n অটোমেশন ওয়ার্কফ্লোর একটি ব্যবহারিক সংগ্রহ — ইমেইল ট্রিয়াজ, রিসার্চ অটোমেশন এবং ডকুমেন্ট এক্সট্রাকশন। স্বাধীনভাবে ইনস্টলযোগ্য। সম্পূর্ণ ডকুমেন্টেড।"
            )}
          </p>

          {/* What's included strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {[
              { icon: Workflow, label: t("3 n8n workflows", "৩টি n8n ওয়ার্কফ্লো") },
              { icon: FileText, label: t("Full documentation", "সম্পূর্ণ ডকুমেন্টেশন") },
              { icon: Shield, label: t("Security guidance", "সিকিউরিটি গাইডলাইন") },
              { icon: Package, label: t("Version changelog", "ভার্সন চেঞ্জলগ") },
            ].map((f) => (
              <div key={f.label} className="flex items-center gap-2 bg-gray-900 border border-gray-800 rounded-xl px-4 py-3">
                <f.icon className="w-4 h-4 text-orange-400 flex-shrink-0" />
                <span className={`text-xs text-gray-300 ${bn}`}>{f.label}</span>
              </div>
            ))}
          </div>

          {/* Problem statement */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-2xl">
            <h2 className={`text-sm font-semibold text-gray-200 mb-3 ${bn}`}>
              {t("Problem this solves", "এটি যে সমস্যা সমাধান করে")}
            </h2>
            <p className={`text-sm text-gray-400 leading-relaxed ${bn}`}>
              {t(
                "Setting up n8n AI workflows from scratch takes hours of research, debugging and iteration. This kit gives you working, documented starting points — so you spend your time adapting to your use case, not figuring out why a node is broken.",
                "স্ক্র্যাচ থেকে n8n AI ওয়ার্কফ্লো সেটআপ করতে ঘণ্টার পর ঘণ্টা গবেষণা, ডিবাগিং এবং পুনরাবৃত্তি লাগে। এই কিট আপনাকে কার্যকর, ডকুমেন্টেড শুরুর বিন্দু দেয় — তাই আপনি আপনার ব্যবহারের ক্ষেত্রে অভিযোজন করতে সময় ব্যয় করেন, কেন একটি নোড ভাঙা তা বের করতে নয়।"
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Target audience */}
      <section className="py-12 border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-xl font-bold text-white mb-5 ${bn}`}>
            {t("Who this is for", "এটি কার জন্য")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                en: "Developers and engineers building AI-powered internal tools",
                bn: "AI-চালিত অভ্যন্তরীণ টুলস তৈরি করা ডেভেলপার ও ইঞ্জিনিয়ার",
              },
              {
                en: "Technical founders automating business operations with n8n",
                bn: "n8n দিয়ে বিজনেস অপারেশন স্বয়ংক্রিয় করা টেকনিক্যাল ফাউন্ডার",
              },
              {
                en: "Teams integrating LLMs into existing workflows without custom code",
                bn: "কাস্টম কোড ছাড়াই বিদ্যমান ওয়ার্কফ্লোতে LLM ইন্টিগ্রেট করা টিম",
              },
            ].map((item) => (
              <div key={item.en} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <CheckCircle className="w-5 h-5 text-emerald-400 mb-3" />
                <p className={`text-sm text-gray-300 leading-relaxed ${bn}`}>
                  {t(item.en, item.bn)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflows */}
      <section className="py-12 border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-xl font-bold text-white mb-6 ${bn}`}>
            {t("Included Workflows", "অন্তর্ভুক্ত ওয়ার্কফ্লোসমূহ")}
          </h2>

          <div className="space-y-5">
            {workflows.map((wf) => (
              <div
                key={wf.id}
                className={`bg-gray-900 border rounded-2xl p-6 ${wf.featured ? "border-orange-500/30" : "border-gray-800"}`}
              >
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <h3 className={`font-bold text-white ${bn}`}>
                    {t(wf.name, wf.bengaliName)}
                  </h3>
                  {wf.featured && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20 font-medium">
                      {t("Featured", "বৈশিষ্ট্যযুক্ত")}
                    </span>
                  )}
                </div>
                <p className={`text-sm text-gray-400 leading-relaxed mb-4 ${bn}`}>
                  {t(wf.description, wf.bengaliDescription)}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {wf.tech.map((tech) => (
                    <span key={tech} className="text-xs text-gray-400 bg-gray-800 px-2.5 py-1 rounded-lg border border-gray-700">
                      {tech}
                    </span>
                  ))}
                </div>

                <details className="group">
                  <summary className="text-xs text-blue-400 cursor-pointer hover:text-blue-300 select-none">
                    {t("View workflow steps", "ওয়ার্কফ্লো ধাপ দেখুন")}
                  </summary>
                  <ol className="mt-3 space-y-1.5 pl-1">
                    {wf.steps.map((step, i) => (
                      <li key={i} className="text-xs text-gray-400 flex items-start gap-2">
                        <span className="text-gray-600 font-mono flex-shrink-0 mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="py-12 border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-xl font-bold text-white mb-5 ${bn}`}>
            {t("What's Included", "কী অন্তর্ভুক্ত")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              t("n8n workflow JSON export files (3 workflows)", "n8n ওয়ার্কফ্লো JSON এক্সপোর্ট ফাইল (৩টি ওয়ার্কফ্লো)"),
              t("Setup and installation guide (step-by-step)", "সেটআপ ও ইনস্টলেশন গাইড (ধাপে ধাপে)"),
              t("Environment variable reference (.env.example)", "এনভায়রনমেন্ট ভ্যারিয়েবল রেফারেন্স (.env.example)"),
              t("API credential setup instructions (OpenAI, Gmail)", "API ক্রেডেন্শিয়াল সেটআপ নির্দেশাবলী (OpenAI, Gmail)"),
              t("Error handling and troubleshooting guide", "ত্রুটি পরিচালনা ও ট্রাবলশুটিং গাইড"),
              t("Security, privacy and API-cost guidance", "সিকিউরিটি, প্রাইভেসি ও API খরচ গাইডলাইন"),
              t("Versioning and changelog", "ভার্সনিং ও চেঞ্জলগ"),
              t("Short demonstration notes per workflow", "প্রতিটি ওয়ার্কফ্লোর জন্য ডেমো নোট"),
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5 bg-gray-900 border border-gray-800 rounded-xl px-4 py-3">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className={`text-sm text-gray-300 ${bn}`}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-12 border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-xl font-bold text-white mb-5 ${bn}`}>
            {t("Technical Requirements", "টেকনিক্যাল রিকোয়ারমেন্ট")}
          </h2>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-3">
            {[
              { label: "n8n", value: "1.x self-hosted or n8n Cloud" },
              { label: "LLM API", value: "OpenAI API key (or Anthropic — documented)" },
              { label: "Email access", value: "Gmail OAuth or IMAP credentials (for email workflow)" },
              { label: "Runtime", value: "Node.js 18+ for self-hosted n8n" },
            ].map((r) => (
              <div key={r.label} className="flex items-start gap-4">
                <span className="text-xs font-semibold text-gray-500 w-28 flex-shrink-0 mt-0.5">{r.label}</span>
                <span className="text-sm text-gray-300">{r.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-start gap-3 bg-amber-500/5 border border-amber-500/20 rounded-xl px-4 py-3">
            <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <p className={`text-xs text-amber-200/70 leading-relaxed ${bn}`}>
              {t(
                "API costs (OpenAI, Anthropic) are charged directly by the API provider. The kit does not include API credits. Review the included cost guidance before running workflows at scale.",
                "API খরচ (OpenAI, Anthropic) সরাসরি API প্রদানকারী কর্তৃক চার্জ করা হয়। কিটে API ক্রেডিট অন্তর্ভুক্ত নেই। বড় স্কেলে ওয়ার্কফ্লো চালানোর আগে অন্তর্ভুক্ত খরচ গাইডলাইন পর্যালোচনা করুন।"
              )}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-xl font-bold text-white mb-5 ${bn}`}>
            {t("FAQ", "সচরাচর প্রশ্ন")}
          </h2>
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left gap-4"
                  aria-expanded={openFaq === i}
                >
                  <span className="text-sm font-medium text-gray-200">{faq.q}</span>
                  {openFaq === i
                    ? <ChevronUp className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    : <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  }
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-gray-400 leading-relaxed border-t border-gray-800 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist / pricing */}
      <section className="py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-b from-orange-950/30 to-gray-900 border border-orange-500/20 rounded-2xl p-8 max-w-xl">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-orange-400" />
              <span className={`text-sm font-semibold text-orange-400 ${bn}`}>
                {t("In Development — Join Waitlist", "তৈরি হচ্ছে — ওয়েটলিস্টে যোগ দিন")}
              </span>
            </div>
            <h2 className={`text-xl font-bold text-white mb-3 ${bn}`}>
              {t("Get notified when this launches", "লঞ্চ হলে জানুন")}
            </h2>
            <p className={`text-sm text-gray-400 mb-6 leading-relaxed ${bn}`}>
              {t(
                "The kit is in development. Register your interest via WhatsApp and you'll be among the first to know when it launches.",
                "কিটটি তৈরি হচ্ছে। WhatsApp-এর মাধ্যমে আপনার আগ্রহ নিবন্ধন করুন এবং লঞ্চ হলে আপনি প্রথমদের মধ্যে জানতে পারবেন।"
              )}
            </p>

            {submitted ? (
              <div className="flex items-center gap-3 text-emerald-400">
                <CheckCircle className="w-5 h-5" />
                <span className={`text-sm font-medium ${bn}`}>
                  {t("Submitted — we'll be in touch.", "জমা দেওয়া হয়েছে — আমরা যোগাযোগ করব।")}
                </span>
              </div>
            ) : (
              <form onSubmit={handleWaitlist} className="space-y-3">
                <div>
                  <label className={`block text-xs font-medium text-gray-400 mb-1.5 ${bn}`}>
                    {t("Your email", "আপনার ইমেইল")} <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className={`block text-xs font-medium text-gray-400 mb-1.5 ${bn}`}>
                    {t("What will you use it for? (optional)", "এটি কীসের জন্য ব্যবহার করবেন? (ঐচ্ছিক)")}
                  </label>
                  <input
                    type="text"
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                    className={`w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${bn}`}
                    placeholder={t("e.g. email triage for my startup", "যেমন: আমার স্টার্টআপের জন্য ইমেইল ট্রিয়াজ")}
                  />
                </div>
                <button
                  type="submit"
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm transition-all ${bn}`}
                >
                  <MessageSquare className="w-4 h-4" />
                  {t("Join Waitlist via WhatsApp", "WhatsApp-এর মাধ্যমে ওয়েটলিস্টে যোগ দিন")}
                </button>
                <p className={`text-xs text-gray-500 text-center ${bn}`}>
                  {t("Opens WhatsApp with your details pre-filled. No data stored on our servers.", "আপনার বিবরণ প্রি-ফিল্ড করে WhatsApp খোলে। আমাদের সার্ভারে কোনো ডেটা সংরক্ষিত হয় না।")}
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
