"use client";

import React, { useState } from "react";
import { siteConfig, allCourses } from "@/data/siteData";
import {
  GraduationCap,
  Sparkles,
  Cpu,
  Server,
  Terminal,
  Network,
  BookOpen,
  CheckCircle2,
  Clock,
  Users,
  MessageSquare,
  Award,
} from "lucide-react";


export default function TrainingPage() {
  const [selectedCourse, setSelectedCourse] = useState(allCourses[0].title);
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");

  const handleEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    const name = encodeURIComponent(studentName.trim() || "Student");
    const phone = encodeURIComponent(studentPhone.trim() || "Not provided");
    const course = encodeURIComponent(selectedCourse);
    const msg = encodeURIComponent("*Course Admission Inquiry*\n") +
      encodeURIComponent("*Student Name:* ") + name +
      encodeURIComponent("\n*Phone:* ") + phone +
      encodeURIComponent("\n*Course:* ") + course;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${msg}`, "_blank");
  };

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/60 text-xs font-semibold text-indigo-700">
            <GraduationCap className="w-4 h-4" />
            <span>Training &amp; Technology Center</span>
            <span>•</span>
            <span className="font-bengali">à¦Ÿà§à¦°à§‡à¦¨à¦¿à¦‚ à¦“ à¦ªà§à¦°à¦¯à§à¦•à§à¦¤à¦¿ à¦•à§‡à¦¨à§à¦¦à§à¦°</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-navy-800 tracking-tight">
            Practical Skills for the Future of Tech
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            We reject passive slide reading. Our training center gives you access to real hardware rigs, Linux command lines, live cloud sandboxes, and modern generative AI toolsets.
          </p>
        </div>

        {/* Why Learn at HijiBusy Lab Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-subtle flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-electric-50 text-electric-600 flex items-center justify-center flex-shrink-0">
              <Terminal className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-navy-800 text-sm">100% Hands-on Labs</h3>
              <p className="text-xs text-slate-600 mt-1">
                Every student operates their own workstation and server instance with real troubleshooting scenarios.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-subtle flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-dark flex items-center justify-center flex-shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-navy-800 text-sm">Small Batch Mentorship</h3>
              <p className="text-xs text-slate-600 mt-1">
                Strict limits on batch sizes ensure individual attention, direct Q&amp;A, and personalized pace.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-subtle flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-navy-800 text-sm">Real Capstone Projects</h3>
              <p className="text-xs text-slate-600 mt-1">
                Graduate with tangible projects you can showcase in job interviews, freelance profiles, and portfolios.
              </p>
            </div>
          </div>
        </div>

        {/* Courses Detailed List */}
        <div className="space-y-8">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h2 className="text-2xl font-bold text-navy-800">Available Courses &amp; Workshops</h2>
            <span className="text-xs text-slate-500 font-medium">Bilingual instruction (Bangla &amp; English)</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {allCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card hover:border-electric-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Category, Level, Schedule */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold text-electric-700 bg-electric-50 px-2.5 py-1 rounded-md">
                      {course.category}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 border border-slate-200 px-2 py-0.5 rounded">
                      {course.level}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-navy-800 mb-1">{course.title}</h3>
                  <p className="text-xs font-semibold text-cyan-dark mb-3">{course.bengaliTitle}</p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {course.description}
                  </p>

                  {/* Modules Outline */}
                  <div className="bg-surface-light rounded-2xl p-4 mb-6 border border-slate-100">
                    <p className="text-xs font-bold text-slate-800 mb-2.5 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-electric-600" />
                      <span>Syllabus Modules Outline:</span>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-600">
                      {course.modules.map((mod, i) => (
                        <div key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span>{mod}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Capstone Project Highlight */}
                  <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-200/60 text-xs text-slate-700 mb-6">
                    <span className="font-bold text-electric-700">Hands-on Capstone: </span>
                    <span>{course.handsOnProject}</span>
                  </div>
                </div>

                {/* Footer Info & WhatsApp Enroll Button */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{course.duration}</span>
                    </span>
                    <span>•</span>
                    <span>{course.schedule}</span>
                  </div>

                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20HijiBusy%20Team%2C%20I%20am%20interested%20in%20enrolling%20in%20the%20course%3A%20${encodeURIComponent(course.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors shadow-sm"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Inquire / Enroll on WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Admission Inquiry Box */}
        <div className="bg-navy-800 text-white rounded-3xl p-8 sm:p-10 shadow-xl">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-8">
            <h3 className="text-2xl font-bold">Have Questions About Batch Schedules or Fees?</h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Submit your inquiry below or visit HijiBusy to see our hardware lab in person.
            </p>
          </div>

          <form onSubmit={handleEnroll} className="max-w-xl mx-auto space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Shakil Hossain"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-accent"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Mobile / WhatsApp Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 01700-000000"
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-accent"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Select Program of Interest</label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-accent"
              >
                {allCourses.map((c) => (
                  <option key={c.id} value={c.title} className="bg-slate-900 text-white">
                    {c.title} ({c.duration})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-cyan-accent hover:bg-cyan-400 text-navy-900 font-bold text-sm transition-colors shadow-md"
            >
              Connect with Admissions Counselor via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
