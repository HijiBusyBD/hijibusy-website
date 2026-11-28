import React from "react";
import { siteConfig } from "@/data/siteData";
import {
  Globe,
  FileText,
  Printer,
  Camera,
  Layers,
  HelpCircle,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MessageSquare,
  Lock,
} from "lucide-react";

export const metadata = {
  title: `Digital Services & Citizen Assistance | ${siteConfig.name} (${siteConfig.bengaliName})`,
  description: `HijiBusy provides convenient online applications, document preparation, high-speed printing, photo printing, and personal digital consultation.`,
};

const digitalOfferings = [
  {
    id: "online-apps",
    title: "Online Applications & Registrations",
    bengaliTitle: "অনলাইন আবেদন ও নিবন্ধন",
    icon: Globe,
    description: "Flawless submissions for government portals, university admissions, scholarships, competitive exams, passport applications, e-visas, and birth certificates.",
    capabilities: [
      "Public & private university undergraduate/postgraduate admissions",
      "Govt job circular (BPSC, Bank, Ministry) online form filling",
      "E-Passport application submission & appointment booking",
      "National ID (NID) correction & voter re-registration assistance",
      "Utility bill payments, municipal taxes & online challan generation",
    ],
  },
  {
    id: "doc-prep",
    title: "Professional Document Preparation",
    bengaliTitle: "ডকুমেন্ট প্রস্তুতি ও ফরম্যাটিং",
    icon: FileText,
    description: "Expert drafting, formatting, and translation assistance for academic and professional paperwork. We ensure adherence to official requirements.",
    capabilities: [
      "Modern ATS-friendly Curriculum Vitae (CV) & Resume design",
      "Formal cover letters, job applications & official leave letters",
      "Legal deed, affidavit & tenancy agreement typing",
      "Bangla (Bijoy & Avro) and English high-speed accurate typing",
      "Thesis, research paper & project report professional formatting",
    ],
  },
  {
    id: "print-scan",
    title: "Printing, Photocopying & Scanning",
    bengaliTitle: "প্রিন্টিং, ফটোকপি ও স্ক্যানিং",
    icon: Printer,
    description: "High-volume commercial grade monochrome and vibrant color laser printing. High-resolution document digitization and secure PDF archiving.",
    capabilities: [
      "High-speed crisp monochrome laser printing & photocopying",
      "Vibrant high-resolution full-color document printing",
      "Multi-page high-DPI document & book scanning to PDF/JPEG",
      "Spiral, comb, and hard-cover book binding",
      "Hot-laminating for certificates, cards & documents up to A3",
    ],
  },
  {
    id: "photo-print",
    title: "Instant Photo Studio Printing",
    bengaliTitle: "পাসপোর্ট সাইজ ফটো প্রিন্ট",
    icon: Camera,
    description: "Studio-quality passport, stamp, and custom sized portrait photographs with proper background replacement, dress correction, and glossy photo paper.",
    capabilities: [
      "Official biometric passport size photos (white/blue background)",
      "Job application stamp size & custom dimensional crops",
      "Instant digital photo capture with studio lighting",
      "High-gloss waterproof photographic paper printing",
      "Digital soft-copy sent directly to your WhatsApp or email",
    ],
  },
  {
    id: "internet-services",
    title: "Internet-Based Services & Transactions",
    bengaliTitle: "ইন্টারনেট ভিত্তিক সেবা",
    icon: Layers,
    description: "Assistance with modern online platforms, portals, banking verifications, email configurations, and digital verification systems.",
    capabilities: [
      "E-TIN registration & income tax certificate downloads",
      "Trade license online application support",
      "Academic transcript & certificate verification requests",
      "Secure online fee payments via MFS (bKash/Nagad/Rocket)",
      "High-speed internet access workstation with privacy screen",
    ],
  },
  {
    id: "tech-consultation",
    title: "Digital Assistance & Personal Tech Consultation",
    bengaliTitle: "ডিজিটাল সহায়তা ও পরামর্শ",
    icon: HelpCircle,
    description: "Patient, one-on-one tech guidance for senior citizens, beginners, and small businesses who need help navigating modern smartphones, computers, or software.",
    capabilities: [
      "Smartphone setup, Google account recovery & WhatsApp config",
      "Safe online banking and two-factor authentication setup",
      "Advice on buying the right laptop, computer, or phone",
      "Cloud storage backup for family photos and crucial files",
      "Troubleshooting software confusion in simple, friendly Bangla",
    ],
  },
];

export default function DigitalServicesPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/60 text-xs font-semibold text-emerald-800">
            <Globe className="w-3.5 h-3.5" />
            <span>Digital Services &amp; Citizen Assistance</span>
            <span>•</span>
            <span className="font-bengali">ডিজিটাল সার্ভিস ও নাগরিক সহায়তা</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-navy-800 tracking-tight">
            Accessible Digital Solutions for Everyday Life
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            We bridge the digital divide. Whether you are applying for a university admission, drafting a job resume, printing urgent legal documents, or seeking tech guidance, our center is here for you.
          </p>
        </div>

        {/* Security & Privacy Commitment */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-navy-800 text-base">Privacy &amp; Data Security Guaranteed</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                Your personal identity documents, certificates, NID details, and passwords are treated with strict confidentiality. All temporary digital application files are securely scrubbed from our systems after completion.
              </p>
            </div>
          </div>
          <div className="flex-shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Confidential &amp; Verified</span>
            </span>
          </div>
        </div>

        {/* 6 Offerings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {digitalOfferings.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-emerald-500 shadow-card hover:shadow-cardHover transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-emerald-600">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                      {item.bengaliTitle}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-navy-800 mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{item.description}</p>

                  <div className="space-y-1.5 pt-3 border-t border-slate-100 mb-6">
                    {item.capabilities.map((c, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20HijiBusy%20Team%2C%20I%20need%20assistance%20with%3A%20${encodeURIComponent(item.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white text-xs font-semibold transition-colors duration-150 border border-emerald-200 hover:border-emerald-600"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Inquire / Request Assistance</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Guidelines for Visitors */}
        <div className="bg-surface-light rounded-3xl p-8 border border-slate-200 space-y-6">
          <h3 className="text-xl font-bold text-navy-800 text-center">
            How to Prepare for Your Visit
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-600">
            <div className="p-4 rounded-xl bg-white border border-slate-200/80 space-y-2">
              <span className="font-bold text-navy-800 text-sm block">1. For Online Applications</span>
              <p>Bring original educational certificates, NID/Birth Certificate, passport photo (or we take one on-site), and payment mobile phone for OTP verification.</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-200/80 space-y-2">
              <span className="font-bold text-navy-800 text-sm block">2. For Document Printing &amp; CV</span>
              <p>Send files in advance via WhatsApp or email, or bring them on a USB flash drive. We accept PDF, Word (DOCX), Excel, and high-res images.</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-200/80 space-y-2">
              <span className="font-bold text-navy-800 text-sm block">3. For Technical Consultation</span>
              <p>Bring the device (laptop, tablet, phone) along with its charger. Feel free to explain your questions comfortably in Bengali or English.</p>
            </div>
          </div>
        </div>

        {/* Urgent Contact Strip */}
        <div className="text-center p-8 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-3">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
            Need immediate digital assistance today?
          </p>
          <h3 className="text-2xl font-bold text-navy-800">
            Connect with our Digital Help Desk
          </h3>
          <p className="text-xs text-slate-600 max-w-md mx-auto">
            Operating Saturday – Thursday: 9:00 AM – 9:00 PM | Friday: 3:00 PM – 9:00 PM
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
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors"
            >
              Call Hotline: {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
