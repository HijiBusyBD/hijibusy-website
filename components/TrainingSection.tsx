"use client";

import React from "react";
import Link from "next/link";
import { featuredCourses, siteConfig } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { Clock, BookOpen, ArrowRight, Sparkles, MessageSquare, CheckCircle } from "lucide-react";

export default function TrainingSection() {
  const { t, isBengali } = useLanguage();

  return (
    <section className="py-20 bg-surface-page border-y border-blue-100" id="training">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-brand-sky uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-md border border-brand-sky/20 inline-block mb-3">
              {t("Learn Skills That Pay — Locally & Globally", "হাতে-কলমে প্রযুক্তি শিক্ষা")}
            </span>
            <h2 className={`text-3xl sm:text-4xl font-extrabold text-brand-royalDark tracking-tight ${isBengali ? "font-bengali" : ""}`}>
              {t("From Barishal to the World", "বরিশাল থেকে বিশ্বমঞ্চে")}
            </h2>
            <p className={`text-base text-ink-muted mt-2 ${isBengali ? "font-bengali" : ""}`}>
              {t(
                "Built for SSC/HSC students and local youth. Skills that earn globally — from freelancing and AI to cloud engineering — all taught with real equipment in Wazirpur, Barishal.",
                "SSC ও HSC শিক্ষার্থী, কলেজপড়ুয়া, চাকরিপ্রার্থী এবং প্রযুক্তিতে আগ্রহী সবার জন্য হাতে-কলমে প্রশিক্ষণের সুযোগ। ফ্রিল্যান্সিং, AI ও ক্লাউড—নিজের আগ্রহ ও লক্ষ্য অনুযায়ী দক্ষতা গড়ে তুলুন।"
              )}
            </p>
          </div>

          <Link
            href="/training"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-blue-50 text-brand-royalDark font-semibold text-sm border border-blue-100 shadow-sm transition-all"
          >
            <span>{t("View All Courses & Workshops", "সব কোর্স ও ওয়ার্কশপ দেখুন")}</span>
            <ArrowRight className="w-4 h-4 text-brand-royal" />
          </Link>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl p-6 border border-blue-100 hover:border-brand-sky/50 shadow-card hover:shadow-cardHover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold text-brand-royal bg-blue-50 px-2 py-0.5 rounded">
                    {course.category}
                  </span>
                  <span className="text-[10px] font-bold text-ink-muted border border-blue-100 px-1.5 py-0.5 rounded">
                    {course.level}
                  </span>
                </div>

                <h3 className={`text-lg font-bold text-brand-royalDark leading-snug mb-1 ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? (course.bengaliName ?? course.title) : course.title}
                </h3>
                {course.bengaliName && !isBengali && (
                  <p className="text-xs font-medium text-brand-orange mb-3 font-bengali">
                    {course.bengaliName}
                  </p>
                )}

                <p className={`text-xs text-ink-muted leading-relaxed mb-4 ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? (course.bengaliDescription ?? course.description) : course.description}
                </p>

                <div className="flex items-center gap-4 text-[11px] text-ink-muted mb-4 pb-4 border-b border-blue-50">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{course.duration}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{course.mode}</span>
                  </span>
                </div>

                <div className="space-y-1.5 mb-6 text-[11px] text-ink-muted">
                  <div className="font-semibold text-ink-body text-xs flex items-center gap-1 mb-2">
                    <Sparkles className="w-3 h-3 text-brand-sky" />
                    <span>{t("What You Will Build:", "আপনি যা শিখবেন:")}</span>
                  </div>
                  {(isBengali ? (course.bengaliCurriculum ?? course.curriculum) : course.curriculum).slice(0, 3).map((item, idx) => (
                    <div key={idx} className={`flex items-start gap-1.5 ${isBengali ? "font-bengali" : ""}`}>
                      <CheckCircle className="w-3 h-3 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello HijiBusy, I want to enroll in: " + course.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white text-xs font-semibold transition-colors duration-150 border border-emerald-200 hover:border-emerald-600"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{t("Enroll via WhatsApp", "হোয়াটসঅ্যাপে ভর্তি হন")}</span>
                </a>
                <Link
                  href="/training"
                  className="w-full text-center text-xs font-medium text-ink-muted hover:text-brand-royalDark transition-colors py-1"
                >
                  {t("Detailed Syllabus →", "বিস্তারিত সিলেবাস →")}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
