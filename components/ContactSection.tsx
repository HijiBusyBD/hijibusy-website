"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { Phone, MessageSquare, Globe, Mail, MapPin, Send, CheckCircle2, Clock } from "lucide-react";

export default function ContactSection() {
  const { t, isBengali } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = encodeURIComponent(formData.name.trim() || "Customer");
    const phone = encodeURIComponent(formData.phone.trim() || "Not provided");
    const subject = encodeURIComponent(formData.subject);
    const message = encodeURIComponent(formData.message.trim());
    const text = `*New Website Inquiry from ${name}*%0A*Phone:* ${phone}%0A*Area:* ${subject}%0A*Message:* ${message}`;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${text}`, "_blank");
    setSubmitted(true);
  };

  return (
    <section className="py-20 bg-surface-page" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-sky uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-md border border-brand-sky/20 inline-block mb-2">
            {t("Get In Touch", "যোগাযোগ করুন")}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-royalDark tracking-tight">
            {t("Connect with HijiBusy", "হিজিবিজির সাথে যোগাযোগ করুন")}
          </h2>
          <p className={`text-base text-ink-muted mt-2 ${isBengali ? "font-bengali" : ""}`}>
            {t(
              "Whether you need urgent laptop servicing, course registration, hardware supplies, or citizen digital assistance, we are ready to assist.",
              "জরুরি ল্যাপটপ সার্ভিসিং, কোর্স ভর্তি, হার্ডওয়্যার সরবরাহ বা নাগরিক ডিজিটাল সহায়তা — যেকোনো প্রয়োজনে আমরা প্রস্তুত।"
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-card space-y-4">
              <h3 className="text-lg font-bold text-brand-royalDark border-b border-blue-50 pb-3">
                {t("Direct Contact Points", "সরাসরি যোগাযোগ")}
              </h3>

              <div className="space-y-4 text-sm">
                <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-brand-royal flex items-center justify-center flex-shrink-0 group-hover:bg-brand-royal group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-muted font-medium">{t("Direct Hotline", "সরাসরি হটলাইন")}</p>
                    <p className="text-sm font-bold text-brand-royalDark">{siteConfig.phoneDisplay}</p>
                  </div>
                </a>

                <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50/70 hover:bg-emerald-100/70 transition-colors border border-emerald-100">
                  <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-emerald-800 font-medium">{t("Instant WhatsApp Support", "তাৎক্ষণিক হোয়াটসঅ্যাপ সহায়তা")}</p>
                    <p className="text-sm font-bold text-emerald-900">+8801608567339</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-brand-sky flex items-center justify-center flex-shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-muted font-medium">{t("Official Website", "অফিসিয়াল ওয়েবসাইট")}</p>
                    <p className="text-sm font-bold text-brand-royalDark">{siteConfig.domain}</p>
                  </div>
                </div>

                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-ink-body flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-muted font-medium">{t("Official Email", "অফিসিয়াল ইমেইল")}</p>
                    <p className="text-sm font-bold text-brand-royalDark">{siteConfig.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-blue-50 border border-blue-100">
                  <div className="w-10 h-10 rounded-lg bg-white text-rose-500 flex items-center justify-center flex-shrink-0 shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-muted font-medium">{t("Physical Location", "শারীরিক অবস্থান")}</p>
                    <p className="text-xs font-semibold text-brand-royalDark">HijiBusy Biz &amp; Tech Center</p>
                    <p className="text-xs text-ink-muted mt-0.5">Narayanpur Bazar Bus Stand, 1st Floor</p>
                    <p className="text-xs text-ink-muted">Guthia, Wazirpur, Barishal — 8531</p>
                    <a href="https://maps.app.goo.gl/iRAoM7YFov5197mEA" target="_blank" rel="noopener noreferrer" className="text-[11px] text-brand-orange font-semibold hover:underline mt-1 inline-block">
                      {t("View on Google Maps →", "গুগল ম্যাপে দেখুন →")}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-3 pt-1 text-xs text-ink-muted">
                  <Clock className="w-4 h-4 flex-shrink-0" />
                  <span className={isBengali ? "font-bengali" : ""}>{t(siteConfig.workingHours, "শনি–বৃহস্পতি: সকাল ৯টা–রাত ৯টা | শুক্রবার: বিকাল ৩টা–রাত ৯টা")}</span>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-blue-100 shadow-sm bg-white">
              <div className="p-3 bg-blue-50 border-b border-blue-100 flex items-center justify-between text-xs text-ink-muted">
                <span className="font-semibold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  <span>{t("Google Maps Location", "গুগল ম্যাপ অবস্থান")}</span>
                </span>
              </div>
              <div className="relative h-48 bg-blue-50 flex flex-col items-center justify-center text-center p-6">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#0B2D7B_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative z-10 w-12 h-12 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-lg animate-bounce mb-2">
                  <MapPin className="w-6 h-6" />
                </div>
                <p className="relative z-10 text-xs font-bold text-brand-royalDark">HijiBusy Biz &amp; Tech Center</p>
                <p className="relative z-10 text-[11px] text-ink-muted max-w-xs mt-1 font-semibold">
                  Narayanpur Bazar Bus Stand, 1st Floor, Guthia, Wazirpur, Barishal — 8531
                </p>
                <a href="https://maps.app.goo.gl/iRAoM7YFov5197mEA" target="_blank" rel="noopener noreferrer" className="relative z-10 mt-2 text-[11px] font-bold text-brand-orange hover:underline">
                  {t("Open in Google Maps →", "গুগল ম্যাপে খুলুন →")}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-blue-100 shadow-card">
            <h3 className="text-xl font-bold text-brand-royalDark mb-2">
              {t("Send a Direct Message or Service Inquiry", "সরাসরি বার্তা বা সার্ভিস জিজ্ঞাসা পাঠান")}
            </h3>
            <p className={`text-sm text-ink-muted mb-6 ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "Fill out your details below and submit to initiate an instant WhatsApp or direct consultation with our engineering and admissions team.",
                "নিচে তথ্য পূরণ করুন এবং জমা দিন — আমাদের ইঞ্জিনিয়ারিং ও ভর্তি টিমের সাথে তাৎক্ষণিক হোয়াটসঅ্যাপ বা সরাসরি পরামর্শ শুরু করতে।"
              )}
            </p>

            {submitted ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="text-base font-bold text-emerald-900">
                  {t("Inquiry Initiated Successfully!", "জিজ্ঞাসা সফলভাবে পাঠানো হয়েছে!")}
                </h4>
                <p className={`text-xs text-emerald-800 max-w-md mx-auto ${isBengali ? "font-bengali" : ""}`}>
                  {t(
                    `Your WhatsApp message window has opened. You can also call our helpline at ${siteConfig.phoneDisplay}.`,
                    `আপনার হোয়াটসঅ্যাপ বার্তা উইন্ডো খুলেছে। সরাসরি কল করুন: ${siteConfig.phoneDisplay}`
                  )}
                </p>
                <button type="button" onClick={() => setSubmitted(false)} className="mt-3 px-4 py-2 bg-white text-emerald-700 text-xs font-bold rounded-lg border border-emerald-300 hover:bg-emerald-100">
                  {t("Send Another Inquiry", "আরেকটি জিজ্ঞাসা পাঠান")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink-body mb-1.5">
                      {t("Your Name *", "আপনার নাম *")}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t("e.g. Tanvir Ahmed", "যেমন: তানভীর আহমেদ")}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-blue-100 text-sm focus:outline-none focus:border-brand-royal focus:ring-2 focus:ring-brand-royal/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-body mb-1.5">
                      {t("Mobile / WhatsApp *", "মোবাইল / হোয়াটসঅ্যাপ *")}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="01700-000000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-blue-100 text-sm focus:outline-none focus:border-brand-royal focus:ring-2 focus:ring-brand-royal/10 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-body mb-1.5">
                    {t("Area of Interest / Service Category", "আগ্রহের বিষয় / সেবার ধরন")}
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-blue-100 text-sm focus:outline-none focus:border-brand-royal focus:ring-2 focus:ring-brand-royal/10 transition-all bg-white"
                  >
                    <option value="Computer & Laptop Repair">{t("Sales & Service: Computer / Laptop Repair", "বিক্রয় ও সার্ভিস: কম্পিউটার / ল্যাপটপ মেরামত")}</option>
                    <option value="Hardware & Peripherals Purchase">{t("Store: Laptops, Desktops & Hardware Purchase", "স্টোর: ল্যাপটপ, ডেস্কটপ ও হার্ডওয়্যার ক্রয়")}</option>
                    <option value="AI & Generative AI Course">{t("Training: AI & Generative AI Course", "ট্রেনিং: AI ও জেনারেটিভ AI কোর্স")}</option>
                    <option value="Cloud Computing & AWS">{t("Training: Cloud Computing & AWS", "ট্রেনিং: ক্লাউড কম্পিউটিং ও AWS")}</option>
                    <option value="Linux & DevOps Bootcamp">{t("Training: Linux & DevOps Bootcamp", "ট্রেনিং: লিনাক্স ও DevOps বুটক্যাম্প")}</option>
                    <option value="Computer Fundamentals">{t("Training: Computer Fundamentals", "ট্রেনিং: কম্পিউটার বেসিক")}</option>
                    <option value="Citizen Digital Services">{t("Digital Services: Online Forms, Print & Scanning", "ডিজিটাল সেবা: অনলাইন ফর্ম, প্রিন্ট ও স্ক্যানিং")}</option>
                    <option value="General Consultation">{t("General Technical Consultation", "সাধারণ প্রযুক্তি পরামর্শ")}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-body mb-1.5">
                    {t("How can we help you? *", "আপনি কী জানতে চান? *")}
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={t(
                      "Describe your device issue, training inquiry, or product specification...",
                      "আপনার ডিভাইসের সমস্যা, ট্রেনিং জিজ্ঞাসা বা পণ্যের বিবরণ লিখুন..."
                    )}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-blue-100 text-sm focus:outline-none focus:border-brand-royal focus:ring-2 focus:ring-brand-royal/10 transition-all"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-royal hover:bg-brand-royalLight text-white font-semibold text-sm shadow-md transition-all duration-200"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t("Send Message & Connect on WhatsApp", "বার্তা পাঠান ও হোয়াটসঅ্যাপে যোগাযোগ করুন")}</span>
                  </button>
                  <p className={`text-[11px] text-ink-muted text-center mt-2.5 ${isBengali ? "font-bengali" : ""}`}>
                    {t(
                      `Instant reply available during operating hours (${siteConfig.workingHours}).`,
                      `কর্মঘণ্টায় তাৎক্ষণিক উত্তর পাওয়া যায় (শনি–বৃহস্পতি ৯টা–৯টা, শুক্রবার ৩টা–৯টা)।`
                    )}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
