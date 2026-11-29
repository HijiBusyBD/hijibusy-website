"use client";

import React, { useState } from "react";
import { siteConfig, allCourses } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import {
  GraduationCap,
  Terminal,
  Users,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  MessageSquare,
} from "lucide-react";

export default function TrainingPage() {
  const [selectedCourse, setSelectedCourse] = useState(allCourses[0].title);
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const { t, isBengali } = useLanguage();

  const handleEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    const name = encodeURIComponent(studentName.trim() || "Student");
    const phone = encodeURIComponent(studentPhone.trim() || "Not provided");
    const course = encodeURIComponent(selectedCourse);
    const msg =
      encodeURIComponent("*Course Admission Inquiry*\n") +
      encodeURIComponent("*Student Name:* ") + name +
      encodeURIComponent("\n*Phone:* ") + phone +
      encodeURIComponent("\n*Course:* ") + course;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${msg}`, "_blank");
  };

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* ── Header ── */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-brand-royal">
            <GraduationCap className="w-4 h-4" />
            <span>{t("Training & Technology Center", "ট্রেনিং ও প্রযুক্তি কেন্দ্র")}</span>
            <span>•</span>
            <span className="font-bengali text-brand-blue">হিজিবিজি</span>
          </div>
          <h1 className={`text-4xl sm:text-5xl font-extrabold text-brand-royal tracking-tight ${isBengali ? "font-bengali" : ""}`}>
            {t("Practical Skills for the Future of Tech", "বরিশাল থেকে বিশ্বমঞ্চে — প্রযুক্তিগত দক্ষতা গড়ুন আজই।")}
          </h1>
          <p className={`text-base text-ink-muted leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
            {t(
              "We reject passive slide reading. Our training center gives you access to real hardware rigs, Linux command lines, live cloud sandboxes, and modern generative AI toolsets.",
              "SSC ও HSC শিক্ষার্থী, কলেজপড়ুয়া, চাকরিপ্রার্থী এবং প্রযুক্তিতে আগ্রহী সবার জন্য হাতে-কলমে প্রশিক্ষণের সুযোগ। কম্পিউটার শিক্ষা থেকে শুরু করে ফ্রিল্যান্সিং, AI ও ক্লাউড — নিজের আগ্রহ ও লক্ষ্য অনুযায়ী দক্ষতা গড়ে তুলুন।"
            )}
          </p>
        </div>

        {/* ── Why Learn Here ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <Terminal className="w-6 h-6" />,
              color: "text-brand-orange bg-orange-50",
              title: t("100% Hands-on Labs", "১০০% হাতে-কলমে ল্যাব"),
              desc: t(
                "Every student operates their own workstation and server instance with real troubleshooting scenarios.",
                "প্রতিটি শিক্ষার্থী নিজের ওয়ার্কস্টেশন ও সার্ভার নিয়ে কাজ করেন — বাস্তব সমস্যা সমাধান করেন।"
              ),
            },
            {
              icon: <Users className="w-6 h-6" />,
              color: "text-brand-blue bg-blue-50",
              title: t("Small Batch Mentorship", "ছোট ব্যাচে ব্যক্তিগত মনোযোগ"),
              desc: t(
                "Strict limits on batch sizes ensure individual attention, direct Q&A, and personalized pace.",
                "ব্যাচে শিক্ষার্থী সংখ্যা সীমিত রাখা হয়, যাতে প্রত্যেকে সরাসরি প্রশ্ন করতে পারেন এবং নিজের গতিতে শিখতে পারেন।"
              ),
            },
            {
              icon: <Award className="w-6 h-6" />,
              color: "text-emerald-600 bg-emerald-50",
              title: t("Real Capstone Projects", "বাস্তব ক্যাপস্টোন প্রজেক্ট"),
              desc: t(
                "Graduate with tangible projects you can showcase in job interviews, freelance profiles, and portfolios.",
                "কোর্স শেষে হাতে থাকবে বাস্তব প্রজেক্ট — চাকরির ইন্টারভিউ, ফ্রিল্যান্স প্রোফাইল বা পোর্টফোলিওতে দেখাতে পারবেন।"
              ),
            },
          ].map((item) => (
            <div key={item.title} className="bg-white p-6 rounded-2xl border border-blue-100 shadow-card flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${item.color}`}>
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-brand-royal text-sm">{item.title}</h3>
                <p className={`text-xs text-ink-muted mt-1 leading-relaxed ${isBengali ? "font-bengali" : ""}`}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Course List ── */}
        <div className="space-y-8">
          <div className="flex items-center justify-between border-b border-blue-100 pb-4">
            <h2 className="text-2xl font-bold text-brand-royal">
              {t("Available Courses & Workshops", "কোর্স ও ওয়ার্কশপ")}
            </h2>
            <span className="text-xs text-ink-muted font-medium">
              {t("Bilingual instruction (Bangla & English)", "বাংলা ও ইংরেজিতে শিক্ষাদান")}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {allCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-blue-100 shadow-card hover:border-brand-royal/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold text-brand-royal bg-blue-50 px-2.5 py-1 rounded-md">
                      {course.category}
                    </span>
                    <span className="text-[11px] font-semibold text-ink-muted border border-blue-100 px-2 py-0.5 rounded">
                      {course.level}
                    </span>
                  </div>

                  <h3 className={`text-xl font-bold text-brand-royal mb-1 ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? (course.bengaliTitle ?? course.title) : course.title}
                  </h3>
                  {!isBengali && course.bengaliTitle && (
                    <p className="text-xs font-semibold text-brand-orange mb-3 font-bengali">{course.bengaliTitle}</p>
                  )}
                  <p className={`text-xs sm:text-sm text-ink-muted leading-relaxed mb-6 ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? (course.bengaliDescription ?? course.description) : course.description}
                  </p>

                  <div className="bg-surface-page rounded-2xl p-4 mb-6 border border-blue-50">
                    <p className="text-xs font-bold text-brand-royal mb-2.5 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-brand-orange" />
                      <span>{t("Syllabus Modules:", "কোর্স মডিউল:")}</span>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-ink-muted">
                      {(isBengali ? (course.bengaliCurriculum ?? course.modules) : course.modules).map((mod, i) => (
                        <div key={i} className={`flex items-start gap-1.5 ${isBengali ? "font-bengali" : ""}`}>
                          <CheckCircle2 className="w-3 h-3 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span>{mod}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-orange-50 border border-orange-100 text-xs text-ink-body mb-6">
                    <span className="font-bold text-brand-orange">{t("Capstone Project: ", "ক্যাপস্টোন প্রজেক্ট: ")}</span>
                    <span>{course.handsOnProject}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-blue-50 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-ink-muted flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-ink-muted" />
                      <span>{course.duration}</span>
                    </span>
                    <span>•</span>
                    <span>{course.schedule}</span>
                  </div>
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello HijiBusy, I want to enroll in: " + course.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors shadow-sm"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{t("Inquire / Enroll on WhatsApp", "হোয়াটসঅ্যাপে ভর্তি জিজ্ঞাসা")}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Admission Inquiry Box ── */}
        <div className="bg-brand-royalDark text-white rounded-3xl p-8 sm:p-10 shadow-xl">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-8">
            <h3 className="text-2xl font-bold">
              {t("Have Questions About Batch Schedules or Fees?", "ব্যাচ ও ফি সম্পর্কে জিজ্ঞাসা আছে?")}
            </h3>
            <p className={`text-xs sm:text-sm text-blue-300 ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "Submit your inquiry below or visit HijiBusy to see our hardware lab in person.",
                "নিচে ফর্ম পূরণ করুন বা সরাসরি হিজিবিজিতে এসে আমাদের হার্ডওয়্যার ল্যাব দেখুন।"
              )}
            </p>
          </div>

          <form onSubmit={handleEnroll} className="max-w-xl mx-auto space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-blue-200 font-semibold mb-1">
                  {t("Your Full Name *", "আপনার পুরো নাম *")}
                </label>
                <input
                  type="text"
                  required
                  placeholder={t("e.g. Shakil Hossain", "যেমন: শাকিল হোসেন")}
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-royalDark/60 border border-blue-700 text-white placeholder-blue-500 text-sm focus:outline-none focus:border-brand-orange"
                />
              </div>
              <div>
                <label className="block text-blue-200 font-semibold mb-1">
                  {t("Mobile / WhatsApp *", "মোবাইল / হোয়াটসঅ্যাপ *")}
                </label>
                <input
                  type="tel"
                  required
                  placeholder="01700-000000"
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-royalDark/60 border border-blue-700 text-white placeholder-blue-500 text-sm focus:outline-none focus:border-brand-orange"
                />
              </div>
            </div>

            <div>
              <label className="block text-blue-200 font-semibold mb-1">
                {t("Select Program of Interest", "আগ্রহী কোর্স বেছে নিন")}
              </label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-brand-royalDark/60 border border-blue-700 text-white text-sm focus:outline-none focus:border-brand-orange"
              >
                {allCourses.map((c) => (
                  <option key={c.id} value={c.title} className="bg-brand-royalDark text-white">
                    {c.title} ({c.duration})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm transition-colors shadow-md"
            >
              {t("Connect with Admissions via WhatsApp", "হোয়াটসঅ্যাপে ভর্তি পরামর্শদাতার সাথে যোগাযোগ করুন")}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
