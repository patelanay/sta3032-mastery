'use client';

import { useState } from 'react';
import { questionBank, type BankQuestion } from '@/data/questionBank';
import { ModuleBadge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

type FilterMod = 'all' | 5 | 6 | 4 | 3 | 2 | 1;

const FILTER_TABS: { key: FilterMod; label: string }[] = [
  { key: 'all', label: 'All (20)' },
  { key: 5, label: 'Mod 5: Regression (7)' },
  { key: 6, label: 'Mod 6: ANOVA & RCBD (4)' },
  { key: 4, label: 'Mod 4: 2-Sample & χ² (4)' },
  { key: 3, label: 'Mod 3: 1-Sample (2)' },
  { key: 2, label: 'Mod 2: Prob (2)' },
  { key: 1, label: 'Mod 1: Stats (1)' },
];

export default function QuestionBankPage() {
  const [filter, setFilter] = useState<FilterMod>('all');
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [solved, setSolved] = useState<Record<string, boolean>>({});

  const filtered = filter === 'all' ? questionBank : questionBank.filter((q) => q.module === filter);
  const solvedCount = Object.values(solved).filter(Boolean).length;

  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 p-6 max-w-5xl mx-auto space-y-6">
      <div className="border-b border-gray-800 pb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            Final Module — Predicted Exam Question Bank
          </span>
          <h1 className="text-3xl font-black text-white mt-1">
            Predicted Final Exam Question Bank
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-2xl">
            20 original, from-scratch exam problems modeled directly on Exam 1, 2, and 3 patterns. Work through these before taking the timed Practice Finals.
          </p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-xs font-mono text-emerald-400 shrink-0">
          Completed: {solvedCount} / {questionBank.length}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {FILTER_TABS.map((t) => (
          <button
            key={String(t.key)}
            onClick={() => setFilter(t.key)}
            className={cn(
              'px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors border',
              filter === t.key
                ? 'bg-indigo-600 text-white border-indigo-500'
                : 'bg-gray-900 text-gray-400 border-gray-800 hover:text-white'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Questions List */}
      <div className="space-y-5">
        {filtered.map((q: BankQuestion, idx: number) => (
          <div
            key={q.id}
            className={cn(
              'rounded-2xl border p-5 space-y-4 transition-colors',
              solved[q.id]
                ? 'bg-emerald-950/15 border-emerald-800/60'
                : 'bg-gray-900 border-gray-800'
            )}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-bold text-gray-400">#{idx + 1}</span>
                <ModuleBadge module={q.module} />
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-950/60 text-amber-300 border border-amber-800/60 font-semibold">
                  {q.predictedFrom}
                </span>
              </div>
              <button
                onClick={() => setSolved((p) => ({ ...p, [q.id]: !p[q.id] }))}
                className={cn(
                  'px-3 py-1 rounded-lg text-xs font-bold border transition-colors',
                  solved[q.id]
                    ? 'bg-emerald-700 text-white border-emerald-600'
                    : 'bg-gray-950 text-gray-400 border-gray-700 hover:text-white'
                )}
              >
                {solved[q.id] ? '✓ Solved' : 'Mark Solved'}
              </button>
            </div>

            <div>
              <h2 className="text-base font-bold text-white mb-1.5">{q.title}</h2>
              <p className="text-sm text-gray-200 leading-relaxed">{q.prompt}</p>
            </div>

            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setOpenHints((p) => ({ ...p, [q.id]: !p[q.id] }))}
                className="px-3 py-1.5 rounded-lg bg-amber-950/60 hover:bg-amber-900/60 text-amber-300 border border-amber-800/60 text-xs font-semibold transition-colors"
              >
                {openHints[q.id] ? 'Hide Hint' : '💡 Show Formula Hint'}
              </button>
              <button
                onClick={() => setOpenSolutions((p) => ({ ...p, [q.id]: !p[q.id] }))}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors"
              >
                {openSolutions[q.id] ? 'Hide Solution' : '🔍 Show Step-by-Step Solution'}
              </button>
            </div>

            {openHints[q.id] && (
              <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-800/50 text-xs text-amber-200">
                <strong>Hint:</strong> {q.hint}
              </div>
            )}

            {openSolutions[q.id] && (
              <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                  Step-by-Step Solution
                </p>
                <div className="space-y-1 pl-3 border-l-2 border-indigo-500/60">
                  {q.solutionSteps.map((s, i) => (
                    <p key={i} className="text-xs text-gray-200 font-mono">
                      {s}
                    </p>
                  ))}
                </div>
                <p className="text-xs font-bold text-emerald-300 bg-emerald-950/50 border border-emerald-800/60 rounded-lg px-3 py-2 inline-block">
                  ✓ {q.finalAnswer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
