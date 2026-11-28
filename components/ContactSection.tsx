"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/siteData";
import { Phone, MessageSquare, Globe, Mail, MapPin, Send, CheckCircle2, Clock } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // All user-supplied values are encoded before interpolation to prevent injection.
    const name = encodeURIComponent(formData.name.trim() || "Customer");
    const phone = encodeURIComponent(formData.phone.trim() || "Not provided");
    const subject = encodeURIComponent(formData.subject);
    const message = encodeURIComponent(formData.message.trim());
    const text = `*New Website Inquiry from ${name}*%0A*Phone:* ${phone}%0A*Area:* ${subject}%0A*Message:* ${message}`;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${text}`, "_blank");
    setSubmitted(true);
  };

  return (
    <section className="py-20 bg-surface-muted" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-sky uppercase tracking-widest bg-brand-skyLight px-3 py-1 rounded-md border border-brand-sky/20 inline-block mb-2">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-royalDark tracking-tight">
            Connect with HijiBusy
          </h2>
          <p className="text-base text-slate-600 mt-2">
            Whether you need urgent laptop servicing, course registration, hardware supplies, or citizen digital assistance, we are ready to assist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info & Google Maps Placeholder (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contact Cards */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-card space-y-4">
              <h3 className="text-lg font-bold text-brand-royalDark border-b border-slate-100 pb-3">
                Direct Contact Points
              </h3>

              <div className="space-y-4 text-sm">
                {/* Phone */}
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-brand-skyLight text-brand-royal flex items-center justify-center flex-shrink-0 group-hover:bg-brand-royal group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Direct Hotline</p>
                    <p className="text-sm font-bold text-brand-royalDark">{siteConfig.phoneDisplay}</p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={siteConfig.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50/70 hover:bg-emerald-100/70 transition-colors group border border-emerald-100"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-emerald-800 font-medium">Instant WhatsApp Support</p>
                    <p className="text-sm font-bold text-emerald-900">+8801608567339</p>
                  </div>
                </a>

                {/* Website */}
                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-brand-skyLight text-brand-sky flex items-center justify-center flex-shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Official Website</p>
                    <p className="text-sm font-bold text-brand-royalDark">{siteConfig.domain}</p>
                  </div>
                </div>

                {/* Email */}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Official Email</p>
                    <p className="text-sm font-bold text-brand-royalDark">{siteConfig.email}</p>
                  </div>
                </a>

                {/* Location Placeholder */}
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                  <div className="w-10 h-10 rounded-lg bg-white text-slate-600 flex items-center justify-center flex-shrink-0 shadow-subtle">
                    <MapPin className="w-5 h-5 text-rose-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Physical Location</p>
                    <p className="text-xs font-semibold text-slate-800">
                      HijiBusy Biz &amp; Tech Center
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Narayanpur Bazar Bus Stand, 1st Floor
                    </p>
                    <p className="text-xs text-slate-600">
                      Guthia, Wazirpur, Barishal — 8531
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/${siteConfig.googleMapsQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-brand-blue font-semibold hover:underline mt-1 inline-block"
                    >
                      View on Google Maps →
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-center gap-3 px-3 pt-1 text-xs text-slate-500">
                  <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>{siteConfig.workingHours}</span>
                </div>
              </div>
            </div>

            {/* Google Maps Integration Placeholder */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
              <div className="p-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs text-slate-600">
                <span className="font-semibold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  <span>Google Maps Location Preview</span>
                </span>
                <span className="text-[10px] bg-slate-200 px-1.5 py-0.5 rounded text-slate-700 font-mono">
                  Map Placeholder
                </span>
              </div>
              <div className="relative h-48 bg-slate-200 flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-slate-100 to-slate-200">
                {/* Simulated Map Graphic Grid */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#2563EB_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                <div className="relative z-10 w-12 h-12 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-lg animate-bounce mb-2">
                  <MapPin className="w-6 h-6" />
                </div>
                <p className="relative z-10 text-xs font-bold text-brand-royalDark">
                  HijiBusy Biz &amp; Tech Center
                </p>
                <p className="relative z-10 text-[11px] text-slate-600 max-w-xs mt-1 font-semibold">
                  Narayanpur Bazar Bus Stand, 1st Floor, Guthia, Wazirpur, Barishal — 8531
                </p>
                <a
                  href="https://www.google.com/maps/search/Narayanpur+Bazar+Bus+Stand+Guthia+Wazirpur+Barishal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 mt-2 text-[11px] font-bold text-brand-blue hover:underline"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-card">
            <h3 className="text-xl font-bold text-brand-royalDark mb-2">
              Send a Direct Message or Service Inquiry
            </h3>
            <p className="text-sm text-slate-600 mb-6">
              Fill out your details below and submit to initiate an instant WhatsApp or direct consultation with our engineering and admissions team.
            </p>

            {submitted ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="text-base font-bold text-emerald-900">
                  Inquiry Initiated Successfully!
                </h4>
                <p className="text-xs text-emerald-800 max-w-md mx-auto">
                  Your WhatsApp message window has opened. You can also directly call our helpline at{" "}
                  <span className="font-semibold">{siteConfig.phoneDisplay}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-3 px-4 py-2 bg-white text-emerald-700 text-xs font-bold rounded-lg border border-emerald-300 hover:bg-emerald-100"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tanvir Ahmed"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-royal focus:ring-2 focus:ring-brand-royal/10 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Mobile Number / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 01700-000000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-royal focus:ring-2 focus:ring-brand-royal/10 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Area of Interest / Service Category
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-royal focus:ring-2 focus:ring-brand-royal/10 transition-all bg-white"
                  >
                    <option value="Computer & Laptop Repair">Sales &amp; Service: Computer / Laptop Repair</option>
                    <option value="Hardware & Peripherals Purchase">Store: Laptops, Desktops &amp; Hardware Purchase</option>
                    <option value="AI & Generative AI Course">Training: AI &amp; Generative AI Course</option>
                    <option value="Cloud Computing & AWS">Training: Cloud Computing &amp; AWS</option>
                    <option value="Linux & DevOps Bootcamp">Training: Linux &amp; DevOps Bootcamp</option>
                    <option value="Computer Fundamentals">Training: Computer Fundamentals &amp; IT Literacy</option>
                    <option value="Citizen Digital Services">Digital Services: Online Forms, Print &amp; Scanning</option>
                    <option value="General Consultation">General Technical Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    How can we help you? *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your device issue, training inquiry, or product specification..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-royal focus:ring-2 focus:ring-brand-royal/10 transition-all"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-royal hover:bg-brand-royalLight text-white font-semibold text-sm shadow-md transition-all duration-200"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message &amp; Connect on WhatsApp</span>
                  </button>
                  <p className="text-[11px] text-slate-500 text-center mt-2.5">
                    Instant reply available during operating hours ({siteConfig.workingHours}).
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
