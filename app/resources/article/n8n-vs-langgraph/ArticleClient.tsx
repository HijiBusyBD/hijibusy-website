"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowLeft, ArrowRight, Clock, Calendar, BookOpen } from "lucide-react";

export default function ArticleClient() {
  const { t, isBengali } = useLanguage();
  const bn = isBengali ? "font-bengali" : "";

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("Resources", "রিসোর্স")}
          </Link>
        </div>
      </div>

      {/* Article header */}
      <section className="py-12 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
              {t("AI Automation", "AI অটোমেশন")}
            </span>
            <span className="text-xs font-medium text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded-full border border-orange-500/20">
              {t("Architecture Guide", "আর্কিটেকচার গাইড")}
            </span>
          </div>

          <h1 className={`text-3xl sm:text-4xl font-bold text-white mb-5 leading-tight ${bn}`}>
            {t(
              "n8n vs LangGraph: Choosing the Right Tool for AI Automation",
              "n8n বনাম LangGraph: AI অটোমেশনের জন্য সঠিক টুল বেছে নেওয়া"
            )}
          </h1>

          <p className={`text-lg text-gray-400 leading-relaxed mb-6 ${bn}`}>
            {t(
              "A practical comparison of two of the most useful tools in the AI automation stack — when to use each, how they differ architecturally, and a decision framework for engineers choosing between them.",
              "AI অটোমেশন স্ট্যাকের সবচেয়ে কার্যকর দুটি টুলের ব্যবহারিক তুলনা — কখন কোনটি ব্যবহার করবেন, আর্কিটেকচারগতভাবে তারা কীভাবে আলাদা, এবং তাদের মধ্যে বেছে নেওয়া ইঞ্জিনিয়ারদের জন্য একটি সিদ্ধান্ত কাঠামো।"
            )}
          </p>

          <div className="flex flex-wrap items-center gap-5 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {t("December 2024", "ডিসেম্বর ২০২৪")}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {t("12 min read", "১২ মিনিট পড়া")}
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              Sohag Mahamud
            </span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <article className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`prose prose-invert prose-blue max-w-none text-gray-300 ${bn}`}
          style={{ lineHeight: "1.8" }}>

          {/* TL;DR */}
          <div className="bg-blue-950/40 border border-blue-500/20 rounded-2xl p-6 mb-10 not-prose">
            <p className="text-xs font-semibold text-blue-400 uppercase tracking-wide mb-2">
              {t("TL;DR", "সংক্ষেপে")}
            </p>
            <p className={`text-gray-300 text-sm leading-relaxed ${bn}`}>
              {t(
                "Use n8n when you need to connect services, trigger workflows on events, or give non-technical teammates visibility into automation. Use LangGraph when you need an AI agent that reasons, loops, makes decisions, and maintains state across multiple steps. The two tools are complementary — many production systems use both.",
                "n8n ব্যবহার করুন যখন আপনাকে সার্ভিস সংযুক্ত করতে হবে, ইভেন্টে ওয়ার্কফ্লো ট্রিগার করতে হবে, বা অ-প্রযুক্তিগত সহকর্মীদের অটোমেশনে দৃশ্যমানতা দিতে হবে। LangGraph ব্যবহার করুন যখন আপনার এমন একটি AI এজেন্ট দরকার যা যুক্তি করে, লুপ করে, সিদ্ধান্ত নেয় এবং একাধিক ধাপে স্টেট বজায় রাখে। দুটি টুল পরিপূরক — অনেক প্রোডাকশন সিস্টেম উভয়ই ব্যবহার করে।"
              )}
            </p>
          </div>

          <h2 className="text-2xl font-bold text-white mt-10 mb-4">
            {t("The problem they both solve", "উভয়ই যে সমস্যা সমাধান করে")}
          </h2>
          <p>
            {t(
              "Modern AI applications are rarely a single model call. You read an email, classify it, check a database, call an API, generate a response, and log the result. That is a workflow — and the question is what tool should orchestrate it.",
              "আধুনিক AI অ্যাপ্লিকেশন খুব কমই একটি মডেল কল। আপনি একটি ইমেইল পড়েন, শ্রেণীবদ্ধ করেন, একটি ডেটাবেস চেক করেন, একটি API কল করেন, একটি রেসপন্স তৈরি করেন এবং ফলাফল লগ করেন। এটি একটি ওয়ার্কফ্লো — এবং প্রশ্ন হলো কোন টুল এটি অর্কেস্ট্রেট করবে।"
            )}
          </p>
          <p>
            {t(
              "Both n8n and LangGraph can orchestrate multi-step AI workflows. But they were built for different mental models of what orchestration means — and that difference matters a lot when you are deciding which to reach for.",
              "n8n এবং LangGraph উভয়ই মাল্টি-স্টেপ AI ওয়ার্কফ্লো অর্কেস্ট্রেট করতে পারে। কিন্তু তারা অর্কেস্ট্রেশনের ভিন্ন মানসিক মডেলের জন্য তৈরি করা হয়েছিল — এবং যখন আপনি কোনটি বেছে নেবেন তা সিদ্ধান্ত নিচ্ছেন তখন এই পার্থক্য অনেক গুরুত্বপূর্ণ।"
            )}
          </p>

          <h2 className="text-2xl font-bold text-white mt-10 mb-4">
            {t("What n8n is", "n8n কী")}
          </h2>
          <p>
            {t(
              "n8n is a workflow automation platform. Its core abstraction is a node graph: each node does one thing (read an email, make an HTTP call, transform data, send a Slack message), and edges connect them into a flow that runs top-to-bottom.",
              "n8n একটি ওয়ার্কফ্লো অটোমেশন প্ল্যাটফর্ম। এর মূল বিমূর্ততা হলো একটি নোড গ্রাফ: প্রতিটি নোড একটি কাজ করে (একটি ইমেইল পড়া, একটি HTTP কল করা, ডেটা রূপান্তর করা, একটি Slack বার্তা পাঠানো), এবং এজগুলো তাদের একটি ফ্লোতে সংযুক্ত করে যা উপর থেকে নিচে চলে।"
            )}
          </p>
          <p>
            {t(
              "n8n has 400+ native integrations. It is designed to be visual and approachable — a non-developer can read a workflow and understand what it does. It runs on a schedule, on a webhook, or on a trigger event. It is excellent for:",
              "n8n-এর ৪০০+ নেটিভ ইন্টিগ্রেশন রয়েছে। এটি ভিজ্যুয়াল এবং সহজবোধ্য হওয়ার জন্য ডিজাইন করা হয়েছে — একজন অ-ডেভেলপার একটি ওয়ার্কফ্লো পড়তে এবং এটি কী করে তা বুঝতে পারেন। এটি একটি শিডিউলে, একটি ওয়েবহুকে বা একটি ট্রিগার ইভেন্টে চলে। এটি চমৎকার:"
            )}
          </p>
          <ul className="space-y-2 my-4">
            {[
              t("Connecting SaaS tools — Gmail → Slack → Notion → Airtable", "SaaS টুল সংযুক্ত করা — Gmail → Slack → Notion → Airtable"),
              t("Event-driven automation triggered by webhooks or cron", "ওয়েবহুক বা cron দ্বারা ট্রিগার ইভেন্ট-চালিত অটোমেশন"),
              t("Adding LLM steps to otherwise conventional data pipelines", "অন্যথায় প্রচলিত ডেটা পাইপলাইনে LLM ধাপ যোগ করা"),
              t("Giving operations teams visibility into automation logic", "অপারেশন টিমকে অটোমেশন লজিকে দৃশ্যমানতা দেওয়া"),
              t("Rapid prototyping — build a working automation in an hour", "দ্রুত প্রোটোটাইপিং — এক ঘণ্টায় একটি কার্যকর অটোমেশন তৈরি করুন"),
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                <span className="text-orange-400 flex-shrink-0 mt-1">▸</span>
                {item}
              </li>
            ))}
          </ul>
          <p>
            {t(
              "Where n8n struggles: conditional branching that depends on the LLM's own reasoning, loops that run until a condition is met, workflows that need to pause and resume, and complex agent state that must persist across turns.",
              "n8n যেখানে সংগ্রাম করে: কন্ডিশনাল ব্র্যাঞ্চিং যা LLM-এর নিজস্ব যুক্তির উপর নির্ভর করে, যে লুপগুলো একটি শর্ত পূরণ না হওয়া পর্যন্ত চলে, যে ওয়ার্কফ্লোগুলো থামতে এবং পুনরায় শুরু হতে হবে, এবং জটিল এজেন্ট স্টেট যা টার্ন জুড়ে টিকে থাকতে হবে।"
            )}
          </p>

          <h2 className="text-2xl font-bold text-white mt-10 mb-4">
            {t("What LangGraph is", "LangGraph কী")}
          </h2>
          <p>
            {t(
              "LangGraph is a Python library for building stateful, graph-based AI agents. Its core abstraction is a state machine: nodes are functions (usually Python), edges are transitions between states, and the graph persists a typed state dict across every step.",
              "LangGraph স্টেটফুল, গ্রাফ-ভিত্তিক AI এজেন্ট তৈরির জন্য একটি Python লাইব্রেরি। এর মূল বিমূর্ততা হলো একটি স্টেট মেশিন: নোডগুলো ফাংশন (সাধারণত Python), এজগুলো স্টেটের মধ্যে ট্রানজিশন, এবং গ্রাফ প্রতিটি ধাপ জুড়ে একটি টাইপড স্টেট dict টিকিয়ে রাখে।"
            )}
          </p>
          <p>
            {t(
              "LangGraph was designed specifically for agentic patterns. The agent can decide which tool to call next, loop until it has enough information, reflect on its own output, and hand off to another agent. It is excellent for:",
              "LangGraph বিশেষভাবে এজেন্টিক প্যাটার্নের জন্য ডিজাইন করা হয়েছিল। এজেন্ট সিদ্ধান্ত নিতে পারে পরবর্তী কোন টুল কল করবে, যতক্ষণ পর্যন্ত পর্যাপ্ত তথ্য না পাওয়া যায় ততক্ষণ লুপ করতে পারে, নিজের আউটপুটে প্রতিফলিত হতে পারে এবং অন্য এজেন্টের কাছে হ্যান্ড অফ করতে পারে। এটি চমৎকার:"
            )}
          </p>
          <ul className="space-y-2 my-4">
            {[
              t("ReAct-style agents that reason then act in a loop", "ReAct-স্টাইল এজেন্ট যারা একটি লুপে যুক্তি করে তারপর কাজ করে"),
              t("Multi-agent systems where agents delegate to each other", "মাল্টি-এজেন্ট সিস্টেম যেখানে এজেন্টরা একে অপরের কাছে অর্পণ করে"),
              t("Human-in-the-loop workflows with approval steps and interrupts", "অনুমোদন ধাপ ও ইন্টারাপ্ট সহ হিউম্যান-ইন-দ্য-লুপ ওয়ার্কফ্লো"),
              t("Long-running agents that maintain conversation and task memory", "দীর্ঘ-চলমান এজেন্ট যারা কথোপকথন ও টাস্ক মেমরি বজায় রাখে"),
              t("Production agents with checkpointing and rollback", "চেকপয়েন্টিং এবং রোলব্যাক সহ প্রোডাকশন এজেন্ট"),
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                <span className="text-blue-400 flex-shrink-0 mt-1">▸</span>
                {item}
              </li>
            ))}
          </ul>
          <p>
            {t(
              "Where LangGraph struggles: connecting to 400 SaaS integrations without writing custom code, giving non-engineers visibility into what the agent is doing, and low-code scenarios where a visual editor is the right fit.",
              "LangGraph যেখানে সংগ্রাম করে: কাস্টম কোড না লিখে ৪০০ SaaS ইন্টিগ্রেশনে সংযুক্ত করা, নন-ইঞ্জিনিয়ারদের এজেন্ট কী করছে তার দৃশ্যমানতা দেওয়া, এবং লো-কোড পরিস্থিতি যেখানে একটি ভিজ্যুয়াল এডিটর সঠিক ফিট।"
            )}
          </p>

          {/* Architecture comparison table */}
          <h2 className="text-2xl font-bold text-white mt-10 mb-5">
            {t("Architecture comparison", "আর্কিটেকচার তুলনা")}
          </h2>
          <div className="not-prose overflow-x-auto rounded-xl border border-gray-800 mb-8">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left text-xs text-gray-500 font-semibold uppercase tracking-wide px-4 py-3 w-36">
                    {t("Dimension", "মাত্রা")}
                  </th>
                  <th className="text-left text-xs text-orange-400 font-semibold uppercase tracking-wide px-4 py-3">
                    n8n
                  </th>
                  <th className="text-left text-xs text-blue-400 font-semibold uppercase tracking-wide px-4 py-3">
                    LangGraph
                  </th>
                </tr>
              </thead>
              <tbody className={`divide-y divide-gray-800/70 ${bn}`}>
                {[
                  {
                    dim: t("Abstraction", "বিমূর্ততা"),
                    n8n: t("Node graph (visual)", "নোড গ্রাফ (ভিজ্যুয়াল)"),
                    lg: t("State machine (code)", "স্টেট মেশিন (কোড)"),
                  },
                  {
                    dim: t("Primary language", "প্রাথমিক ভাষা"),
                    n8n: t("No-code / low-code, JavaScript expressions", "নো-কোড / লো-কোড, JavaScript এক্সপ্রেশন"),
                    lg: "Python",
                  },
                  {
                    dim: t("Agent loops", "এজেন্ট লুপ"),
                    n8n: t("Limited — manual loop nodes", "সীমিত — ম্যানুয়াল লুপ নোড"),
                    lg: t("Native — conditional edges, cycles", "নেটিভ — কন্ডিশনাল এজ, সাইকেল"),
                  },
                  {
                    dim: t("State persistence", "স্টেট পার্সিস্টেন্স"),
                    n8n: t("Per-run data only", "শুধুমাত্র প্রতি-রান ডেটা"),
                    lg: t("Typed state across all nodes + checkpointing", "সমস্ত নোড জুড়ে টাইপড স্টেট + চেকপয়েন্টিং"),
                  },
                  {
                    dim: t("Integrations", "ইন্টিগ্রেশন"),
                    n8n: t("400+ native connectors", "৪০০+ নেটিভ কানেক্টর"),
                    lg: t("Write your own tools (Python functions)", "নিজের টুলস লিখুন (Python ফাংশন)"),
                  },
                  {
                    dim: t("Human-in-the-loop", "হিউম্যান-ইন-দ্য-লুপ"),
                    n8n: t("Webhook pause/resume patterns", "ওয়েবহুক পজ/রিজিউম প্যাটার্ন"),
                    lg: t("Native interrupt / resume API", "নেটিভ ইন্টারাপ্ট / রিজিউম API"),
                  },
                  {
                    dim: t("Multi-agent", "মাল্টি-এজেন্ট"),
                    n8n: t("Call separate workflows via webhook", "ওয়েবহুকের মাধ্যমে পৃথক ওয়ার্কফ্লো কল করুন"),
                    lg: t("Subgraphs, supervisor agents, handoffs", "সাবগ্রাফ, সুপারভাইজার এজেন্ট, হ্যান্ডঅফ"),
                  },
                  {
                    dim: t("Observability", "পর্যবেক্ষণযোগ্যতা"),
                    n8n: t("Built-in execution log, UI", "বিল্ট-ইন এক্সিকিউশন লগ, UI"),
                    lg: t("LangSmith tracing (optional but recommended)", "LangSmith ট্রেসিং (ঐচ্ছিক কিন্তু প্রস্তাবিত)"),
                  },
                  {
                    dim: t("Self-hosting", "সেলফ-হোস্টিং"),
                    n8n: t("Supported — Docker or VPS", "সমর্থিত — Docker বা VPS"),
                    lg: t("Runs wherever Python runs", "Python যেখানে চলে সেখানে চলে"),
                  },
                  {
                    dim: t("Learning curve", "শেখার বক্ররেখা"),
                    n8n: t("Low for simple flows, medium for complex", "সরল ফ্লোর জন্য কম, জটিলের জন্য মাঝারি"),
                    lg: t("Medium — requires Python + graph thinking", "মাঝারি — Python + গ্রাফ চিন্তার প্রয়োজন"),
                  },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-gray-900/50">
                    <td className="px-4 py-3 text-xs font-medium text-gray-500 align-top">{row.dim}</td>
                    <td className="px-4 py-3 text-sm text-gray-300 align-top">{row.n8n}</td>
                    <td className="px-4 py-3 text-sm text-gray-300 align-top">{row.lg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-white mt-10 mb-4">
            {t("Decision framework", "সিদ্ধান্ত কাঠামো")}
          </h2>
          <p>
            {t(
              "Here is a practical set of questions to ask when you are starting a new automation project:",
              "এখানে একটি ব্যবহারিক প্রশ্নের সেট রয়েছে যা আপনি একটি নতুন অটোমেশন প্রজেক্ট শুরু করার সময় জিজ্ঞাসা করবেন:"
            )}
          </p>

          <div className="not-prose space-y-4 my-6">
            {[
              {
                q: t("Does the workflow need to loop until a condition is met?", "ওয়ার্কফ্লো কি একটি শর্ত পূরণ না হওয়া পর্যন্ত লুপ করতে হবে?"),
                answer: "LangGraph",
                reason: t("n8n loops are limited; LangGraph cycles are native.", "n8n লুপ সীমিত; LangGraph সাইকেল নেটিভ।"),
                color: "blue",
              },
              {
                q: t("Does the AI need to decide what to do next at runtime?", "AI-কে কি রানটাইমে পরবর্তীতে কী করতে হবে তা সিদ্ধান্ত নিতে হবে?"),
                answer: "LangGraph",
                reason: t("Conditional routing based on LLM output is a core LangGraph pattern.", "LLM আউটপুটের উপর ভিত্তি করে কন্ডিশনাল রাউটিং একটি মূল LangGraph প্যাটার্ন।"),
                color: "blue",
              },
              {
                q: t("Does the workflow connect 3+ SaaS services without custom code?", "ওয়ার্কফ্লো কি কাস্টম কোড ছাড়াই ৩+ SaaS সার্ভিস সংযুক্ত করে?"),
                answer: "n8n",
                reason: t("400+ native connectors with zero custom code required.", "শূন্য কাস্টম কোড প্রয়োজনে ৪০০+ নেটিভ কানেক্টর।"),
                color: "orange",
              },
              {
                q: t("Does a non-technical person need to understand or edit the workflow?", "একজন অ-প্রযুক্তিগত ব্যক্তির কি ওয়ার্কফ্লো বোঝা বা সম্পাদনা করতে হবে?"),
                answer: "n8n",
                reason: t("n8n's visual editor is readable without code knowledge.", "n8n-এর ভিজ্যুয়াল এডিটর কোড জ্ঞান ছাড়াই পাঠযোগ্য।"),
                color: "orange",
              },
              {
                q: t("Does the agent need to remember what happened earlier in a session?", "এজেন্টকে কি একটি সেশনে আগে কী হয়েছিল তা মনে রাখতে হবে?"),
                answer: "LangGraph",
                reason: t("LangGraph's typed state dict persists across every node execution.", "LangGraph-এর টাইপড স্টেট dict প্রতিটি নোড এক্সিকিউশন জুড়ে টিকে থাকে।"),
                color: "blue",
              },
              {
                q: t("Do you need to pause for human approval mid-workflow?", "ওয়ার্কফ্লোর মাঝপথে মানব অনুমোদনের জন্য কি থামাতে হবে?"),
                answer: t("Either — but LangGraph is cleaner", "যেকোনোটি — তবে LangGraph পরিষ্কার"),
                reason: t("LangGraph has a first-class interrupt API; n8n uses webhook-pause patterns.", "LangGraph-এ প্রথম-শ্রেণীর ইন্টারাপ্ট API আছে; n8n ওয়েবহুক-পজ প্যাটার্ন ব্যবহার করে।"),
                color: "blue",
              },
              {
                q: t("Do you need to ship something working in a few hours?", "কয়েক ঘণ্টার মধ্যে কিছু কার্যকর শিপ করতে হবে?"),
                answer: "n8n",
                reason: t("n8n's drag-and-drop workflow builder is significantly faster for getting started.", "n8n-এর ড্র্যাগ-অ্যান্ড-ড্রপ ওয়ার্কফ্লো বিল্ডার শুরু করার জন্য উল্লেখযোগ্যভাবে দ্রুত।"),
                color: "orange",
              },
            ].map((item, i) => (
              <div key={i} className={`flex items-start gap-4 p-4 rounded-xl border ${item.color === "blue" ? "bg-blue-950/20 border-blue-500/15" : "bg-orange-950/20 border-orange-500/15"}`}>
                <span className={`text-xs font-bold mt-0.5 flex-shrink-0 px-2 py-0.5 rounded ${item.color === "blue" ? "bg-blue-500/20 text-blue-300" : "bg-orange-500/20 text-orange-300"}`}>
                  → {item.answer}
                </span>
                <div>
                  <p className={`text-sm font-medium text-gray-200 mb-0.5 ${bn}`}>{item.q}</p>
                  <p className={`text-xs text-gray-500 ${bn}`}>{item.reason}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-white mt-10 mb-4">
            {t("Using them together", "একসাথে ব্যবহার করা")}
          </h2>
          <p>
            {t(
              "The most effective production pattern is often to use both. n8n handles event triggers, SaaS connectors, and scheduling. It calls your LangGraph agent via a webhook or HTTP node when reasoning or multi-step decision-making is needed. LangGraph returns a structured result, and n8n handles the downstream actions.",
              "সবচেয়ে কার্যকর প্রোডাকশন প্যাটার্ন প্রায়ই উভয় ব্যবহার করা। n8n ইভেন্ট ট্রিগার, SaaS কানেক্টর এবং শিডিউলিং পরিচালনা করে। যখন যুক্তি বা মাল্টি-স্টেপ সিদ্ধান্ত গ্রহণের প্রয়োজন হয় তখন এটি একটি ওয়েবহুক বা HTTP নোডের মাধ্যমে আপনার LangGraph এজেন্টকে কল করে। LangGraph একটি কাঠামোবদ্ধ ফলাফল ফেরত দেয় এবং n8n ডাউনস্ট্রিম ক্রিয়াগুলি পরিচালনা করে।"
            )}
          </p>

          <div className="not-prose bg-gray-900 border border-gray-800 rounded-xl p-5 my-6 font-mono text-sm">
            <p className="text-gray-500 text-xs mb-3">
              {t("Example: AI email triage with escalation logic", "উদাহরণ: এস্কেলেশন লজিক সহ AI ইমেইল ট্রিয়াজ")}
            </p>
            <div className="space-y-1.5 text-gray-300 text-xs leading-relaxed">
              <p><span className="text-orange-400">n8n</span>  Gmail trigger → extract email body</p>
              <p className="pl-4">↓ HTTP call to LangGraph agent endpoint</p>
              <p><span className="text-blue-400">LangGraph</span>  classify intent → score priority → decide: route / escalate / draft</p>
              <p className="pl-4">↓ return structured JSON: {"{ intent, priority, action, draft }"}</p>
              <p><span className="text-orange-400">n8n</span>  route by action → Slack / draft review / escalation webhook</p>
            </div>
          </div>

          <p>
            {t(
              "This pattern keeps the visible orchestration layer in n8n (teams can see the flow) while delegating complex agent reasoning to LangGraph. The LangGraph agent is stateless from n8n's perspective — it receives the input, reasons, and returns. State that must persist across emails goes in a database n8n writes to and LangGraph reads from.",
              "এই প্যাটার্ন দৃশ্যমান অর্কেস্ট্রেশন লেয়ার n8n-এ রাখে (টিম ফ্লো দেখতে পারে) জটিল এজেন্ট যুক্তি LangGraph-এ অর্পণ করার সময়। LangGraph এজেন্ট n8n-এর দৃষ্টিকোণ থেকে স্টেটলেস — এটি ইনপুট গ্রহণ করে, যুক্তি করে এবং ফেরত দেয়। ইমেইল জুড়ে টিকে থাকা স্টেট একটি ডেটাবেসে যায় যা n8n লেখে এবং LangGraph পড়ে।"
            )}
          </p>

          <h2 className="text-2xl font-bold text-white mt-10 mb-4">
            {t("Summary", "সারসংক্ষেপ")}
          </h2>
          <ul className="space-y-2 my-4">
            {[
              {
                en: "If your automation is primarily about connecting services and running on events → start with n8n.",
                bn: "আপনার অটোমেশন মূলত সার্ভিস সংযুক্ত করা এবং ইভেন্টে চালানো সম্পর্কে হলে → n8n দিয়ে শুরু করুন।",
                tool: "n8n",
              },
              {
                en: "If your automation requires an AI agent to reason, loop, make decisions, or maintain state → use LangGraph.",
                bn: "আপনার অটোমেশনের জন্য একটি AI এজেন্টের যুক্তি করা, লুপ করা, সিদ্ধান্ত নেওয়া বা স্টেট বজায় রাখা প্রয়োজন হলে → LangGraph ব্যবহার করুন।",
                tool: "LangGraph",
              },
              {
                en: "If you are building a production AI system with both event triggers and agent reasoning → use n8n as the orchestration layer, LangGraph as the agent layer.",
                bn: "আপনি যদি ইভেন্ট ট্রিগার এবং এজেন্ট যুক্তি উভয় সহ একটি প্রোডাকশন AI সিস্টেম তৈরি করছেন → n8n কে অর্কেস্ট্রেশন লেয়ার, LangGraph কে এজেন্ট লেয়ার হিসেবে ব্যবহার করুন।",
                tool: "Both",
              },
            ].map((item, i) => (
              <li key={i} className={`flex items-start gap-2 text-sm ${bn}`}>
                <span className={item.tool === "n8n" ? "text-orange-400 flex-shrink-0 mt-1" : item.tool === "LangGraph" ? "text-blue-400 flex-shrink-0 mt-1" : "text-emerald-400 flex-shrink-0 mt-1"}>▸</span>
                <span className="text-gray-300">{t(item.en, item.bn)}</span>
              </li>
            ))}
          </ul>

          <p>
            {t(
              "The HijiBusy AI Automation Starter Kit uses n8n for all three included workflows. If you are curious about LangGraph-based agent architectures, the HijiBusy Academy's Agentic AI Engineering program covers them in depth.",
              "HijiBusy AI Automation Starter Kit তিনটি অন্তর্ভুক্ত ওয়ার্কফ্লোর জন্য n8n ব্যবহার করে। আপনি যদি LangGraph-ভিত্তিক এজেন্ট আর্কিটেকচার সম্পর্কে কৌতূহলী হন, HijiBusy Academy-এর Agentic AI Engineering প্রোগ্রাম সেগুলি গভীরভাবে কভার করে।"
            )}
          </p>
        </div>
      </article>

      {/* Related links */}
      <div className="border-t border-gray-800 py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className={`text-sm font-semibold text-gray-400 mb-5 ${bn}`}>
            {t("Related", "সম্পর্কিত")}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/automation/starter-kit"
              className="group flex items-start gap-3 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-orange-500/30 rounded-xl p-5 transition-all"
            >
              <div className="flex-1">
                <p className={`text-xs text-orange-400 font-medium mb-1 ${bn}`}>
                  {t("Automation Lab", "অটোমেশন ল্যাব")}
                </p>
                <p className={`text-sm font-semibold text-white group-hover:text-orange-300 transition-colors ${bn}`}>
                  {t("HijiBusy AI Automation Starter Kit", "HijiBusy AI অটোমেশন স্টার্টার কিট")}
                </p>
                <p className={`text-xs text-gray-500 mt-1 ${bn}`}>
                  {t("n8n workflow pack — in development", "n8n ওয়ার্কফ্লো প্যাক — তৈরি হচ্ছে")}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-orange-400 transition-colors flex-shrink-0 mt-1" />
            </Link>
            <Link
              href="/academy/programs"
              className="group flex items-start gap-3 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-blue-500/30 rounded-xl p-5 transition-all"
            >
              <div className="flex-1">
                <p className={`text-xs text-blue-400 font-medium mb-1 ${bn}`}>
                  {t("Academy", "একাডেমি")}
                </p>
                <p className={`text-sm font-semibold text-white group-hover:text-blue-300 transition-colors ${bn}`}>
                  {t("AI Automation Engineering Program", "AI অটোমেশন ইঞ্জিনিয়ারিং প্রোগ্রাম")}
                </p>
                <p className={`text-xs text-gray-500 mt-1 ${bn}`}>
                  {t("n8n, MCP, API architecture, agent integration", "n8n, MCP, API আর্কিটেকচার, এজেন্ট ইন্টিগ্রেশন")}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-blue-400 transition-colors flex-shrink-0 mt-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
