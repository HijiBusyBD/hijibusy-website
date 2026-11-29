"use client";

import React from "react";
import Link from "next/link";
import { siteConfig, businessCategories } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { ShieldCheck, Target, HeartHandshake, ArrowRight, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  const { t, isBengali } = useLanguage();

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

        {/* ── Hero Banner ── */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-brand-royal">
            <span>{t("About HijiBusy", "হিজিবিজি সম্পর্কে")}</span>
            <span>•</span>
            <span className="font-bengali text-brand-orange">হিজিবিজি সম্পর্কে জানুন</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-royal tracking-tight leading-tight">
            {t(
              "Building a Modern Technology Hub for Bangladesh",
              "বাংলাদেশের জন্য একটি আধুনিক প্রযুক্তি কেন্দ্র গড়ে তোলা"
            )}
          </h1>
          <p className={`text-lg text-ink-muted leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
            {t(
              "HijiBusy is a community-focused technology and digital services center designed to bring technology, products, professional services, and practical education closer to people.",
              "হিজিবিজি একটি কমিউনিটি-কেন্দ্রিক প্রযুক্তি ও ডিজিটাল সেবা কেন্দ্র — যা মানুষের কাছে প্রযুক্তি পণ্য, পেশাদার সেবা ও ব্যবহারিক শিক্ষা পৌঁছে দিতে তৈরি।"
            )}
          </p>
        </div>

        {/* ── Core Identity Block ── */}
        <div className="bg-brand-royalDark text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-6">
            <span className="text-xs uppercase tracking-widest text-brand-orange font-mono font-bold">
              {t("Our Core Identity", "আমাদের মূল পরিচয়")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {t(
                "More than a computer shop. More than a training center.",
                "শুধু একটি কম্পিউটার শপ নয়। শুধু একটি ট্রেনিং সেন্টার নয়।"
              )}
            </h2>
            <p className={`text-blue-200 text-base leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "In Bangladesh, customers often struggle with fragmented tech services — one place sells computers but cannot fix hardware, another fixes laptops but has no spare parts, a third teaches basic courses with outdated slides, and citizen digital applications are done at crowded booths.",
                "বাংলাদেশে গ্রাহকরা প্রায়ই বিচ্ছিন্ন প্রযুক্তি সেবার সমস্যায় পড়েন — একজায়গায় কম্পিউটার বিক্রি হয় কিন্তু রিপেয়ার হয় না, আরেক জায়গায় ল্যাপটপ ঠিক হয় কিন্তু পার্টস নেই, এবং ডিজিটাল সেবা মেলে ভিড়ের কাউন্টারে।"
              )}
            </p>
            <p className={`text-blue-200 text-base leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
              <strong className="text-white">
                {t("HijiBusy solves this fragmentation", "হিজিবিজি এই সমস্যার সমাধান করে")}
              </strong>{" "}
              {t(
                "by integrating technology retail, precision engineering repair, hands-on education, and citizen digital services into a single unified destination.",
                "প্রযুক্তি রিটেইল, দক্ষ ইঞ্জিনিয়ারিং সার্ভিস, হাতে-কলমে শিক্ষা এবং ডিজিটাল নাগরিক সেবাকে একটি গন্তব্যে একত্রিত করে।"
              )}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              {[
                t("1. Tech Store", "১. প্রযুক্তি শপ"),
                t("2. Sales & Repair", "২. বিক্রয় ও মেরামত"),
                t("3. Training Center", "৩. ট্রেনিং সেন্টার"),
                t("4. Digital Services", "৪. ডিজিটাল সেবা"),
              ].map((label) => (
                <span
                  key={label}
                  className={`px-3 py-1.5 rounded-lg bg-white/10 text-xs font-semibold text-brand-orange border border-white/20 ${isBengali ? "font-bengali" : ""}`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Four Pillars ── */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-brand-royal">
              {t("Our Four Business Areas", "আমাদের চারটি ব্যবসায়িক বিভাগ")}
            </h2>
            <p className={`text-ink-muted text-sm mt-2 ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "Every area operates with high professional standards, transparent pricing, and direct customer care.",
                "প্রতিটি বিভাগ উচ্চ পেশাদার মান, স্বচ্ছ মূল্য নীতি এবং সরাসরি গ্রাহকসেবা নিয়ে কাজ করে।"
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {businessCategories.map((item, idx) => (
              <div key={item.id} className="bg-white rounded-2xl p-7 border border-blue-100 shadow-card space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-brand-orange px-2.5 py-1 rounded bg-orange-50">
                    {t(`Pillar 0${idx + 1}`, `স্তম্ভ ০${idx + 1}`)}
                  </span>
                  <span className="text-xs font-semibold text-brand-blue font-bengali">{item.bengaliTitle}</span>
                </div>
                <h3 className={`text-xl font-bold text-brand-royal ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? (item.bengaliTitle ?? item.title) : item.title}
                </h3>
                <p className={`text-sm text-ink-muted leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? (item.bengaliDescription ?? item.description) : item.description}
                </p>
                <div className="space-y-2 pt-2 border-t border-blue-50">
                  {(isBengali ? (item.bengaliHighlights ?? item.highlights) : item.highlights).map((h, i) => (
                    <div key={i} className={`flex items-start gap-2 text-xs text-ink-muted ${isBengali ? "font-bengali" : ""}`}>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2">
                  <Link
                    href={item.link}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold text-brand-orange hover:text-brand-orangeHover ${isBengali ? "font-bengali" : ""}`}
                  >
                    <span>{isBengali ? (item.bengaliCtaLabel ?? item.bengaliTitle + " দেখুন") : `View ${item.title}`}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Values ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <ShieldCheck className="w-5 h-5" />,
              color: "bg-blue-50 text-brand-royal",
              title: t("Honesty & Transparency", "সততা ও স্বচ্ছতা"),
              desc: t(
                "No hidden repair costs, no swapped components, and no deceptive course promises. We prioritize long-term community trust above all.",
                "কোনো লুকানো মেরামত খরচ নেই, কোনো যন্ত্রাংশ বদলানো নেই, এবং কোনো মিথ্যা কোর্সের প্রতিশ্রুতি নেই। আমরা দীর্ঘমেয়াদী সামাজিক আস্থাকে সবার উপরে রাখি।"
              ),
            },
            {
              icon: <Target className="w-5 h-5" />,
              color: "bg-orange-50 text-brand-orange",
              title: t("Practical Competency", "বাস্তব দক্ষতা"),
              desc: t(
                "We value working code, working hardware, and real skills over theoretical certificates. Our training labs reflect real production setups.",
                "আমরা কাজের কোড, কার্যকর হার্ডওয়্যার এবং বাস্তব দক্ষতাকে তত্ত্বীয় সনদের চেয়ে বেশি মূল্য দিই। আমাদের ল্যাব বাস্তব উৎপাদন পরিবেশ প্রতিফলিত করে।"
              ),
            },
            {
              icon: <HeartHandshake className="w-5 h-5" />,
              color: "bg-emerald-50 text-emerald-600",
              title: t("Community Empowerment", "সামাজিক ক্ষমতায়ন"),
              desc: t(
                "We exist to unlock digital possibilities for local students, freelancers, parents, and businesses right here in Bangladesh.",
                "আমরা বাংলাদেশের স্থানীয় শিক্ষার্থী, ফ্রিল্যান্সার, অভিভাবক ও ব্যবসায়ীদের জন্য ডিজিটাল সম্ভাবনার দরজা খুলে দিতে এসেছি।"
              ),
            },
          ].map((v) => (
            <div key={v.title} className="bg-white p-6 rounded-2xl border border-blue-100 shadow-card">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${v.color}`}>
                {v.icon}
              </div>
              <h3 className="text-base font-bold text-brand-royal mb-2">{v.title}</h3>
              <p className={`text-xs text-ink-muted leading-relaxed ${isBengali ? "font-bengali" : ""}`}>{v.desc}</p>
            </div>
          ))}
        </div>

        {/* ── CTA Strip ── */}
        <div className="bg-gradient-to-r from-brand-royal to-brand-blue rounded-3xl p-8 sm:p-10 text-white text-center space-y-4 shadow-lg">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            {t("Ready to Connect with HijiBusy?", "হিজিবিজির সাথে যোগাযোগ করতে প্রস্তুত?")}
          </h2>
          <p className={`text-blue-200 text-sm max-w-xl mx-auto ${isBengali ? "font-bengali" : ""}`}>
            {t(
              "Get in touch through our hotline, visit our center, or chat on WhatsApp for rapid technical support and course advice.",
              "আমাদের হটলাইনে ফোন করুন, সরাসরি কেন্দ্রে আসুন, অথবা দ্রুত প্রযুক্তি সহায়তা ও কোর্স পরামর্শের জন্য হোয়াটসঅ্যাপে চ্যাট করুন।"
            )}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-white text-brand-royal font-bold text-sm shadow hover:bg-blue-50 transition-colors"
            >
              {t(`Chat on WhatsApp (${siteConfig.phoneDisplay})`, `হোয়াটসঅ্যাপ: ${siteConfig.phoneDisplay}`)}
            </a>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm transition-colors"
            >
              {t("Contact Us Directly", "সরাসরি যোগাযোগ করুন")}
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
