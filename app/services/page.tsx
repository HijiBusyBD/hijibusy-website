"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/siteData";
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
  PhoneCall,
  Search,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { servicesList } from "@/data/siteData";


export default function ServicesPage() {
  const { isBengali, t } = useLanguage();
  const [deviceType, setDeviceType] = useState("Laptop / Desktop");
  const [issueSummary, setIssueSummary] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [repairCode, setRepairCode] = useState("");
  const [lookupMessage, setLookupMessage] = useState("");

  const handleBookService = (e: React.FormEvent) => {
    e.preventDefault();
    // All user-supplied values are encoded individually to prevent injection.
    const device = encodeURIComponent(deviceType);
    const phone = encodeURIComponent(contactPhone.trim() || "Not provided");
    const issue = encodeURIComponent(issueSummary.trim());
    const message = encodeURIComponent(
      `*Service Request from Website*\n*Device:* `
    ) + device + encodeURIComponent(`\n*Phone:* `) + phone + encodeURIComponent(`\n*Issue:* `) + issue;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${message}`, "_blank");
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const code = repairCode.trim().toUpperCase();
    if (!code) return;
    // No backend yet — open a pre-filled WhatsApp status enquiry instead of returning fake data.
    const msg = encodeURIComponent(`*Repair Status Enquiry*\n*Job ID:* ${code}\n\nHello HijiBusy Team, please provide an update on the above job ticket.`);
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${msg}`, "_blank");
    setLookupMessage(
      `Opened WhatsApp with Job ID ${code}. Our technician will reply with a live status update during operating hours.`
    );
  };

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/60 text-xs font-semibold text-cyan-dark">
            <Wrench className="w-3.5 h-3.5" />
            <span>Sales &amp; Service Center</span>
            <span>•</span>
            <span className="font-bengali">সেলস ও সার্ভিস সেন্টার</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-navy-800 tracking-tight">
            {t(
              "Professional Computer & IT Engineering Services",
              "à¦ªà§à¦°à¦«à§‡à¦¶à¦¨à¦¾à¦² à¦•à¦®à§à¦ªà¦¿à¦‰à¦Ÿà¦¾à¦° à¦“ à¦†à¦‡à¦Ÿà¦¿ à¦‡à¦žà§à¦œà¦¿à¦¨à¦¿à§Ÿà¦¾à¦°à¦¿à¦‚ à¦¸à§‡à¦¬à¦¾"
            )}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            {t(
              "From precision micro-soldering and chip-level motherboard diagnostics to enterprise LAN network installations, our certified technicians solve tech issues right the first time.",
              "à¦šà¦¿à¦ª-à¦²à§‡à¦­à§‡à¦² à¦®à¦¾à¦¦à¦¾à¦°à¦¬à§‹à¦°à§à¦¡ à¦®à§‡à¦°à¦¾à¦®à¦¤ à¦¥à§‡à¦•à§‡ à¦¶à§à¦°à§ à¦•à¦°à§‡ à¦…à¦«à¦¿à¦¸ à¦¨à§‡à¦Ÿà¦“à§Ÿà¦¾à¦°à§à¦•à¦¿à¦‚â€”à¦†à¦®à¦¾à¦¦à§‡à¦° à¦…à¦­à¦¿à¦œà§à¦ž à¦‡à¦žà§à¦œà¦¿à¦¨à¦¿à§Ÿà¦¾à¦°à¦°à¦¾ à¦†à¦ªà¦¨à¦¾à¦° à¦ªà§à¦°à¦¯à§à¦•à§à¦¤à¦¿ à¦¡à¦¿à¦­à¦¾à¦‡à¦¸à§‡à¦° à¦¸à¦ à¦¿à¦• à¦¸à¦®à¦¾à¦§à¦¾à¦¨ à¦ªà§à¦°à¦¦à¦¾à¦¨ à¦•à¦°à§‡à¦¨à¥¤"
            )}
          </p>
        </div>

        {/* Interactive Repair Turnaround & Cost Estimator Component */}
        <RepairEstimator />

        {/* 4-Step Repair Workflow */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl font-bold text-navy-800">
              {t("Our Transparent Service Process", "à¦†à¦®à¦¾à¦¦à§‡à¦° à¦¸à§à¦¬à¦šà§à¦› à¦“ à¦¨à¦¿à¦°à¦¾à¦ªà¦¦ à¦¸à¦¾à¦°à§à¦­à¦¿à¦¸à¦¿à¦‚ à¦§à¦¾à¦ªà¦¸à¦®à§‚à¦¹")}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {t(
                "We never perform repairs without your prior approval. Complete peace of mind guaranteed.",
                "à¦†à¦ªà¦¨à¦¾à¦° à¦¸à¦®à§à¦®à¦¤à¦¿ à¦›à¦¾à§œà¦¾ à¦•à§‹à¦¨à§‹ à¦¯à¦¨à§à¦¤à§à¦°à¦¾à¦‚à¦¶ à¦ªà¦°à¦¿à¦¬à¦°à§à¦¤à¦¨ à¦•à¦°à¦¾ à¦¹à§Ÿ à¦¨à¦¾à¥¤ à¦¶à¦¤à¦­à¦¾à¦— à¦¸à§à¦¬à¦šà§à¦›à¦¤à¦¾à¦° à¦¨à¦¿à¦¶à§à¦šà§Ÿà¦¤à¦¾à¥¤"
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="p-5 rounded-2xl bg-surface-light border border-slate-200 space-y-2">
              <span className="text-xs font-bold font-mono text-electric-600 bg-electric-50 px-2 py-0.5 rounded">
                Step 01
              </span>
              <h3 className="text-sm font-bold text-navy-800">
                {t("Diagnostic Inspection", "à¦ªà§à¦°à¦¾à¦¥à¦®à¦¿à¦• à¦ªà¦°à§à¦¯à¦¬à§‡à¦•à§à¦·à¦£ à¦“ à¦Ÿà§‡à¦¸à§à¦Ÿ")}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t(
                  "Initial hardware bench testing to identify the exact root cause of hardware or software failure.",
                  "à¦¹à¦¾à¦°à§à¦¡à¦“à¦¯à¦¼à§à¦¯à¦¾à¦° à¦¬à¦¾ à¦¸à¦«à¦Ÿà¦“à¦¯à¦¼à§à¦¯à¦¾à¦° à¦¤à§à¦°à§à¦Ÿà¦¿à¦° à¦®à§‚à¦² à¦•à¦¾à¦°à¦£ à¦šà¦¿à¦¹à§à¦¨à¦¿à¦¤ à¦•à¦°à¦¤à§‡ à¦ªà§à¦°à¦¾à¦¥à¦®à¦¿à¦• à¦¡à¦¾à§Ÿà¦¾à¦—à¦¨à¦¸à§à¦Ÿà¦¿à¦• à¦Ÿà§‡à¦¸à§à¦Ÿà¥¤"
                )}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-light border border-slate-200 space-y-2">
              <span className="text-xs font-bold font-mono text-cyan-dark bg-cyan-50 px-2 py-0.5 rounded">
                Step 02
              </span>
              <h3 className="text-sm font-bold text-navy-800">
                {t("Clear Quote & Approval", "à¦•à§‹à¦Ÿà§‡à¦¶à¦¨ à¦“ à¦—à§à¦°à¦¾à¦¹à¦•à§‡à¦° à¦¸à¦®à§à¦®à¦¤à¦¿")}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t(
                  "We clearly inform you of component options, exact turnaround time, and total cost before any work begins.",
                  "à¦•à¦¾à¦œà§‡à¦° à¦¸à¦®à§Ÿ à¦“ à¦–à¦°à¦š à¦¸à§à¦ªà¦·à§à¦Ÿà¦­à¦¾à¦¬à§‡ à¦œà¦¾à¦¨à¦¿à§Ÿà§‡ à¦†à¦ªà¦¨à¦¾à¦° à¦…à¦¨à§à¦®à¦¤à¦¿ à¦¨à§‡à¦“à§Ÿà¦¾à¦° à¦ªà¦° à¦•à¦¾à¦œ à¦¶à§à¦°à§ à¦•à¦°à¦¾ à¦¹à§Ÿà¥¤"
                )}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-light border border-slate-200 space-y-2">
              <span className="text-xs font-bold font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                Step 03
              </span>
              <h3 className="text-sm font-bold text-navy-800">
                {t("Precision Servicing", "à¦¦à¦•à§à¦· à¦•à¦¾à¦°à¦¿à¦—à¦°à¦¿ à¦®à§‡à¦°à¦¾à¦®à¦¤")}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t(
                  "Trained technicians use anti-static ESD workstations, premium soldering, and authentic spare parts.",
                  "à¦‡à¦à¦¸à¦¡à¦¿ à¦“à§Ÿà¦¾à¦°à§à¦•à¦¸à§à¦Ÿà§‡à¦¶à¦¨à§‡ à¦…à¦°à¦¿à¦œà¦¿à¦¨à¦¾à¦² à¦¸à§à¦ªà§‡à§Ÿà¦¾à¦° à¦ªà¦¾à¦°à§à¦Ÿà¦¸ à¦“ à¦¸à¦¤à¦°à§à¦•à¦¤à¦¾à¦° à¦¸à¦¾à¦¥à§‡ à¦®à§‡à¦°à¦¾à¦®à¦¤ à¦¸à¦®à§à¦ªà¦¾à¦¦à¦¨à¥¤"
                )}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-light border border-slate-200 space-y-2">
              <span className="text-xs font-bold font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                Step 04
              </span>
              <h3 className="text-sm font-bold text-navy-800">
                {t("Stress Test & Warranty", "à¦•à§‹à§Ÿà¦¾à¦²à¦¿à¦Ÿà¦¿ à¦Ÿà§‡à¦¸à§à¦Ÿ à¦“ à¦“à§Ÿà¦¾à¦°à§‡à¦¨à§à¦Ÿà¦¿")}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t(
                  "Post-repair burn-in testing and thermal checks. Handed back with a service guarantee for your security.",
                  "à¦¹à§à¦¯à¦¾à¦¨à§à¦¡à¦“à¦­à¦¾à¦°à§‡à¦° à¦†à¦—à§‡ à¦¸à§à¦Ÿà§à¦°à§‡à¦¸ à¦Ÿà§‡à¦¸à§à¦Ÿ à¦à¦¬à¦‚ à¦°à¦¿à¦ªà§‡à§Ÿà¦¾à¦° à¦¨à¦¿à¦¶à§à¦šà§Ÿà¦¤à¦¾ à¦“à§Ÿà¦¾à¦°à§‡à¦¨à§à¦Ÿà¦¿ à¦ªà§à¦°à¦¦à¦¾à¦¨à¥¤"
                )}
              </p>
            </div>
          </div>
        </div>

        {/* 6 Core Service Offerings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-cyan-accent shadow-card hover:shadow-cardHover transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-electric-600">
                    {service.icon === "laptop" && <Laptop className="w-6 h-6 text-electric-600" />}
                    {service.icon === "smartphone" && <Smartphone className="w-6 h-6 text-cyan-dark" />}
                    {service.icon === "cpu" && <Cpu className="w-6 h-6 text-indigo-600" />}
                    {service.icon === "terminal" && <Terminal className="w-6 h-6 text-slate-700" />}
                    {service.icon === "wifi" && <Wifi className="w-6 h-6 text-blue-600" />}
                    {service.icon === "printer" && <Printer className="w-6 h-6 text-emerald-600" />}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded font-bengali">
                    {service.bengaliTitle}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-navy-800 mb-2">
                  {isBengali ? service.bengaliTitle : service.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">{service.description}</p>

                <div className="space-y-1.5 pt-3 border-t border-slate-100 mb-6">
                  {service.capabilities.map((c, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{service.turnaround}</span>
                </span>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20HijiBusy%20Team%2C%20I%20would%20like%20to%20request%20service%20for%3A%20${encodeURIComponent(service.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{isBengali ? "à¦¬à§à¦•à¦¿à¦‚ à¦¦à¦¿à¦¨" : "Book Service"}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Two-Column: Quick Booking Form & Repair Status Lookup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Quick Booking Form (7 cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-card">
            <div className="flex items-center gap-2 text-electric-600 font-semibold text-xs mb-1">
              <Wrench className="w-4 h-4" />
              <span>{isBengali ? "à¦…à¦—à§à¦°à¦¾à¦§à¦¿à¦•à¦¾à¦° à¦Ÿà§‡à¦•à¦¨à¦¿à¦•à§à¦¯à¦¾à¦² à¦¬à§à¦•à¦¿à¦‚" : "Priority Technical Booking"}</span>
            </div>
            <h3 className="text-xl font-bold text-navy-800 mb-2">
              {isBengali ? "à¦®à§‡à¦°à¦¾à¦®à¦¤ à¦¬à¦¾ à¦Ÿà§‡à¦•à¦¨à¦¿à¦•à§à¦¯à¦¾à¦² à¦ªà¦°à¦¾à¦®à¦°à§à¦¶ à¦¶à¦¿à¦¡à¦¿à¦‰à¦² à¦•à¦°à§à¦¨" : "Schedule a Repair or IT Consultation"}
            </h3>
            <p className="text-xs text-slate-600 mb-6">
              {isBengali
                ? "à¦†à¦ªà¦¨à¦¾à¦° à¦¡à¦¿à¦­à¦¾à¦‡à¦¸à§‡à¦° à¦¤à¦¥à§à¦¯ à¦¦à¦¿à¦¨à¥¤ à¦†à¦®à¦¾à¦¦à§‡à¦° à¦ªà§à¦°à¦¤à¦¿à¦¨à¦¿à¦§à¦¿ à¦¦à§à¦°à§à¦¤ à¦¯à§‹à¦—à¦¾à¦¯à§‹à¦— à¦•à¦°à§‡ à¦…à¦—à§à¦°à¦¾à¦§à¦¿à¦•à¦¾à¦° à¦¡à¦¾à§Ÿà¦¾à¦—à¦¨à¦¸à§à¦Ÿà¦¿à¦• à¦Ÿà§‡à¦¸à§à¦Ÿà§‡à¦° à¦¬à§à¦¯à¦¬à¦¸à§à¦¥à¦¾ à¦•à¦°à¦¬à§‡à¦¨à¥¤"
                : "Tell us what device you need serviced. We will schedule a priority bench inspection and provide an upfront quotation."}
            </p>

            <form onSubmit={handleBookService} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  {isBengali ? "à¦¡à¦¿à¦­à¦¾à¦‡à¦¸ à¦¬à¦¾ à¦¸à§‡à¦¬à¦¾à¦° à¦§à¦°à¦¨ à¦¨à¦¿à¦°à§à¦¬à¦¾à¦šà¦¨ à¦•à¦°à§à¦¨ *" : "Select Device / Service *"}
                </label>
                <select
                  value={deviceType}
                  onChange={(e) => setDeviceType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-100 bg-white"
                >
                  <option value="Laptop / Notebook Repair">Laptop / Notebook (Display, Motherboard, Battery)</option>
                  <option value="Desktop PC Troubleshooting">Desktop PC (No Display, Overheating, Blue Screen)</option>
                  <option value="Smartphone / Tablet Repair">Smartphone / Tablet Servicing</option>
                  <option value="SSD & RAM Upgrade">SSD / RAM Upgrade &amp; OS Migration</option>
                  <option value="Office Network & Wi-Fi Setup">Office LAN / Wi-Fi Setup &amp; Maintenance</option>
                  <option value="Printer Servicing & Cartridge">Printer Servicing &amp; Cartridge Maintenance</option>
                  <option value="Data Recovery">Data Recovery from Corrupted Drive</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  {isBengali ? "à¦†à¦ªà¦¨à¦¾à¦° à¦®à§‹à¦¬à¦¾à¦‡à¦² / à¦¹à§‹à§Ÿà¦¾à¦Ÿà¦¸à¦…à§à¦¯à¦¾à¦ª à¦¨à¦®à§à¦¬à¦° *" : "Your Mobile / WhatsApp Number *"}
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 01608-567339"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-100"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  {isBengali ? "à¦¸à¦®à¦¸à§à¦¯à¦¾à¦° à¦¸à¦‚à¦•à§à¦·à¦¿à¦ªà§à¦¤ à¦¬à¦¿à¦¬à¦°à¦£ à¦²à¦¿à¦–à§à¦¨ *" : "Describe the Symptoms / Issue *"}
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder={
                    isBengali
                      ? "à¦¯à§‡à¦®à¦¨: à¦²à§à¦¯à¦¾à¦ªà¦Ÿà¦ª à¦…à¦¨ à¦¹à¦šà§à¦›à§‡ à¦•à¦¿à¦¨à§à¦¤à§ à¦¡à¦¿à¦¸à¦ªà§à¦²à§‡ à¦•à¦¾à¦²à§‹, à¦«à§à¦¯à¦¾à¦¨à§‡ à¦…à¦¸à§à¦¬à¦¾à¦­à¦¾à¦¬à¦¿à¦• à¦¶à¦¬à§à¦¦..."
                      : "e.g. Laptop turns on but screen remains black; fan makes grinding noise..."
                  }
                  value={issueSummary}
                  onChange={(e) => setIssueSummary(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-electric-600 focus:ring-2 focus:ring-electric-100"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-electric-600 hover:bg-electric-700 text-white font-bold text-sm shadow-md transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>
                  {isBengali ? "à¦¹à§‹à§Ÿà¦¾à¦Ÿà¦¸à¦…à§à¦¯à¦¾à¦ªà§‡ à¦¸à¦¾à¦°à§à¦­à¦¿à¦¸ à¦°à¦¿à¦•à§‹à¦¯à¦¼à§‡à¦¸à§à¦Ÿ à¦ªà¦¾à¦ à¦¾à¦¨" : "Submit Service Ticket on WhatsApp"}
                </span>
              </button>
            </form>
          </div>

          {/* Ticket Status Lookup (5 cols) */}
          <div className="lg:col-span-5 bg-navy-800 text-white p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
            <div className="flex items-center gap-2 text-cyan-accent text-xs font-semibold">
              <Search className="w-4 h-4" />
              <span>{isBengali ? "à¦¸à¦¾à¦°à§à¦­à¦¿à¦¸ à¦Ÿà§à¦°à§à¦¯à¦¾à¦•à¦¾à¦°" : "Service Tracker"}</span>
            </div>

            <div>
              <h3 className="text-xl font-bold">
                {isBengali ? "à¦®à§‡à¦°à¦¾à¦®à¦¤ à¦…à¦—à§à¦°à¦—à¦¤à¦¿ à¦Ÿà§à¦°à§à¦¯à¦¾à¦• à¦•à¦°à§à¦¨" : "Track Repair Status"}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {t(
                  "Have an ongoing service ticket? Enter your job sheet number to view real-time diagnostics.",
                  "à¦†à¦ªà¦¨à¦¾à¦° à¦®à§‡à¦°à¦¾à¦®à¦¤ à¦°à¦¸à¦¿à¦¦ à¦¨à¦®à§à¦¬à¦° à¦²à¦¿à¦–à§‡ à¦¤à¦¾à§Žà¦•à§à¦·à¦£à¦¿à¦• à¦¡à¦¾à§Ÿà¦¾à¦—à¦¨à¦¸à§à¦Ÿà¦¿à¦• à¦“ à¦•à¦¾à¦œà§‡à¦° à¦¬à¦°à§à¦¤à¦®à¦¾à¦¨ à¦…à¦¬à¦¸à§à¦¥à¦¾ à¦¯à¦¾à¦šà¦¾à¦‡ à¦•à¦°à§à¦¨à¥¤"
                )}
              </p>
            </div>

            <form onSubmit={handleLookup} className="space-y-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter Job ID (e.g. HB-8421)"
                  value={repairCode}
                  onChange={(e) => setRepairCode(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-accent"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-cyan-accent hover:bg-cyan-400 text-navy-900 font-bold text-xs transition-colors"
              >
                {isBengali ? "à¦¸à§à¦Ÿà§à¦¯à¦¾à¦Ÿà¦¾à¦¸ à¦¦à§‡à¦–à§à¦¨" : "Check Repair Status"}
              </button>
            </form>

            {lookupMessage && (
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-cyan-accent/30 text-xs text-cyan-200">
                {lookupMessage}
              </div>
            )}

            <div className="pt-4 border-t border-slate-700/80 text-xs text-slate-400 space-y-2">
              <div className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>
                  {isBengali ? "à¦œà¦°à§à¦°à¦¿ à¦¬à§à¦°à§‡à¦•à¦¡à¦¾à¦‰à¦¨ à¦¸à¦¹à¦¾à§Ÿà¦¤à¦¾ à¦ªà§à¦°à¦¸à§à¦¤à§à¦¤" : "Emergency Breakdown Assistance Available"}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed">
                {isBengali
                  ? "à¦…à¦«à¦¿à¦¸ à¦¬à¦¾ à¦ªà§à¦°à¦¤à¦¿à¦·à§à¦ à¦¾à¦¨à§‡à¦° à¦¸à¦¾à¦°à§à¦­à¦¾à¦° à¦“ à¦¨à§‡à¦Ÿà¦“à§Ÿà¦¾à¦°à§à¦• à¦¡à¦¾à¦‰à¦¨ à¦¹à¦²à§‡ à¦¸à¦°à¦¾à¦¸à¦°à¦¿ à¦¹à¦Ÿà¦²à¦¾à¦‡à¦¨à§‡ à¦¯à§‹à¦—à¦¾à¦¯à§‹à¦— à¦•à¦°à§à¦¨: "
                  : "For urgent business server or network down events, call our engineering line directly: "}
                <a href={`tel:${siteConfig.phone}`} className="text-cyan-accent font-bold hover:underline">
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
