"use client";

import React from "react";
import ContactSection from "@/components/ContactSection";
import { siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "Where is HijiBusy located?",
    qBn: "হিজিবিজি কোথায় অবস্থিত?",
    a: "Narayanpur Bazar Bus Stand, 1st Floor, Guthia, Wazirpur, Barishal — 8531. Our center handles hardware servicing, hands-on lab classes, and citizen digital services.",
    aBn: "নারায়ণপুর বাজার বাস স্ট্যান্ড, ১ম তলা, গুঠিয়া, ওয়াজিরপুর, বরিশাল — ৮৫৩১। আমাদের কেন্দ্রে হার্ডওয়্যার সার্ভিসিং, ল্যাব ক্লাস এবং ডিজিটাল নাগরিক সেবা পরিচালিত হয়।",
  },
  {
    q: "How can I book a computer or laptop repair?",
    qBn: "কম্পিউটার বা ল্যাপটপ মেরামত কীভাবে বুক করব?",
    a: "Call our hotline (+8801608567339) or message us on WhatsApp. Our technicians will assess symptoms, provide a free initial diagnostic, and confirm turnaround time before proceeding.",
    aBn: "আমাদের হটলাইনে ফোন করুন (+৮৮০১৬০৮৫৬৭৩৩৯) বা হোয়াটসঅ্যাপে মেসেজ করুন। প্রাথমিক ডায়াগনস্টিক বিনামূল্যে দেওয়া হয়।",
  },
  {
    q: "Are your technology training programs suitable for beginners?",
    qBn: "ট্রেনিং প্রোগ্রামগুলো কি নতুনদের জন্য উপযুক্ত?",
    a: "Yes! We offer courses from foundational Computer Literacy (no prerequisites) to specialized tracks in AI, Cloud Engineering, and Linux/DevOps. All classes are hands-on in small batches.",
    aBn: "হ্যাঁ! কম্পিউটার বেসিক (পূর্ব অভিজ্ঞতা প্রয়োজন নেই) থেকে শুরু করে AI, ক্লাউড এবং লিনাক্স/DevOps পর্যন্ত কোর্স আছে। সব ক্লাস ছোট ব্যাচে হাতে-কলমে পরিচালিত হয়।",
  },
  {
    q: "How does the WhatsApp service work?",
    qBn: "হোয়াটসঅ্যাপ সেবা কীভাবে কাজ করে?",
    a: "Clicking any WhatsApp button opens a chat with our team directly. You can send photos of error screens, query product availability, or ask admission questions. We reply promptly during operating hours.",
    aBn: "ওয়েবসাইটের যেকোনো হোয়াটসঅ্যাপ বাটনে ক্লিক করলে সরাসরি আমাদের টিমের সাথে চ্যাট খুলবে। ত্রুটির ছবি পাঠাতে, পণ্যের দাম জানতে বা ভর্তির প্রশ্ন করতে পারবেন।",
  },
  {
    q: "What digital services do you handle for students and citizens?",
    qBn: "শিক্ষার্থী ও নাগরিকদের জন্য কী ধরনের ডিজিটাল সেবা আছে?",
    a: "We assist with university admissions, government job applications, e-passport appointments, document formatting, CV design, high-speed printing, passport photos, and digital technical consultations.",
    aBn: "বিশ্ববিদ্যালয় ভর্তি, সরকারি চাকরির আবেদন, ই-পাসপোর্ট, ডকুমেন্ট ফরম্যাটিং, সিভি ডিজাইন, লেজার প্রিন্টিং, পাসপোর্ট ফটো এবং ডিজিটাল পরামর্শ সেবা দেওয়া হয়।",
  },
];

export default function ContactPage() {
  const { isBengali, t } = useLanguage();

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* ── Header ── */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-brand-royal">
            <span>{t("Contact & Support", "যোগাযোগ ও সহায়তা")}</span>
            <span>•</span>
            <span className="font-bengali text-brand-orange">যোগাযোগ</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-royal tracking-tight">
            {t("We are Here to Help", "আমরা সাহায্য করতে প্রস্তুত")}
          </h1>
          <p className={`text-base text-ink-muted leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
            {t(
              "Reach out through our direct hotline, connect with our technicians and educators on WhatsApp, or send an inquiry below.",
              "আমাদের হটলাইনে ফোন করুন, হোয়াটসঅ্যাপে টেকনিশিয়ান ও শিক্ষকদের সাথে যোগাযোগ করুন, অথবা নিচে জিজ্ঞাসা পাঠান।"
            )}
          </p>
        </div>

        <ContactSection />

        {/* ── FAQ ── */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-blue-100 shadow-card space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-orange uppercase tracking-wider mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>{t("Frequently Asked Questions", "সাধারণ জিজ্ঞাসা")}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-royal">
              {t("Common Questions About HijiBusy", "হিজিবিজি সম্পর্কে সাধারণ প্রশ্নসমূহ")}
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-surface-page border border-blue-50 space-y-2">
                <h3 className="text-sm font-bold text-brand-royal">
                  {isBengali ? faq.qBn : faq.q}
                </h3>
                <p className={`text-xs text-ink-muted leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? faq.aBn : faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
