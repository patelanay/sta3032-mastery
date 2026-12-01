'use client';

import { useState } from 'react';
import type { ProblemArchetype } from '@/data/problemPlaybook';
import { KatexRenderer } from '@/components/ui/KatexRenderer';
import { FormulaSheetBadge } from '@/components/ui/Badge';

export function ProblemApproachCard({ item }: { item: ProblemArchetype }) {
  const [showSolution, setShowSolution] = useState(false);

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

      <div className="p-5 space-y-5">
        {/* 1. Trigger Words */}
        <div className="rounded-xl bg-amber-950/30 border border-amber-800/50 p-3.5">
          <p className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
            👀 If the Problem Says... (Trigger Cues)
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

        {/* 2. Formula + Variable Decoder */}
        <div className="space-y-3">
          <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
            📐 Formula &amp; What Each Variable Means
          </p>
          <div className="rounded-xl bg-gray-950 border border-gray-800 p-3 overflow-x-auto text-center">
            <KatexRenderer latex={item.formulaLatex} display={true} />
          </div>

          <div className="rounded-xl border border-gray-800 overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-950 text-gray-400 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-2 px-3 border-b border-gray-800">Symbol</th>
                  <th className="py-2 px-3 border-b border-gray-800">What It Means</th>
                  <th className="py-2 px-3 border-b border-gray-800">How to Get It From the Problem</th>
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

        {/* 3. Step-by-Step Execution Recipe */}
        <div className="rounded-xl bg-indigo-950/30 border border-indigo-800/50 p-4 space-y-2">
          <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
            🪜 How to Solve It (Exact Exam Steps)
          </p>
          <div className="space-y-1.5">
            {item.executionSteps.map((step, i) => (
              <p key={i} className="text-xs text-gray-200 leading-relaxed">
                {step}
              </p>
            ))}
          </div>
        </div>

        {/* 4. Quick Application Check */}
        <div className="rounded-xl bg-emerald-950/20 border border-emerald-800/40 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              ⚡ Quick Application Check
            </p>
            <button
              type="button"
              onClick={() => setShowSolution(!showSolution)}
              className="px-3 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors"
            >
              {showSolution ? 'Hide Steps' : 'Show Solution Steps'}
            </button>
          </div>

          <p className="text-sm text-gray-100 font-medium">{item.quickExample.prompt}</p>

          {showSolution && (
            <div className="space-y-2 pt-2 border-t border-emerald-900/50">
              {item.quickExample.solutionSteps.map((s, i) => (
                <p key={i} className="text-xs text-gray-300 font-mono">
                  {s}
                </p>
              ))}
              <p className="text-xs font-bold text-emerald-300 bg-emerald-950/60 border border-emerald-800/60 rounded-lg px-3 py-2 inline-block">
                ✓ {item.quickExample.finalAnswer}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
