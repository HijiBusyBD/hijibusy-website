import React from "react";
import ContactSection from "@/components/ContactSection";
import { siteConfig } from "@/data/siteData";
import { MessageSquare, Phone, Mail, Globe, MapPin, Clock, HelpCircle } from "lucide-react";

export const metadata = {
  title: `Contact Us | ${siteConfig.name} (${siteConfig.bengaliName})`,
  description: `Contact HijiBusy (হিজিবিজি) Business & Technology Center via Phone (+8801608567339), WhatsApp, or visit our central technology hub in Bangladesh.`,
};

const faqs = [
  {
    q: "Where is HijiBusy located?",
    a: "HijiBusy operates as a central technology and business center in Bangladesh. Our dedicated physical facility is arranged for hardware servicing, hands-on lab classrooms, and digital citizen services. Exact physical location details and directions are shared upon service booking or consultation.",
  },
  {
    q: "How can I book a computer or laptop repair?",
    a: "You can book directly by calling our hotline (+8801608567339) or messaging us on WhatsApp. Our technicians will assess symptoms, provide a free initial diagnostic, and confirm turnaround time before proceeding.",
  },
  {
    q: "Are your technology training programs suitable for beginners?",
    a: "Yes! We offer courses ranging from foundational Computer Literacy (no prerequisites required) to specialized tracks in Artificial Intelligence, AWS Cloud Engineering, and Linux/DevOps. All classes are conducted with hands-on practice in small batches.",
  },
  {
    q: "How does the WhatsApp service work?",
    a: "Clicking any WhatsApp button on our website directly opens a chat with our team. You can send photos of error screens, query product availability, or ask admission questions. We reply promptly during operating hours.",
  },
  {
    q: "What digital services do you handle for students and citizens?",
    a: "We assist with university admissions, government job applications, e-passport appointments, document formatting/CV design, high-speed laser printing, passport photo capture, and digital technical consultations.",
  },
];

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-electric-50 border border-electric-200/60 text-xs font-semibold text-electric-700">
            <span>Contact &amp; Support</span>
            <span>•</span>
            <span className="font-bengali text-cyan-dark">যোগাযোগ ও সহায়তা</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-navy-800 tracking-tight">
            We are Here to Help
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Reach out through our direct hotline, connect with our technicians and educators on WhatsApp, or send an inquiry below.
          </p>
        </div>

        {/* Embedded Contact Component */}
        <ContactSection />

        {/* FAQ Section */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-electric-600 uppercase tracking-wider mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-800">
              Common Questions About HijiBusy
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-surface-light border border-slate-200/80 space-y-2">
                <h3 className="text-sm font-bold text-navy-800">{faq.q}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
