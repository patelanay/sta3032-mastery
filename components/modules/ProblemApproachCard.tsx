'use client';

import { useState } from 'react';
import type { ProblemArchetype } from '@/data/problemPlaybook';
import { KatexRenderer } from '@/components/ui/KatexRenderer';
import { FormulaSheetBadge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

type StageTab = 'ido' | 'wedo' | 'youdo';

export function ProblemApproachCard({ item }: { item: ProblemArchetype }) {
  const [tab, setTab] = useState<StageTab>('ido');
  const [weDoInput, setWeDoInput] = useState('');
  const [weDoChecked, setWeDoChecked] = useState(false);
  const [youDoScratch, setYouDoScratch] = useState('');
  const [youDoRevealed, setYouDoRevealed] = useState(false);

  // Use quickExample as "I Do", and generate a clean "We Do" / "You Do" from it or custom fields
  const weDoPrompt = item.weDo?.prompt ?? item.quickExample.prompt;
  const weDoGivenSteps = item.weDo?.givenSteps ?? item.quickExample.solutionSteps.slice(0, -1);
  const weDoBlankLabel = item.weDo?.blankLabel ?? 'Finish the final calculation:';
  const weDoAnswer = item.weDo?.answer ?? item.quickExample.finalAnswer;

  const youDoPrompt = item.youDo?.prompt ?? `Try a fresh one on your own: ${item.quickExample.prompt}`;
  const youDoSteps = item.youDo?.solutionSteps ?? item.quickExample.solutionSteps;
  const youDoFinal = item.youDo?.finalAnswer ?? item.quickExample.finalAnswer;

  return (
    <div className="rounded-2xl border border-gray-800 bg-gray-900 overflow-hidden shadow-lg">
      {/* Header */}
      <div className="p-4 sm:p-5 border-b border-gray-800 bg-gray-950/70 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3 flex-wrap">
          <h3 className="text-lg font-bold text-white">{item.title}</h3>
          <FormulaSheetBadge onExam3Sheet={item.onExam3Sheet} />
        </div>
        <span className="text-xs font-mono text-indigo-400 bg-indigo-950/60 border border-indigo-800/60 px-2.5 py-1 rounded-full">
          Module {item.module}
        </span>
      </div>

      {/* I Do -> We Do -> You Do Tabs */}
      <div className="flex border-b border-gray-800 bg-gray-950/40 text-xs font-bold">
        <button
          type="button"
          onClick={() => setTab('ido')}
          className={cn(
            'flex-1 py-3 px-3 border-b-2 transition-all',
            tab === 'ido'
              ? 'border-indigo-500 text-indigo-300 bg-indigo-950/20'
              : 'border-transparent text-gray-400 hover:text-gray-200'
          )}
        >
          1. Teach &amp; Example (I Do)
        </button>
        <button
          type="button"
          onClick={() => setTab('wedo')}
          className={cn(
            'flex-1 py-3 px-3 border-b-2 transition-all',
            tab === 'wedo'
              ? 'border-amber-500 text-amber-300 bg-amber-950/20'
              : 'border-transparent text-gray-400 hover:text-gray-200'
          )}
        >
          2. Guided Practice (We Do)
        </button>
        <button
          type="button"
          onClick={() => setTab('youdo')}
          className={cn(
            'flex-1 py-3 px-3 border-b-2 transition-all',
            tab === 'youdo'
              ? 'border-emerald-500 text-emerald-300 bg-emerald-950/20'
              : 'border-transparent text-gray-400 hover:text-gray-200'
          )}
        >
          3. Try Yourself (You Do)
        </button>
      </div>

      <div className="p-5 space-y-5">
        {/* TAB 1: I DO (Teach Concept + Variables + Worked Example) */}
        {tab === 'ido' && (
          <div className="space-y-5">
            {/* Plain English Concept */}
            {item.plainEnglishConcept && (
              <div className="rounded-xl bg-blue-950/25 border border-blue-800/40 p-3.5">
                <p className="text-xs font-bold text-blue-300 uppercase tracking-wider mb-1">
                  💡 What This Actually Means (Plain English)
                </p>
                <p className="text-xs text-gray-200 leading-relaxed">{item.plainEnglishConcept}</p>
              </div>
            )}

            {/* Formula Sheet Navigation */}
            {item.sheetLocation && (
              <div className="rounded-xl bg-emerald-950/25 border border-emerald-800/40 px-3.5 py-2.5 text-xs text-emerald-200 flex items-center gap-2">
                <span className="font-bold text-emerald-400 shrink-0">📍 Formula Sheet:</span>
                <span>{item.sheetLocation}</span>
              </div>
            )}

            {/* Trigger Words */}
            <div className="rounded-xl bg-amber-950/30 border border-amber-800/50 p-3.5">
              <p className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                👀 When to Use This (If the Problem Says...)
              </p>
              <ul className="space-y-1">
                {item.triggerWords.map((tw, i) => (
                  <li key={i} className="text-xs text-amber-100 flex items-start gap-2">
                    <span className="text-amber-400 font-bold">→</span>
                    <span>{tw}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Formula + Plain English Variable Decoder */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                📐 Formula &amp; What Each Variable Means in Plain English
              </p>
              <div className="rounded-xl bg-gray-950 border border-gray-800 p-3 overflow-x-auto text-center">
                <KatexRenderer latex={item.formulaLatex} display={true} />
              </div>

              <div className="rounded-xl border border-gray-800 overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-950 text-gray-400 uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-2 px-3 border-b border-gray-800">Symbol</th>
                      <th className="py-2 px-3 border-b border-gray-800">Plain English</th>
                      <th className="py-2 px-3 border-b border-gray-800">Where to Get It</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800 bg-gray-900/60">
                    {item.variables.map((v, i) => (
                      <tr key={i}>
                        <td className="py-2 px-3 font-mono font-bold text-indigo-300 whitespace-nowrap">
                          {v.symbol}
                        </td>
                        <td className="py-2 px-3 text-gray-200 font-medium">{v.meaning}</td>
                        <td className="py-2 px-3 text-gray-400">{v.howToFind}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Worked Example (I Do) */}
            <div className="rounded-xl bg-indigo-950/25 border border-indigo-800/50 p-4 space-y-2.5">
              <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                👨‍🏫 Watch How I Do It (Worked Example)
              </p>
              <p className="text-sm text-white font-medium">{item.quickExample.prompt}</p>
              <div className="space-y-1 pl-3 border-l-2 border-indigo-500/60">
                {item.quickExample.solutionSteps.map((s, i) => (
                  <p key={i} className="text-xs text-gray-200 font-mono leading-relaxed">
                    {s}
                  </p>
                ))}
              </div>
              <p className="text-xs font-bold text-indigo-200 bg-indigo-950/70 border border-indigo-700/60 rounded-lg px-3 py-1.5 inline-block">
                ✓ {item.quickExample.finalAnswer}
              </p>
            </div>

            {item.examTip && (
              <div className="rounded-xl bg-rose-950/25 border border-rose-800/40 p-3.5 text-xs text-rose-200">
                <strong className="text-rose-300">⚠️ Exam Tip / Trap:</strong> {item.examTip}
              </div>
            )}

            <button
              type="button"
              onClick={() => setTab('wedo')}
              className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-colors"
            >
              Got It — Now Let&apos;s Do One Together (We Do) →
            </button>
          </div>
        )}

        {/* TAB 2: WE DO (Faded Completion Problem) */}
        {tab === 'wedo' && (
          <div className="space-y-4">
            <div className="rounded-xl bg-amber-950/25 border border-amber-800/50 p-4 space-y-3">
              <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                🤝 Guided Practice — Finish the Last Step
              </p>
              <p className="text-sm text-white font-medium">{weDoPrompt}</p>

              <div className="space-y-1.5 pl-3 border-l-2 border-amber-500/60">
                {weDoGivenSteps.map((s, i) => (
                  <p key={i} className="text-xs text-gray-300 font-mono">
                    {s}
                  </p>
                ))}
              </div>

              <div className="pt-2 space-y-2">
                <label className="block text-xs font-semibold text-amber-200">
                  {weDoBlankLabel}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={weDoInput}
                    onChange={(e) => setWeDoInput(e.target.value)}
                    placeholder="Type your answer..."
                    className="flex-1 rounded-lg bg-gray-950 border border-gray-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                  <button
                    type="button"
                    onClick={() => setWeDoChecked(true)}
                    className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-colors"
                  >
                    Check
                  </button>
                </div>
              </div>

              {weDoChecked && (
                <div className="p-3 rounded-lg bg-gray-950 border border-amber-700/60 text-xs text-amber-200">
                  <strong className="text-amber-400">Expected Answer:</strong> {weDoAnswer}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setTab('youdo')}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
            >
              Ready — Try a Fresh Problem Yourself (You Do) →
            </button>
          </div>
        )}

        {/* TAB 3: YOU DO (Independent Practice) */}
        {tab === 'youdo' && (
          <div className="space-y-4">
            <div className="rounded-xl bg-emerald-950/20 border border-emerald-800/50 p-4 space-y-3">
              <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                🎯 Your Turn — Walk Through It Yourself
              </p>
              <p className="text-sm text-white font-medium">{youDoPrompt}</p>

              <textarea
                value={youDoScratch}
                onChange={(e) => setYouDoScratch(e.target.value)}
                rows={4}
                placeholder="Write out your steps here (1. Formula, 2. Plug in numbers, 3. Final answer)..."
                className="w-full rounded-xl bg-gray-950 border border-gray-800 p-3 text-xs text-gray-100 placeholder-gray-600 focus:outline-none focus:border-emerald-500 resize-none"
              />

              <button
                type="button"
                onClick={() => setYouDoRevealed(!youDoRevealed)}
                className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold transition-colors"
              >
                {youDoRevealed ? 'Hide Solution' : 'Reveal Full Solution & Check My Work'}
              </button>

              {youDoRevealed && (
                <div className="space-y-1.5 pt-2 border-t border-emerald-900/50">
                  {youDoSteps.map((s, i) => (
                    <p key={i} className="text-xs text-gray-200 font-mono">
                      {s}
                    </p>
                  ))}
                  <p className="text-xs font-bold text-emerald-300 bg-emerald-950/60 border border-emerald-800/60 rounded-lg px-3 py-2 inline-block mt-1">
                    ✓ {youDoFinal}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
