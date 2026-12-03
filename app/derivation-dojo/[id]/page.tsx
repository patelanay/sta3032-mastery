'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { proofLessons } from '@/data/proofLessons';
import { KatexRenderer } from '@/components/ui/KatexRenderer';

export default function ProofLessonPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const lesson = proofLessons[id];

  if (!lesson) {
    return (
      <main className="min-h-screen bg-gray-950 text-gray-100 p-8 text-center space-y-4">
        <p className="text-xl font-bold">Proof lesson not found.</p>
        <button
          onClick={() => router.push('/derivation-dojo')}
          className="px-4 py-2 bg-indigo-600 rounded-xl text-sm font-semibold text-white"
        >
          ← Back to Derivation Dojo
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 p-6 max-w-4xl mx-auto space-y-8">
      {/* Top Nav */}
      <div className="flex items-center justify-between">
        <Link
          href="/derivation-dojo"
          className="text-indigo-400 hover:underline text-sm font-medium"
        >
          ← Back to All Proofs
        </Link>
        <span className="text-xs font-mono px-3 py-1 rounded-full bg-purple-950 text-purple-300 border border-purple-800">
          Pattern {lesson.pattern}
        </span>
      </div>

      {/* Header */}
      <div className="space-y-3 border-b border-gray-800 pb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
          {lesson.title}
        </h1>
        <div className="rounded-xl bg-emerald-950/30 border border-emerald-800/50 px-4 py-2.5 text-xs text-emerald-200">
          <strong className="text-emerald-400">📍 Formula Sheet:</strong> {lesson.sheetLocation}
        </div>
        <div className="rounded-xl bg-amber-950/25 border border-amber-800/50 px-4 py-3 text-xs sm:text-sm text-amber-100">
          <strong className="text-amber-400 block mb-1">📝 How It Shows Up on the Exam:</strong>
          {lesson.examPrompt}
        </div>
      </div>

      {/* Human Intuition */}
      <section className="rounded-2xl bg-blue-950/25 border border-blue-800/50 p-5 space-y-2">
        <h2 className="text-sm font-bold text-blue-300 uppercase tracking-wider">
          💡 Before You Write a Single Symbol (Plain English)
        </h2>
        <p className="text-sm text-gray-200 leading-relaxed">{lesson.humanIntuition}</p>
      </section>

      {/* Line-by-Line Walkthrough */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white border-b border-gray-800 pb-2">
          🪜 Line-by-Line Walkthrough (How to Replicate It)
        </h2>

        <div className="space-y-4">
          {lesson.steps.map((s) => (
            <div
              key={s.stepNum}
              className="rounded-2xl border border-gray-800 bg-gray-900 p-5 space-y-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {s.stepNum}
                </span>
                <h3 className="text-base font-bold text-white">{s.title}</h3>
              </div>

              <div className="rounded-xl bg-gray-950 border border-gray-800 p-3.5 overflow-x-auto text-center">
                <KatexRenderer latex={s.latex} display={true} />
              </div>

              <p className="text-sm text-gray-200 leading-relaxed">{s.humanExplanation}</p>

              {s.keyAlgebraTrick && (
                <div className="rounded-lg bg-indigo-950/40 border border-indigo-800/50 px-3 py-2 text-xs text-indigo-200">
                  <strong className="text-indigo-400">Key Trick:</strong> {s.keyAlgebraTrick}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Common Mistake */}
      <div className="rounded-xl bg-rose-950/25 border border-rose-800/50 p-4 text-xs sm:text-sm text-rose-200">
        <strong className="text-rose-400">⚠️ #1 Exam Mistake to Avoid:</strong> {lesson.commonMistake}
      </div>

      {/* Practice CTA */}
      <div className="pt-2 flex items-center justify-between flex-wrap gap-3">
        <Link
          href={`/derivation-dojo?practice=${lesson.id}`}
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-colors shadow-lg"
        >
          🎯 Ready — Practice Ordering These Steps →
        </Link>
        <Link
          href="/derivation-dojo"
          className="text-xs text-gray-400 hover:text-white underline"
        >
          Back to All Proofs
        </Link>
      </div>
    </main>
  );
}
