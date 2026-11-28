import React from "react";
import Link from "next/link";
import { featuredCourses, siteConfig } from "@/data/siteData";
import { Clock, BookOpen, ArrowRight, Sparkles, MessageSquare, CheckCircle } from "lucide-react";

export default function TrainingSection() {
  return (
    <section className="py-20 bg-surface-muted border-y border-slate-200/70" id="training">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-brand-sky uppercase tracking-widest bg-brand-skyLight px-3 py-1 rounded-md border border-brand-sky/20 inline-block mb-3">
              Practical Technology Academy
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-royalDark tracking-tight">
              Featured Training Programs
            </h2>
            <p className="text-base text-slate-600 mt-2">
              Step into real-world computing. Learn with direct access to hardware labs, cloud sandboxes, and modern AI toolchains.
            </p>
          </div>

          <Link
            href="/training"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-brand-royalDark font-semibold text-sm border border-slate-300 shadow-sm transition-all"
          >
            <span>View All Courses &amp; Workshops</span>
            <ArrowRight className="w-4 h-4 text-brand-royal" />
          </Link>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-brand-sky/50 shadow-card hover:shadow-cardHover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Category & Badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold text-brand-royal bg-brand-skyLight px-2 py-0.5 rounded">
                    {course.category}
                  </span>
                  <span className="text-[10px] font-bold text-slate-500 border border-slate-200 px-1.5 py-0.5 rounded">
                    {course.level}
                  </span>
                </div>

                {/* Course Title */}
                <h3 className="text-lg font-bold text-brand-royalDark leading-snug mb-1">
                  {course.title}
                </h3>
                {course.bengaliName && (
                  <p className="text-xs font-medium text-brand-sky mb-3">
                    {course.bengaliName}
                  </p>
                )}

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {course.description}
                </p>

                {/* Meta details */}
                <div className="flex items-center gap-4 text-[11px] text-slate-500 mb-4 pb-4 border-b border-slate-100">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{course.duration}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                    <span>{course.mode}</span>
                  </span>
                </div>

                {/* Syllabus Bullets */}
                <div className="space-y-1.5 mb-6 text-[11px] text-slate-600">
                  <div className="font-semibold text-slate-700 text-xs flex items-center gap-1 mb-2">
                    <Sparkles className="w-3 h-3 text-brand-sky" />
                    <span>What You Will Build:</span>
                  </div>
                  {course.curriculum.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <CheckCircle className="w-3 h-3 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20HijiBusy%20Team%2C%20I%20am%20interested%20in%20enrolling%20in%20the%20course%3A%20${encodeURIComponent(course.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white text-xs font-semibold transition-colors duration-150 border border-emerald-200 hover:border-emerald-600"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Enroll via WhatsApp</span>
                </a>
                <Link
                  href="/training"
                  className="w-full text-center text-xs font-medium text-slate-500 hover:text-brand-royalDark transition-colors py-1"
                >
                  Detailed Syllabus &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
