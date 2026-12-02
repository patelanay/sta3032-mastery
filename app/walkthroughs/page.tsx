'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { getAppState } from '@/lib/storage';
import { walkthroughs } from '@/data/walkthroughs';
import { ModuleBadge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

function WalkthroughsContent() {
  const searchParams = useSearchParams();
  const modParam = Number(searchParams.get('module'));
  const [modFilter, setModFilter] = useState<number | 'all'>(
    [1, 2, 3, 4, 5, 6].includes(modParam) ? modParam : 'all',
  );
  const [progress, setProgress] = useState<Record<string, number>>({});

  useEffect(() => {
    const state = getAppState();
    setProgress((state.walkthroughProgress as Record<string, number>) ?? {});
  }, []);

  const displayed =
    modFilter === 'all' ? walkthroughs : walkthroughs.filter((w) => w.module === modFilter);

  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 p-6 max-w-5xl mx-auto">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">🔍 Guided Walkthroughs</h1>
          <p className="text-gray-400 text-lg">
            {modFilter === 'all'
              ? 'All fully-worked problems, broken into 5 progressive stages.'
              : `Module ${modFilter} problems only — broken into 5 progressive stages.`}
          </p>
        </div>
        {modFilter !== 'all' && (
          <button
            onClick={() => setModFilter('all')}
            className="px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-700 text-xs text-gray-300 hover:text-white self-start"
          >
            Show All Modules
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {displayed.map((w) => {
          const done = progress[w.id] ?? 0;
          const pct = Math.round((done / 5) * 100);

          const SOURCE_STYLES: Record<string, string> = {
            HW: 'bg-purple-900 text-purple-300 border-purple-700',
            PF: 'bg-blue-900 text-blue-300 border-blue-700',
          };

          return (
            <Link
              key={w.id}
              href={`/walkthroughs/${w.id}`}
              className="group block rounded-2xl border border-gray-800 bg-gray-900 hover:border-indigo-500 hover:bg-gray-800 transition-all duration-200 p-5"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <ModuleBadge module={w.module} />
                  <span
                    className={cn(
                      'text-xs font-bold border px-2 py-0.5 rounded-full',
                      SOURCE_STYLES[w.source] ?? 'bg-gray-800 text-gray-400 border-gray-700',
                    )}
                  >
                    {w.source}
                  </span>
                </div>
                {done >= 5 && (
                  <span className="text-emerald-400 text-sm font-semibold flex-shrink-0">✓ Complete</span>
                )}
              </div>

              <h2 className="text-base font-semibold text-white group-hover:text-indigo-300 transition-colors mb-3 leading-snug">
                {w.title}
              </h2>

              {/* Progress */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Stage {Math.min(done, 5)}/5 completed</span>
                  <span className={cn('font-semibold', pct >= 100 ? 'text-emerald-400' : 'text-gray-400')}>
                    {pct}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-gray-700 overflow-hidden">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all duration-500',
                      pct >= 100 ? 'bg-emerald-500' : 'bg-indigo-500',
                    )}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}

export default function WalkthroughsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-950 p-6 text-gray-400">Loading walkthroughs...</div>}>
      <WalkthroughsContent />
    </Suspense>
  );
}
