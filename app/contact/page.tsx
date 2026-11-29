"use client";

import React from "react";
import ContactSection from "@/components/ContactSection";
import { siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "How can I book a computer or laptop repair service?",
    qBn: "কম্পিউটার বা ল্যাপটপ মেরামতের জন্য কীভাবে বুকিং করব?",
    a: "You can book a repair service by calling our hotline at +880 1608-567339 or messaging us on WhatsApp. Our team will help you understand the next steps. We provide a free initial diagnosis to identify potential issues. Any applicable repair costs will be communicated and approved by you before we proceed.",
    aBn: "কম্পিউটার বা ল্যাপটপ মেরামতের জন্য আমাদের হটলাইন +৮৮০ ১৬০৮-৫৬৭৩৩৯ নম্বরে ফোন করুন অথবা WhatsApp-এ মেসেজ পাঠান। আমাদের টিম আপনাকে পরবর্তী প্রক্রিয়া সম্পর্কে জানাবে। সমস্যার প্রাথমিক ধারণা পেতে আমরা সম্পূর্ণ বিনামূল্যে প্রাথমিক ডায়াগনস্টিক সেবা প্রদান করি। মেরামতের সম্ভাব্য খরচ জানিয়ে আপনার সম্মতি নেওয়ার পরই কাজ শুরু করা হবে।",
  },
  {
    q: "Are your training programs suitable for beginners?",
    qBn: "আপনাদের ট্রেনিং প্রোগ্রামগুলো কি নতুনদের জন্য উপযুক্ত?",
    a: "Absolutely! Our training programs cater to learners at different skill levels, from complete beginners to aspiring technology professionals. Topics include Computer Fundamentals (no prior experience required), Artificial Intelligence (AI), Cloud Computing, Linux, and DevOps. We emphasize small batches, practical exercises, and hands-on learning to help learners develop real-world skills.",
    aBn: "অবশ্যই! সম্পূর্ণ নতুন শিক্ষার্থী থেকে শুরু করে প্রযুক্তি পেশায় আগ্রহীদের জন্য আমাদের প্রশিক্ষণ কার্যক্রম সাজানো হয়েছে। এখানে কোনো পূর্ব অভিজ্ঞতা ছাড়াই কম্পিউটার বেসিক থেকে শুরু করে Artificial Intelligence (AI), Cloud Computing, Linux এবং DevOps শেখার সুযোগ রয়েছে। ছোট ব্যাচে ক্লাস পরিচালনা, ব্যবহারিক অনুশীলন এবং হাতে-কলমে শেখার মাধ্যমে বাস্তব দক্ষতা অর্জনের ওপর আমরা বিশেষ গুরুত্ব দিই।",
  },
  {
    q: "How can I contact HijiBusy through WhatsApp?",
    qBn: "HijiBusy-এর WhatsApp সেবা কীভাবে ব্যবহার করব?",
    a: "Simply click any WhatsApp button on our website to connect directly with our team. You can share photos of technical issues, inquire about product availability and pricing, ask questions about training programs, or request assistance with any of our services.",
    aBn: "আমাদের ওয়েবসাইটের যেকোনো WhatsApp বাটনে ক্লিক করলেই সরাসরি আমাদের টিমের সঙ্গে চ্যাট করতে পারবেন। প্রযুক্তিগত সমস্যার ছবি পাঠানো, পণ্যের দাম ও প্রাপ্যতা জানা, ট্রেনিং প্রোগ্রাম সম্পর্কে তথ্য নেওয়া অথবা যেকোনো সেবার বিষয়ে সহায়তা চাওয়ার জন্য WhatsApp ব্যবহার করতে পারেন।",
  },
  {
    q: "What digital services do you offer for students and citizens?",
    qBn: "শিক্ষার্থী ও সাধারণ নাগরিকদের জন্য কী ধরনের ডিজিটাল সেবা রয়েছে?",
    a: "HijiBusy offers a variety of digital assistance services:\n• Education & Career: University admissions, government job applications, CV design, document formatting.\n• Government & Citizen: e-Passport, e-Driving Licence, NID-related services, online government applications.\n• Online Land Services: Registered Khatian search, land development tax payments.\n• Utility & Financial: Electricity and internet bill payments; MFS support (bKash, Nagad, Rocket, upay).\n• Photography & Printing: Digital photography, passport photos, photo and laser printing.\n• Documentation: Agreement/contract preparation, form completion, general digital assistance.\n• Technology Consultation: Guidance on computers, software, internet, cloud, and digital solutions.\n\nNote: Government approvals and official decisions are issued by the respective authorities. HijiBusy provides application and processing assistance only.",
    aBn: "HijiBusy-তে বিভিন্ন ধরনের ডিজিটাল সহায়তা সেবা পাওয়া যায়:\n• শিক্ষা ও ক্যারিয়ার: বিশ্ববিদ্যালয়ে ভর্তি, সরকারি চাকরির আবেদন, CV তৈরি, ডকুমেন্ট ফরম্যাটিং।\n• সরকারি ও নাগরিক সেবা: ই-পাসপোর্ট, ই-ড্রাইভিং লাইসেন্স, NID সংক্রান্ত সেবা।\n• অনলাইন ভূমিসেবা: রেজিস্টার্ড খতিয়ান অনুসন্ধান, ভূমি উন্নয়ন কর পরিশোধ।\n• বিল ও আর্থিক সেবা: বিদ্যুৎ ও ইন্টারনেট বিল; বিকাশ, নগদ, রকেট ও উপায় সহায়তা।\n• ফটোগ্রাফি ও প্রিন্টিং: ডিজিটাল ফটো, পাসপোর্ট ছবি, ছবি ও লেজার প্রিন্ট।\n• ডকুমেন্টেশন: চুক্তিপত্র প্রস্তুত, ফরম পূরণ, সাধারণ ডিজিটাল সহায়তা।\n• প্রযুক্তি পরামর্শ: কম্পিউটার, সফটওয়্যার, ইন্টারনেট ও ক্লাউড বিষয়ে পরামর্শ।\n\nবিশেষ দ্রষ্টব্য: সরকারি অনুমোদন সংশ্লিষ্ট কর্তৃপক্ষ প্রদান করে। HijiBusy শুধু আবেদন ও প্রক্রিয়াকরণে সহায়তা করে।",
  },
  {
    q: "Do I need to bring my own documents for online applications?",
    qBn: "অনলাইন আবেদন করতে কী কী কাগজপত্র সঙ্গে আনতে হবে?",
    a: "Yes. Depending on the service, you may need your NID, photographs, educational certificates, contact information, or other supporting documents. Our team will inform you of the specific requirements before processing your application. Please ensure that all information and documents provided are accurate.",
    aBn: "সেবার ধরন অনুযায়ী আপনার জাতীয় পরিচয়পত্র (NID), ছবি, শিক্ষাগত যোগ্যতার সনদ, যোগাযোগের তথ্য অথবা অন্যান্য প্রয়োজনীয় কাগজপত্র লাগতে পারে। আবেদন প্রক্রিয়া শুরুর আগে আমাদের টিম আপনাকে প্রয়োজনীয় কাগজপত্র সম্পর্কে জানিয়ে দেবে। অনুগ্রহ করে সব তথ্য ও ডকুমেন্ট সঠিকভাবে প্রদান করবেন।",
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
              {t("HijiBusy — Frequently Asked Questions", "হিজিবিজি — সচরাচর জিজ্ঞাসিত প্রশ্ন")}
            </h2>
            <p className={`text-xs text-ink-muted mt-1 ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "Your Local Partner for Technology, Learning & Digital Services.",
                "প্রযুক্তি, শিক্ষা ও ডিজিটাল সেবায় আপনার নির্ভরযোগ্য সঙ্গী।"
              )}
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-surface-page border border-blue-50 space-y-2">
                <h3 className="text-sm font-bold text-brand-royal">
                  {isBengali ? faq.qBn : faq.q}
                </h3>
                <p className={`text-xs text-ink-muted leading-relaxed whitespace-pre-line ${isBengali ? "font-bengali" : ""}`}>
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
