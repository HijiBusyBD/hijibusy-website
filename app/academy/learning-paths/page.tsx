import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Learning Paths — HijiBusy Academy",
  description: "Structured learning paths for AI engineers at every level.",
};

export default function LearningPathsPage() {
  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
          Coming Soon
        </div>
        <h1 className="text-4xl font-bold text-white mb-5">Learning Paths</h1>
        <p className="text-gray-400 max-w-xl mx-auto mb-8">
          Guided learning paths are being designed. Each path will sequence courses from foundational to advanced, with clear prerequisites and milestones.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/academy"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all"
          >
            Browse Specializations
          </Link>
          <Link
            href="/academy/programs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 font-semibold text-sm transition-all border border-gray-700"
          >
            Professional Programs
          </Link>
        </div>
      </div>
    </div>
  );
}
