"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { MessageSquare, Mail, Send, CheckCircle } from "lucide-react";

export default function ContactClient() {
  const { t, isBengali } = useLanguage();
  const bn = isBengali ? "font-bengali" : "";
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message from form data
    const text = encodeURIComponent(
      `Hello HijiBusy,\n\nName: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`
    );
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${text}`, "_blank");
    setSent(true);
  };

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      {/* Hero */}
      <section className="border-b border-gray-800 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className={`text-4xl font-bold text-white mb-4 ${bn}`}>
            {t("Contact HijiBusy", "হিজিবিজির সাথে যোগাযোগ করুন")}
          </h1>
          <p className={`text-lg text-gray-400 ${bn}`}>
            {t(
              "Questions about courses, products, or collaboration — reach us on WhatsApp or email. We respond during working hours.",
              "কোর্স, পণ্য বা সহযোগিতা সম্পর্কে প্রশ্ন — WhatsApp বা ইমেইলে যোগাযোগ করুন। আমরা কর্মঘণ্টায় সাড়া দিই।"
            )}
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact methods */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className={`text-lg font-bold text-white mb-5 ${bn}`}>
              {t("Direct Contact", "সরাসরি যোগাযোগ")}
            </h2>

            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gray-900 border border-gray-800 hover:border-emerald-500/30 rounded-xl p-5 transition-all"
            >
              <div className="flex items-center gap-3 mb-2">
                <MessageSquare className="w-5 h-5 text-emerald-400" />
                <span className="font-semibold text-white text-sm">WhatsApp</span>
              </div>
              <p className={`text-sm text-gray-400 ${bn}`}>
                {t("Fastest way to reach us. For course inquiries, product questions, or general support.", "আমাদের সাথে যোগাযোগের দ্রুততম উপায়। কোর্স অনুসন্ধান, পণ্য প্রশ্ন বা সাধারণ সহায়তার জন্য।")}
              </p>
              <span className="text-emerald-400 text-xs font-medium mt-2 block">
                {t("Open WhatsApp →", "WhatsApp খুলুন →")}
              </span>
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="block bg-gray-900 border border-gray-800 hover:border-blue-500/30 rounded-xl p-5 transition-all"
            >
              <div className="flex items-center gap-3 mb-2">
                <Mail className="w-5 h-5 text-blue-400" />
                <span className="font-semibold text-white text-sm">Email</span>
              </div>
              <p className={`text-sm text-gray-400 mb-2 ${bn}`}>
                {t("For detailed inquiries, collaboration, or formal communication.", "বিস্তারিত অনুসন্ধান, সহযোগিতা বা আনুষ্ঠানিক যোগাযোগের জন্য।")}
              </p>
              <span className="text-blue-400 text-xs font-medium">{siteConfig.email}</span>
            </a>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h3 className={`font-semibold text-white text-sm mb-2 ${bn}`}>
                {t("Common inquiries", "সাধারণ অনুসন্ধান")}
              </h3>
              <ul className="space-y-2">
                {[
                  t("Course availability and enrollment", "কোর্সের প্রাপ্যতা ও ভর্তি"),
                  t("Product purchase questions", "পণ্য কেনার প্রশ্ন"),
                  t("Technical support", "টেকনিক্যাল সহায়তা"),
                  t("Business collaboration", "ব্যবসায়িক সহযোগিতা"),
                  t("Affiliate or partner inquiries", "অ্যাফিলিয়েট বা পার্টনার অনুসন্ধান"),
                ].map((item) => (
                  <li key={item} className={`text-sm text-gray-400 flex items-center gap-2 ${bn}`}>
                    <span className="text-blue-500">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <h2 className={`text-lg font-bold text-white mb-5 ${bn}`}>
              {t("Send a Message", "একটি বার্তা পাঠান")}
            </h2>

            {sent ? (
              <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-2xl p-10 text-center">
                <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                <h3 className={`text-lg font-bold text-white mb-2 ${bn}`}>
                  {t("Message sent!", "বার্তা পাঠানো হয়েছে!")}
                </h3>
                <p className={`text-gray-400 text-sm ${bn}`}>
                  {t("Your message was opened in WhatsApp. We'll get back to you during working hours.", "আপনার বার্তা WhatsApp-এ খোলা হয়েছে। আমরা কর্মঘণ্টায় আপনার কাছে ফিরব।")}
                </p>
                <button
                  onClick={() => setSent(false)}
                  className={`mt-5 text-sm text-blue-400 hover:text-blue-300 ${bn}`}
                >
                  {t("Send another message", "আরেকটি বার্তা পাঠান")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={`block text-sm font-medium text-gray-300 mb-2 ${bn}`}>
                      {t("Your name", "আপনার নাম")} <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={`w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${bn}`}
                      placeholder={t("Your full name", "আপনার পুরো নাম")}
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium text-gray-300 mb-2 ${bn}`}>
                      {t("Email address", "ইমেইল ঠিকানা")}
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium text-gray-300 mb-2 ${bn}`}>
                    {t("Subject", "বিষয়")} <span className="text-red-400">*</span>
                  </label>
                  <select
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className={`w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${bn}`}
                  >
                    <option value="">{t("Select a subject", "একটি বিষয় নির্বাচন করুন")}</option>
                    <option value="Course inquiry">{t("Course inquiry", "কোর্স অনুসন্ধান")}</option>
                    <option value="Product question">{t("Product question", "পণ্য প্রশ্ন")}</option>
                    <option value="Technical support">{t("Technical support", "টেকনিক্যাল সহায়তা")}</option>
                    <option value="Collaboration">{t("Collaboration", "সহযোগিতা")}</option>
                    <option value="Other">{t("Other", "অন্যান্য")}</option>
                  </select>
                </div>

                <div>
                  <label className={`block text-sm font-medium text-gray-300 mb-2 ${bn}`}>
                    {t("Message", "বার্তা")} <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none ${bn}`}
                    placeholder={t("Write your message here…", "এখানে আপনার বার্তা লিখুন…")}
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/20 ${bn}`}
                >
                  <Send className="w-4 h-4" />
                  <span>{t("Send via WhatsApp", "WhatsApp-এর মাধ্যমে পাঠান")}</span>
                </button>
                <p className={`text-xs text-gray-500 text-center ${bn}`}>
                  {t(
                    "This opens WhatsApp with your message pre-filled. No data is stored on our servers.",
                    "এটি আপনার বার্তা প্রি-ফিল্ড করে WhatsApp খোলে। আমাদের সার্ভারে কোনো ডেটা সংরক্ষণ করা হয় না।"
                  )}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
