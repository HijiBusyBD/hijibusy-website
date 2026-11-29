"use client";

import React from "react";
import { siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import {
  Globe,
  FileText,
  Printer,
  Camera,
  Layers,
  HelpCircle,
  ShieldCheck,
  CheckCircle2,
  MessageSquare,
  Lock,
} from "lucide-react";

const digitalOfferings = [
  {
    id: "online-apps",
    title: "Online Applications & Registrations",
    titleBn: "অনলাইন আবেদন ও নিবন্ধন",
    icon: Globe,
    description: "Flawless submissions for government portals, university admissions, scholarships, competitive exams, passport applications, e-visas, and birth certificates.",
    descBn: "সরকারি পোর্টাল, বিশ্ববিদ্যালয় ভর্তি, বৃত্তি, প্রতিযোগিতামূলক পরীক্ষা, পাসপোর্ট আবেদন, ই-ভিসা ও জন্মসনদ আবেদন নিখুঁতভাবে জমা দেওয়া হয়।",
    capabilities: [
      "Public & private university undergraduate/postgraduate admissions",
      "Govt job circular (BPSC, Bank, Ministry) online form filling",
      "E-Passport application submission & appointment booking",
      "National ID (NID) correction & voter re-registration assistance",
      "Utility bill payments, municipal taxes & online challan generation",
    ],
    capabilitiesBn: [
      "সরকারি ও বেসরকারি বিশ্ববিদ্যালয়ে ভর্তি আবেদন",
      "সরকারি চাকরির (BPSC, ব্যাংক, মন্ত্রণালয়) অনলাইন ফর্ম পূরণ",
      "ই-পাসপোর্ট আবেদন জমা ও অ্যাপয়েন্টমেন্ট বুকিং",
      "জাতীয় পরিচয়পত্র (NID) সংশোধন ও ভোটার পুনর্নিবন্ধন সহায়তা",
      "ইউটিলিটি বিল, পৌরকর ও অনলাইন চালান পরিশোধ",
    ],
  },
  {
    id: "doc-prep",
    title: "Professional Document Preparation",
    titleBn: "ডকুমেন্ট প্রস্তুতি ও ফরম্যাটিং",
    icon: FileText,
    description: "Expert drafting, formatting, and translation assistance for academic and professional paperwork. We ensure adherence to official requirements.",
    descBn: "একাডেমিক ও পেশাদার কাগজপত্রের দক্ষ রচনা, ফরম্যাটিং ও অনুবাদ সহায়তা। সরকারি নিয়ম অনুযায়ী নিশ্চিত করা হয়।",
    capabilities: [
      "Modern ATS-friendly Curriculum Vitae (CV) & Resume design",
      "Formal cover letters, job applications & official leave letters",
      "Legal deed, affidavit & tenancy agreement typing",
      "Bangla (Bijoy & Avro) and English high-speed accurate typing",
      "Thesis, research paper & project report professional formatting",
    ],
    capabilitiesBn: [
      "আধুনিক ATS-বান্ধব CV ও রেজুমে ডিজাইন",
      "কভার লেটার, চাকরির আবেদনপত্র ও ছুটির দরখাস্ত",
      "দলিল, হলফনামা ও ভাড়াচুক্তি টাইপিং",
      "বাংলা (বিজয় ও অভ্র) ও ইংরেজি দ্রুত ও নির্ভুল টাইপিং",
      "থিসিস, গবেষণাপত্র ও প্রকল্প রিপোর্ট ফরম্যাটিং",
    ],
  },
  {
    id: "print-scan",
    title: "Printing, Photocopying & Scanning",
    titleBn: "প্রিন্টিং, ফটোকপি ও স্ক্যানিং",
    icon: Printer,
    description: "High-volume commercial grade monochrome and vibrant color laser printing. High-resolution document digitization and secure PDF archiving.",
    descBn: "উচ্চ-মানের মনোক্রোম ও রঙিন লেজার প্রিন্টিং। উচ্চ রেজ্যুলেশনে ডকুমেন্ট ডিজিটাইজেশন ও নিরাপদ পিডিএফ আর্কাইভিং।",
    capabilities: [
      "High-speed crisp monochrome laser printing & photocopying",
      "Vibrant high-resolution full-color document printing",
      "Multi-page high-DPI document & book scanning to PDF/JPEG",
      "Spiral, comb, and hard-cover book binding",
      "Hot-laminating for certificates, cards & documents up to A3",
    ],
    capabilitiesBn: [
      "উচ্চ-গতির মনোক্রোম লেজার প্রিন্টিং ও ফটোকপি",
      "উচ্চ রেজ্যুলেশনের রঙিন ডকুমেন্ট প্রিন্টিং",
      "বহু-পৃষ্ঠা ডকুমেন্ট ও বই স্ক্যানিং (PDF/JPEG)",
      "স্পাইরাল, কম্ব ও হার্ড-কভার বাঁধাই",
      "সার্টিফিকেট, কার্ড ও A3 পর্যন্ত লেমিনেশন",
    ],
  },
  {
    id: "photo-print",
    title: "Instant Photo Studio Printing",
    titleBn: "পাসপোর্ট সাইজ ফটো প্রিন্ট",
    icon: Camera,
    description: "Studio-quality passport, stamp, and custom sized portrait photographs with proper background replacement, dress correction, and glossy photo paper.",
    descBn: "স্টুডিও মানের পাসপোর্ট, স্ট্যাম্প ও কাস্টম সাইজ ছবি — ব্যাকগ্রাউন্ড পরিবর্তন ও গ্লসি ফটো পেপারসহ।",
    capabilities: [
      "Official biometric passport size photos (white/blue background)",
      "Job application stamp size & custom dimensional crops",
      "Instant digital photo capture with studio lighting",
      "High-gloss waterproof photographic paper printing",
      "Digital soft-copy sent directly to your WhatsApp or email",
    ],
    capabilitiesBn: [
      "অফিসিয়াল বায়োমেট্রিক পাসপোর্ট সাইজ ছবি (সাদা/নীল ব্যাকগ্রাউন্ড)",
      "চাকরির আবেদনের স্ট্যাম্প সাইজ ও কাস্টম ক্রপ",
      "স্টুডিও আলোতে তাৎক্ষণিক ডিজিটাল ছবি তোলা",
      "উচ্চ-গ্লস ওয়াটারপ্রুফ ফটো পেপার প্রিন্টিং",
      "ডিজিটাল সফট-কপি সরাসরি হোয়াটসঅ্যাপ বা ইমেইলে পাঠানো",
    ],
  },
  {
    id: "internet-services",
    title: "Internet-Based Services & Transactions",
    titleBn: "ইন্টারনেট ভিত্তিক সেবা",
    icon: Layers,
    description: "Assistance with modern online platforms, portals, banking verifications, email configurations, and digital verification systems.",
    descBn: "আধুনিক অনলাইন প্ল্যাটফর্ম, পোর্টাল, ব্যাংকিং যাচাইকরণ, ইমেইল কনফিগারেশন এবং ডিজিটাল যাচাই ব্যবস্থায় সহায়তা।",
    capabilities: [
      "E-TIN registration & income tax certificate downloads",
      "Trade license online application support",
      "Academic transcript & certificate verification requests",
      "Secure online fee payments via MFS (bKash/Nagad/Rocket)",
      "High-speed internet access workstation with privacy screen",
    ],
    capabilitiesBn: [
      "E-TIN নিবন্ধন ও আয়কর সার্টিফিকেট ডাউনলোড",
      "ট্রেড লাইসেন্স অনলাইন আবেদন সহায়তা",
      "একাডেমিক ট্রান্সক্রিপ্ট ও সার্টিফিকেট যাচাই অনুরোধ",
      "MFS (বিকাশ/নগদ/রকেট) মাধ্যমে নিরাপদ অনলাইন ফি পরিশোধ",
      "প্রাইভেসি স্ক্রিনসহ উচ্চ-গতির ইন্টারনেট অ্যাক্সেস",
    ],
  },
  {
    id: "tech-consultation",
    title: "Digital Assistance & Personal Tech Consultation",
    titleBn: "ডিজিটাল সহায়তা ও পরামর্শ",
    icon: HelpCircle,
    description: "Patient, one-on-one tech guidance for senior citizens, beginners, and small businesses who need help navigating modern smartphones, computers, or software.",
    descBn: "প্রবীণ নাগরিক, নতুন ব্যবহারকারী ও ছোট ব্যবসার জন্য স্মার্টফোন, কম্পিউটার বা সফটওয়্যার ব্যবহারে ধৈর্যসহকারে ব্যক্তিগত প্রযুক্তি গাইডেন্স।",
    capabilities: [
      "Smartphone setup, Google account recovery & WhatsApp config",
      "Safe online banking and two-factor authentication setup",
      "Advice on buying the right laptop, computer, or phone",
      "Cloud storage backup for family photos and crucial files",
      "Troubleshooting software confusion in simple, friendly Bangla",
    ],
    capabilitiesBn: [
      "স্মার্টফোন সেটআপ, Google অ্যাকাউন্ট রিকভারি ও WhatsApp কনফিগারেশন",
      "নিরাপদ অনলাইন ব্যাংকিং ও টু-ফ্যাক্টর অথেনটিকেশন সেটআপ",
      "সঠিক ল্যাপটপ, কম্পিউটার বা ফোন কেনার পরামর্শ",
      "পারিবারিক ছবি ও গুরুত্বপূর্ণ ফাইলের ক্লাউড ব্যাকআপ",
      "সহজ ও বন্ধুত্বপূর্ণ বাংলায় সফটওয়্যার সমস্যা সমাধান",
    ],
  },
];

export default function DigitalServicesPage() {
  const { isBengali, t } = useLanguage();

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* ── Header ── */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-brand-royal">
            <Globe className="w-3.5 h-3.5" />
            <span>{t("Digital Services & Citizen Assistance", "ডিজিটাল সার্ভিস ও নাগরিক সহায়তা")}</span>
            <span>•</span>
            <span className="font-bengali text-brand-orange">ডিজিটাল সেবা</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-royal tracking-tight">
            {t("Accessible Digital Solutions for Everyday Life", "দৈনন্দিন জীবনের সহজ ডিজিটাল সমাধান")}
          </h1>
          <p className={`text-base text-ink-muted leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
            {t(
              "We bridge the digital divide. Whether you are applying for a university admission, drafting a job resume, printing urgent legal documents, or seeking tech guidance, our center is here for you.",
              "আমরা ডিজিটাল বিভাজন কমাই। বিশ্ববিদ্যালয় ভর্তি, চাকরির সিভি, জরুরি ডকুমেন্ট প্রিন্ট বা প্রযুক্তি পরামর্শ — আমাদের কেন্দ্র সবসময় আপনার পাশে।"
            )}
          </p>
        </div>

        {/* ── Privacy Notice ── */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-blue-100 shadow-card flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-brand-royal text-base">
                {t("Privacy & Data Security Guaranteed", "গোপনীয়তা ও ডেটা নিরাপত্তার নিশ্চয়তা")}
              </h3>
              <p className={`text-xs sm:text-sm text-ink-muted mt-1 max-w-2xl leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
                {t(
                  "Your personal identity documents, certificates, NID details, and passwords are treated with strict confidentiality. All temporary digital application files are securely scrubbed from our systems after completion.",
                  "আপনার জাতীয় পরিচয়পত্র, সার্টিফিকেট, পাসওয়ার্ড — সবকিছু কঠোর গোপনীয়তায় রক্ষা করা হয়। কাজ শেষে সব অস্থায়ী ফাইল নিরাপদে মুছে ফেলা হয়।"
                )}
              </p>
            </div>
          </div>
          <div className="flex-shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>{t("Confidential & Verified", "গোপনীয় ও যাচাইকৃত")}</span>
            </span>
          </div>
        </div>

        {/* ── Offerings Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {digitalOfferings.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-blue-100 hover:border-brand-royal/40 shadow-card hover:shadow-cardHover transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-50 flex items-center justify-center text-brand-royal">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-semibold text-brand-blue bg-blue-50 px-2 py-0.5 rounded font-bengali ${isBengali ? "hidden" : ""}`}>
                      {item.titleBn}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-brand-royal mb-2">
                    {isBengali ? item.titleBn : item.title}
                  </h3>
                  <p className={`text-xs text-ink-muted leading-relaxed mb-4 ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? item.descBn : item.description}
                  </p>

                  <div className="space-y-1.5 pt-3 border-t border-blue-50 mb-6">
                    {(isBengali ? (item.capabilitiesBn ?? item.capabilities) : item.capabilities).map((c, i) => (
                      <div key={i} className={`flex items-start gap-2 text-xs text-ink-muted ${isBengali ? "font-bengali" : ""}`}>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-blue-50">
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello HijiBusy, I need assistance with: " + item.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-blue-50 hover:bg-brand-royal text-brand-royal hover:text-white text-xs font-semibold transition-colors duration-150 border border-blue-100 hover:border-brand-royal"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{t("Inquire / Request Assistance", "জিজ্ঞাসা / সহায়তা চান")}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Visitor Guidelines ── */}
        <div className="bg-surface-page rounded-3xl p-8 border border-blue-50 space-y-6">
          <h3 className="text-xl font-bold text-brand-royal text-center">
            {t("How to Prepare for Your Visit", "ভিজিটের আগে যা প্রস্তুত রাখবেন")}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-ink-muted">
            {[
              {
                num: "1",
                title: t("For Online Applications", "অনলাইন আবেদনের জন্য"),
                body: t(
                  "Bring original certificates, NID/Birth Certificate, passport photo (or we take one on-site), and payment mobile phone for OTP verification.",
                  "মূল সার্টিফিকেট, জাতীয় পরিচয়পত্র/জন্মসনদ, পাসপোর্ট ফটো (না থাকলে আমরা তুলে দেব) এবং ওটিপি যাচাইয়ের জন্য মোবাইল আনুন।"
                ),
              },
              {
                num: "2",
                title: t("For Document Printing & CV", "ডকুমেন্ট প্রিন্ট ও সিভির জন্য"),
                body: t(
                  "Send files in advance via WhatsApp or email, or bring them on a USB flash drive. We accept PDF, Word (DOCX), Excel, and high-res images.",
                  "আগে থেকে হোয়াটসঅ্যাপ বা ইমেইলে ফাইল পাঠান, অথবা ইউএসবি ড্রাইভে নিয়ে আসুন। পিডিএফ, ওয়ার্ড, এক্সেল ও উচ্চ রেজ্যুলেশন ইমেজ গ্রহণযোগ্য।"
                ),
              },
              {
                num: "3",
                title: t("For Technical Consultation", "প্রযুক্তি পরামর্শের জন্য"),
                body: t(
                  "Bring the device (laptop, tablet, phone) along with its charger. Feel free to explain your questions comfortably in Bengali or English.",
                  "ডিভাইস (ল্যাপটপ, ট্যাবলেট, ফোন) ও চার্জার নিয়ে আসুন। বাংলা বা ইংরেজিতে আরামে প্রশ্ন করুন।"
                ),
              },
            ].map((g) => (
              <div key={g.num} className="p-4 rounded-xl bg-white border border-blue-50 space-y-2">
                <span className="font-bold text-brand-royal text-sm block">{g.num}. {g.title}</span>
                <p className={isBengali ? "font-bengali" : ""}>{g.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Urgent CTA ── */}
        <div className="text-center p-8 bg-white rounded-3xl border border-blue-100 shadow-card space-y-3">
          <p className="text-xs text-ink-muted font-semibold uppercase tracking-wider">
            {t("Need immediate digital assistance today?", "আজই জরুরি ডিজিটাল সহায়তা দরকার?")}
          </p>
          <h3 className="text-2xl font-bold text-brand-royal">
            {t("Connect with our Digital Help Desk", "আমাদের ডিজিটাল হেল্প ডেস্কে যোগাযোগ করুন")}
          </h3>
          <p className="text-xs text-ink-muted max-w-md mx-auto">
            {t(
              "Operating Saturday – Thursday: 9:00 AM – 9:00 PM | Friday: 3:00 PM – 9:00 PM",
              "কর্মঘণ্টা: শনি–বৃহস্পতি সকাল ৯টা–রাত ৯টা | শুক্রবার বিকাল ৩টা–রাত ৯টা"
            )}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors inline-flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp: +8801608567339</span>
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="px-5 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-brand-royal font-semibold text-xs transition-colors"
            >
              {t("Call Hotline:", "হটলাইন:")} {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
