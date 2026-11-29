"use client";

import React, { useState } from "react";
import { siteConfig, servicesList } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import RepairEstimator from "@/components/RepairEstimator";
import {
  Wrench,
  Laptop,
  Smartphone,
  Cpu,
  Terminal,
  Wifi,
  Printer,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MessageSquare,
  Search,
} from "lucide-react";

export default function ServicesPage() {
  const { isBengali, t } = useLanguage();
  const [deviceType, setDeviceType] = useState("Laptop / Desktop");
  const [issueSummary, setIssueSummary] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [repairCode, setRepairCode] = useState("");
  const [lookupMessage, setLookupMessage] = useState("");

  const handleBookService = (e: React.FormEvent) => {
    e.preventDefault();
    const device = encodeURIComponent(deviceType);
    const phone = encodeURIComponent(contactPhone.trim() || "Not provided");
    const issue = encodeURIComponent(issueSummary.trim());
    const message =
      encodeURIComponent("*Service Request from Website*\n*Device:* ") +
      device +
      encodeURIComponent("\n*Phone:* ") + phone +
      encodeURIComponent("\n*Issue:* ") + issue;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${message}`, "_blank");
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const code = repairCode.trim().toUpperCase();
    if (!code) return;
    const msg = encodeURIComponent(
      `*Repair Status Enquiry*\n*Job ID:* ${code}\n\nHello HijiBusy Team, please provide an update on the above job ticket.`
    );
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${msg}`, "_blank");
    setLookupMessage(
      isBengali
        ? `Job ID ${code} সহ হোয়াটসঅ্যাপ খোলা হয়েছে। কর্মঘণ্টায় আমাদের টেকনিশিয়ান আপনাকে আপডেট জানাবেন।`
        : `Opened WhatsApp with Job ID ${code}. Our technician will reply with a live status update during operating hours.`
    );
  };

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* ── Header ── */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-brand-royal">
            <Wrench className="w-3.5 h-3.5" />
            <span>{t("Sales & Service Center", "সেলস ও সার্ভিস সেন্টার")}</span>
            <span>•</span>
            <span className="font-bengali text-brand-blue">সেলস ও সার্ভিস</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-royal tracking-tight">
            {t(
              "Professional Computer & IT Engineering Services",
              "পেশাদার কম্পিউটার ও আইটি ইঞ্জিনিয়ারিং সেবা"
            )}
          </h1>
          <p className={`text-base text-ink-muted leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
            {t(
              "From chip-level motherboard diagnostics to enterprise LAN network installations, our certified technicians solve tech issues right the first time.",
              "চিপ-লেভেল মাদারবোর্ড মেরামত থেকে শুরু করে অফিস নেটওয়ার্কিং — আমাদের অভিজ্ঞ ইঞ্জিনিয়াররা আপনার প্রযুক্তি ডিভাইসের সঠিক সমাধান প্রদান করেন।"
            )}
          </p>
        </div>

        {/* ── Repair Estimator ── */}
        <RepairEstimator />

        {/* ── 4-Step Process ── */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-blue-100 shadow-card">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl font-bold text-brand-royal">
              {t("Our Transparent Service Process", "আমাদের স্বচ্ছ ও নিরাপদ সার্ভিসিং ধাপসমূহ")}
            </h2>
            <p className={`text-xs text-ink-muted mt-1 ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "We never perform repairs without your prior approval. Complete peace of mind guaranteed.",
                "আপনার সম্মতি ছাড়া কোনো যন্ত্রাংশ পরিবর্তন করা হয় না। শতভাগ স্বচ্ছতার নিশ্চয়তা।"
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01", color: "text-brand-orange bg-orange-50",
                title: t("Diagnostic Inspection", "প্রাথমিক পর্যবেক্ষণ ও টেস্ট"),
                desc: t(
                  "Initial hardware bench testing to identify the exact root cause of hardware or software failure.",
                  "হার্ডওয়্যার বা সফটওয়্যার ত্রুটির মূল কারণ চিহ্নিত করতে প্রাথমিক ডায়াগনস্টিক টেস্ট।"
                ),
              },
              {
                step: "02", color: "text-brand-blue bg-blue-50",
                title: t("Clear Quote & Approval", "কোটেশন ও গ্রাহকের সম্মতি"),
                desc: t(
                  "We clearly inform you of component options, exact turnaround time, and total cost before any work begins.",
                  "কাজের সময় ও খরচ স্পষ্টভাবে জানিয়ে আপনার অনুমতি নেওয়ার পর কাজ শুরু করা হয়।"
                ),
              },
              {
                step: "03", color: "text-indigo-600 bg-indigo-50",
                title: t("Precision Servicing", "দক্ষ কারিগরি মেরামত"),
                desc: t(
                  "Trained technicians use anti-static ESD workstations, premium soldering, and authentic spare parts.",
                  "ইএসডি ওয়ার্কস্টেশনে অরিজিনাল স্পেয়ার পার্টস ও সতর্কতার সাথে মেরামত সম্পাদন।"
                ),
              },
              {
                step: "04", color: "text-emerald-600 bg-emerald-50",
                title: t("Stress Test & Warranty", "কোয়ালিটি টেস্ট ও ওয়ারেন্টি"),
                desc: t(
                  "Post-repair burn-in testing and thermal checks. Handed back with a service guarantee for your security.",
                  "হ্যান্ডওভারের আগে স্ট্রেস টেস্ট এবং রিপেয়ার নিশ্চয়তা ওয়ারেন্টি প্রদান।"
                ),
              },
            ].map((s) => (
              <div key={s.step} className="p-5 rounded-2xl bg-surface-page border border-blue-50 space-y-2">
                <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${s.color}`}>
                  {t(`Step ${s.step}`, `ধাপ ${s.step}`)}
                </span>
                <h3 className="text-sm font-bold text-brand-royal">{s.title}</h3>
                <p className={`text-xs text-ink-muted leading-relaxed ${isBengali ? "font-bengali" : ""}`}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Service Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-6 border border-blue-100 hover:border-brand-royal/40 shadow-card hover:shadow-cardHover transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-brand-royal">
                    {service.icon === "laptop"     && <Laptop     className="w-6 h-6 text-brand-royal" />}
                    {service.icon === "smartphone" && <Smartphone className="w-6 h-6 text-brand-blue" />}
                    {service.icon === "cpu"        && <Cpu        className="w-6 h-6 text-indigo-600" />}
                    {service.icon === "terminal"   && <Terminal   className="w-6 h-6 text-ink-body" />}
                    {service.icon === "wifi"       && <Wifi       className="w-6 h-6 text-blue-600" />}
                    {service.icon === "printer"    && <Printer    className="w-6 h-6 text-emerald-600" />}
                  </div>
                  <span className={`text-[11px] font-semibold text-brand-blue bg-blue-50 px-2 py-0.5 rounded font-bengali ${isBengali ? "hidden" : ""}`}>
                    {service.bengaliTitle}
                  </span>
                </div>

                <h3 className={`text-lg font-bold text-brand-royal mb-2 ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? service.bengaliTitle : service.title}
                </h3>
                <p className={`text-xs text-ink-muted leading-relaxed mb-4 ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? (service.bengaliDescription ?? service.description) : service.description}
                </p>

                <div className="space-y-1.5 pt-3 border-t border-blue-50 mb-6">
                  {(isBengali ? (service.bengaliCapabilities ?? service.capabilities) : service.capabilities).map((c, i) => (
                    <div key={i} className={`flex items-start gap-2 text-xs text-ink-muted ${isBengali ? "font-bengali" : ""}`}>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-blue-50 flex items-center justify-between gap-3">
                <span className="text-[11px] text-ink-muted flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{service.turnaround}</span>
                </span>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello HijiBusy, I would like to request service for: " + service.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{t("Book Service", "বুকিং দিন")}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ── Booking + Tracker ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Booking form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-blue-100 shadow-card">
            <div className="flex items-center gap-2 text-brand-orange font-semibold text-xs mb-1">
              <Wrench className="w-4 h-4" />
              <span>{t("Priority Technical Booking", "অগ্রাধিকার টেকনিক্যাল বুকিং")}</span>
            </div>
            <h3 className="text-xl font-bold text-brand-royal mb-2">
              {t("Schedule a Repair or IT Consultation", "মেরামত বা টেকনিক্যাল পরামর্শ শিডিউল করুন")}
            </h3>
            <p className={`text-xs text-ink-muted mb-6 ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "Tell us what device you need serviced. We will schedule a priority bench inspection and provide an upfront quotation.",
                "আপনার ডিভাইসের তথ্য দিন। আমাদের প্রতিনিধি দ্রুত যোগাযোগ করে অগ্রাধিকার ডায়াগনস্টিক টেস্টের ব্যবস্থা করবেন।"
              )}
            </p>

            <form onSubmit={handleBookService} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-ink-body mb-1">
                  {t("Select Device / Service *", "ডিভাইস বা সেবার ধরন নির্বাচন করুন *")}
                </label>
                <select
                  value={deviceType}
                  onChange={(e) => setDeviceType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-blue-100 text-sm focus:outline-none focus:border-brand-orange bg-white"
                >
                  <option value="Laptop / Notebook Repair">Laptop / Notebook (Display, Motherboard, Battery)</option>
                  <option value="Desktop PC Troubleshooting">Desktop PC (No Display, Overheating, Blue Screen)</option>
                  <option value="Smartphone / Tablet Repair">Smartphone / Tablet Servicing</option>
                  <option value="SSD & RAM Upgrade">SSD / RAM Upgrade &amp; OS Migration</option>
                  <option value="Office Network & Wi-Fi Setup">Office LAN / Wi-Fi Setup &amp; Maintenance</option>
                  <option value="Printer Servicing">Printer Servicing &amp; Cartridge Maintenance</option>
                  <option value="Data Recovery">Data Recovery from Corrupted Drive</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-ink-body mb-1">
                  {t("Your Mobile / WhatsApp Number *", "আপনার মোবাইল / হোয়াটসঅ্যাপ নম্বর *")}
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 01608-567339"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-blue-100 text-sm focus:outline-none focus:border-brand-orange"
                />
              </div>

              <div>
                <label className="block font-semibold text-ink-body mb-1">
                  {t("Describe the Symptoms / Issue *", "সমস্যার সংক্ষিপ্ত বিবরণ লিখুন *")}
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder={t(
                    "e.g. Laptop turns on but screen remains black; fan makes grinding noise...",
                    "যেমন: ল্যাপটপ অন হচ্ছে কিন্তু ডিসপ্লে কালো, ফ্যানে অস্বাভাবিক শব্দ..."
                  )}
                  value={issueSummary}
                  onChange={(e) => setIssueSummary(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-blue-100 text-sm focus:outline-none focus:border-brand-orange"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm shadow-md transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t("Submit Service Ticket on WhatsApp", "হোয়াটসঅ্যাপে সার্ভিস রিকোয়েস্ট পাঠান")}</span>
              </button>
            </form>
          </div>

          {/* Repair tracker */}
          <div className="lg:col-span-5 bg-brand-royalDark text-white p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
            <div className="flex items-center gap-2 text-brand-orange text-xs font-semibold">
              <Search className="w-4 h-4" />
              <span>{t("Service Tracker", "সার্ভিস ট্র্যাকার")}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold">{t("Track Repair Status", "মেরামত অগ্রগতি ট্র্যাক করুন")}</h3>
              <p className={`text-xs text-blue-300 mt-1 ${isBengali ? "font-bengali" : ""}`}>
                {t(
                  "Have an ongoing service ticket? Enter your job sheet number to view real-time diagnostics.",
                  "আপনার মেরামত রসিদ নম্বর লিখে তাৎক্ষণিক ডায়াগনস্টিক ও কাজের বর্তমান অবস্থা যাচাই করুন।"
                )}
              </p>
            </div>

            <form onSubmit={handleLookup} className="space-y-3">
              <input
                type="text"
                placeholder="Enter Job ID (e.g. HB-8421)"
                value={repairCode}
                onChange={(e) => setRepairCode(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/20 text-sm text-white placeholder-blue-400 focus:outline-none focus:border-brand-orange"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-xs transition-colors"
              >
                {t("Check Repair Status", "স্ট্যাটাস দেখুন")}
              </button>
            </form>

            {lookupMessage && (
              <div className="p-3.5 rounded-xl bg-white/5 border border-brand-orange/30 text-xs text-blue-200">
                {lookupMessage}
              </div>
            )}

            <div className="pt-4 border-t border-white/10 text-xs text-blue-300 space-y-2">
              <div className="flex items-center gap-2 text-blue-100">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{t("Emergency Breakdown Assistance Available", "জরুরি ব্রেকডাউন সহায়তা প্রস্তুত")}</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                {t("For urgent server or network down events, call: ", "অফিসের সার্ভার বা নেটওয়ার্ক ডাউন হলে সরাসরি হটলাইনে যোগাযোগ করুন: ")}
                <a href={`tel:${siteConfig.phone}`} className="text-brand-orange font-bold hover:underline">
                  {siteConfig.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
