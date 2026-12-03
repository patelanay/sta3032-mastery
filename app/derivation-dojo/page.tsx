'use client';

import { useState, useCallback, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { derivations } from '@/data/derivations';
import { addNoteSheetEntry, saveProofMastery, getAppState } from '@/lib/storage';
import { generateId, cn } from '@/lib/utils';
import { KatexRenderer } from '@/components/ui/KatexRenderer';
import type { DerivationProof, ProofStep } from '@/types';

// ───────── Difficulty mapping ─────────
const DIFFICULTY: Record<number, { label: string; color: string }> = {
  1: { label: 'Medium', color: 'bg-yellow-700 text-yellow-100' },
  2: { label: 'Hard', color: 'bg-orange-700 text-orange-100' },
  3: { label: 'Hard', color: 'bg-orange-700 text-orange-100' },
  4: { label: 'Medium', color: 'bg-yellow-700 text-yellow-100' },
  5: { label: 'Hard', color: 'bg-orange-700 text-orange-100' },
  6: { label: 'Medium', color: 'bg-yellow-700 text-yellow-100' },
  7: { label: 'Hard', color: 'bg-orange-700 text-orange-100' },
  8: { label: 'Hard', color: 'bg-orange-700 text-orange-100' },
};

const GAME_PLANS: Record<number, { goal: string; moves: string[] }> = {
  1: {
    goal: 'Show that the slope formula b₁ hits the true slope β₁ on average, find its variance, and show it is independent of Ȳ.',
    moves: [
      'Move 1: Rewrite b₁ = ∑ kᵢ Yᵢ where kᵢ = (xᵢ − x̄)/S_xx (drop Ȳ using ∑(xᵢ−x̄)=0).',
      'Move 2: Take E[b₁] using E[Yᵢ] = β₀ + β₁xᵢ; β₀ vanishes because ∑kᵢ = 0.',
      'Move 3: Take Var(b₁) = σ²∑kᵢ² = σ²/S_xx, and Cov(Ȳ, b₁) = (σ²/n)∑kᵢ = 0.',
    ],
  },
  2: {
    goal: 'Connect correlation r to slope b₁, and show that R² in simple regression is literally just r².',
    moves: [
      'Move 1: Write r = S_xy / √(S_xx S_yy) and divide top/bottom by (n−1) to get s_x and s_y.',
      'Move 2: Substitute S_xy = b₁ S_xx into SSR = b₁ S_xy to get SSR = b₁² S_xx.',
      'Move 3: Divide SSR by S_yy and simplify to get r².',
    ],
  },
  3: {
    goal: 'Prove Total Variation = Explained + Unexplained (SST = SSR + SSE) from scratch.',
    moves: [
      'Move 1: Inside (yᵢ − ȳ)², add and subtract ŷᵢ: [(yᵢ − ŷᵢ) + (ŷᵢ − ȳ)]².',
      'Move 2: Expand (a + b)² = a² + b² + 2ab and sum all i = 1..n.',
      'Move 3: Show the cross-term 2∑(yᵢ − ŷᵢ)(ŷᵢ − ȳ) = 0 using ∑eᵢ = 0 and ∑eᵢxᵢ = 0.',
    ],
  },
  4: {
    goal: 'Show what happens to the regression line when you shift or rescale x (like °C to °F) or y.',
    moves: [
      'Move 1: Write the new variable in terms of the old one (e.g., F = 1.8C + 32).',
      'Move 2: Solve for the old variable (C = (F − 32)/1.8) and plug it into ŷ = b₀ + b₁C.',
      'Move 3: Collect the constant terms for the new intercept and the x-coefficient for the new slope.',
    ],
  },
  5: {
    goal: 'Show that in Simple Linear Regression, testing the slope (t-test) is identical to the ANOVA F-test (F = t²).',
    moves: [
      'Move 1: Write F = MSR / MSE = SSR / s² (since df_Reg = 1).',
      'Move 2: Replace SSR with b₁² S_xx.',
      'Move 3: Notice b₁² S_xx / s² = [b₁ / (s / √S_xx)]² = t²!',
    ],
  },
  6: {
    goal: 'Prove that adding a single predictor (q = 1) makes the Partial F-test equal to that predictor’s t².',
    moves: [
      'Move 1: Write Partial F = (SSE_red − SSE_full) / MSE_full (since q = 1).',
      'Move 2: Use the fact that dropping 1 variable increases SSE by b_j² / SE(b_j)² × MSE_full.',
      'Move 3: Cancel MSE_full to leave [b_j / SE(b_j)]² = t_j².',
    ],
  },
  7: {
    goal: 'Derive E[X] and Var(X) or a probability distribution property from its PMF/PDF.',
    moves: [
      'Move 1: Write the definition E[X] = ∑ x·f(x) (discrete) or ∫ x·f(x) dx (continuous).',
      'Move 2: Factor out constants or use integration by parts / known series.',
      'Move 3: Use Var(X) = E[X²] − (E[X])².',
    ],
  },
  8: {
    goal: 'Show why the Welch / Pooled / Paired t-test formula works from the variance of differences.',
    moves: [
      'Move 1: Write the difference X̄₁ − X̄₂ (or D̄ for paired).',
      'Move 2: Take Var(X̄₁ − X̄₂) = Var(X̄₁) + Var(X̄₂) = σ₁²/n₁ + σ₂²/n₂ (independence).',
      'Move 3: Take √Var to get the Standard Error in the denominator of t.',
    ],
  },
};

// ───────── Sortable Step ─────────
function SortableStep({
  step,
  index,
  status,
}: {
  step: ProofStep;
  index: number;
  status: 'default' | 'correct' | 'wrong';
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: step.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        'p-4 rounded-xl border cursor-grab active:cursor-grabbing select-none transition-colors',
        status === 'correct' && 'border-emerald-600 bg-emerald-900/30',
        status === 'wrong' && 'border-rose-600 bg-rose-900/30',
        status === 'default' && 'border-gray-700 bg-gray-800/60 hover:border-gray-500',
      )}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 text-sm font-mono text-gray-500 shrink-0">
          {status === 'correct' ? '✓' : status === 'wrong' ? '✗' : `${index + 1}.`}
        </span>
        <div className="space-y-2">
          <p className="text-gray-200 text-sm">{step.content}</p>
          {step.latex && (
            <div className="text-gray-300">
              <KatexRenderer math={step.latex} display />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ───────── Step Ordering Mode ─────────
function StepOrderingMode({ proof }: { proof: DerivationProof }) {
  const [items, setItems] = useState<ProofStep[]>(() => {
    const shuffled = [...proof.steps];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  });
  const [statuses, setStatuses] = useState<('default' | 'correct' | 'wrong')[]>(
    () => proof.steps.map(() => 'default')
  );
  const [checked, setChecked] = useState(false);
  const [mastered, setMastered] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setItems(prev => {
      const oldIdx = prev.findIndex(s => s.id === active.id);
      const newIdx = prev.findIndex(s => s.id === over.id);
      return arrayMove(prev, oldIdx, newIdx);
    });
    setStatuses(proof.steps.map(() => 'default'));
    setChecked(false);
  }

  useEffect(() => {
    const s = getAppState();
    if (s.proofProgress?.masteredIds?.includes(proof.id)) {
      setMastered(true);
      setItems([...proof.steps]);
      setStatuses(proof.steps.map(() => 'correct'));
    }
  }, [proof.id, proof.steps]);

  function checkOrder() {
    const newStatuses = items.map((step, idx) =>
      step.id === proof.steps[idx].id ? 'correct' : 'wrong'
    );
    setStatuses(newStatuses as ('correct' | 'wrong')[]);
    setChecked(true);
    if (newStatuses.every(s => s === 'correct')) {
      setMastered(true);
      saveProofMastery(proof.id);
    }
  }

  function revealOrder() {
    setItems([...proof.steps]);
    setStatuses(proof.steps.map(() => 'correct'));
    setChecked(true);
    setMastered(true);
    saveProofMastery(proof.id);
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-400">
        Drag the steps into the correct proof order, then click <strong className="text-gray-200">Check Order</strong>.
      </p>

      {mastered && (
        <div className="p-4 bg-emerald-900/30 border border-emerald-700 rounded-xl text-center">
          <span className="text-2xl">⭐</span>
          <p className="text-emerald-400 font-bold mt-1">✓ Proof mastered!</p>
        </div>
      )}

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map(s => s.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {items.map((step, idx) => (
              <SortableStep key={step.id} step={step} index={idx} status={statuses[idx]} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <div className="flex gap-3">
        <button
          onClick={checkOrder}
          className="flex-1 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors"
        >
          Check Order
        </button>
        <button
          onClick={revealOrder}
          className="px-4 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 text-gray-200 font-medium transition-colors"
        >
          Reveal Correct Order
        </button>
      </div>

      {checked && !mastered && (
        <p className="text-sm text-rose-400 text-center">
          Some steps are out of order. Try again or reveal the correct order.
        </p>
      )}
    </div>
  );
}

// ───────── Step-by-Step Reveal Mode ─────────
function StepRevealMode({ proof }: { proof: DerivationProof }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [mastered, setMastered] = useState(false);
  const step = proof.steps[currentStep];

  function handleFlag() {
    addNoteSheetEntry({
      itemId: proof.id,
      side: 'B',
      priority: 'proof',
      title: proof.title,
      content: proof.description,
      customNote: '',
      masteryStreak: 0,
      archived: false,
    });
  }

  return (
    <div className="space-y-5">
      {/* Progress */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-gray-400">
          <span>Step {currentStep + 1} of {proof.steps.length}</span>
          {mastered && <span className="text-emerald-400 font-semibold">✓ Proof mastered! ⭐</span>}
        </div>
        <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-600 transition-all"
            style={{ width: `${((currentStep + 1) / proof.steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Step card */}
      <div className="bg-gray-800/60 border border-indigo-700/40 rounded-xl p-5 space-y-3">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 bg-indigo-700 rounded-full text-white text-sm font-bold flex items-center justify-center shrink-0">
            {currentStep + 1}
          </span>
          <p className="text-gray-200 font-medium">{step.content}</p>
        </div>
        {step.latex && (
          <div className="bg-gray-900/60 rounded-lg p-4">
            <KatexRenderer math={step.latex} display />
          </div>
        )}
        <div className="pt-2 border-t border-gray-700">
          <p className="text-xs font-semibold text-yellow-400 uppercase tracking-wide mb-1">Why this step:</p>
          <p className="text-sm text-gray-300 leading-relaxed">{step.explanation}</p>
        </div>
      </div>

      {/* Nav */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setCurrentStep(i => Math.max(0, i - 1))}
          disabled={currentStep === 0}
          className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-30 text-gray-200 font-medium transition-colors"
        >
          ← Previous Step
        </button>
        <div className="flex-1" />
        <button
          onClick={handleFlag}
          className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-amber-700/40 text-amber-400 font-medium transition-colors border border-amber-700/30"
        >
          🔖 Flag proof
        </button>
        {currentStep < proof.steps.length - 1 ? (
          <button
            onClick={() => setCurrentStep(i => i + 1)}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors"
          >
            Next Step →
          </button>
        ) : (
          <button
            onClick={() => setMastered(true)}
            className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-colors"
          >
            ✓ Mark Mastered
          </button>
        )}
      </div>
    </div>
  );
}

// ───────── Proof Trainer Panel ─────────
function ProofTrainer({ proof, onClose }: { proof: DerivationProof; onClose: () => void }) {
  const [mode, setMode] = useState<'ordering' | 'reveal'>('ordering');

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gray-900 border-b border-gray-700 px-6 py-4 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs bg-purple-800 text-purple-200 px-2 py-0.5 rounded-full font-medium">
                Pattern {proof.pattern}
              </span>
            </div>
            <h2 className="text-lg font-bold text-white">{proof.title}</h2>
            <p className="text-sm text-gray-400 mt-0.5">{proof.description}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-300 text-xl ml-4 shrink-0">✕</button>
        </div>

        {/* Plain-English Game Plan */}
        {GAME_PLANS[proof.pattern] && (
          <div className="mx-6 mt-4 p-4 rounded-xl bg-blue-950/30 border border-blue-800/50 space-y-2 text-xs">
            <p className="font-bold text-blue-300 uppercase tracking-wider">
              🎯 Plain-English Game Plan (How to Replicate This Proof)
            </p>
            <p className="text-gray-200">{GAME_PLANS[proof.pattern].goal}</p>
            <ul className="space-y-1 text-gray-300 pl-2 border-l-2 border-blue-500/50">
              {GAME_PLANS[proof.pattern].moves.map((mv, i) => (
                <li key={i}>{mv}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Mode tabs */}
        <div className="px-6 py-3 border-b border-gray-800 flex gap-1">
          {(['ordering', 'reveal'] as const).map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={cn(
                'px-4 py-1.5 rounded-lg text-sm font-medium transition-colors',
                mode === m ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-gray-200'
              )}
            >
              {m === 'ordering' ? '⇅ Step Ordering' : '👁 Step-by-Step Reveal'}
            </button>
          ))}
        </div>

        <div className="p-6">
          {mode === 'ordering' ? (
            <StepOrderingMode proof={proof} />
          ) : (
            <StepRevealMode proof={proof} />
          )}
        </div>
      </div>
    </div>
  );
}

// ───────── Page ─────────
export default function DerivationDojoPage() {
  const [activeProof, setActiveProof] = useState<DerivationProof | null>(null);

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Derivation Dojo</h1>
        <p className="text-sm text-gray-400 mt-1">Q4–Q7 Proof Patterns</p>
        <div className="mt-3 p-4 bg-purple-950/30 border border-purple-800/40 rounded-xl">
          <p className="text-purple-200 text-sm">
            <strong>Questions 4–7 carry 40% of the exam.</strong> These are the 8 proof patterns that appear across Practice Finals 1–3.
            Practice ordering the steps before you memorize — understanding <em>why</em> each step follows is what gets you full marks.
          </p>
        </div>
      </div>

      {/* Proof Prep Bridge: 4 Algebra Tricks */}
      <div className="rounded-2xl border border-indigo-800/50 bg-indigo-950/20 p-5 space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-base font-bold text-indigo-300">
            🧰 Proof Prep: The 4 Algebra Tricks Used in Every Q4–Q7 Proof
          </h2>
          <span className="text-[11px] font-mono text-indigo-400">Read this first before ordering steps!</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-gray-950/70 border border-gray-800 p-3 space-y-1">
            <p className="font-bold text-white">Trick 1: Deviations from the mean sum to 0</p>
            <p className="font-mono text-indigo-300">∑(xᵢ − x̄) = 0  and  ∑(yᵢ − ŷᵢ) = 0</p>
            <p className="text-gray-400">Whenever you see a constant times (xᵢ − x̄) inside a sum, that entire term vanishes to 0!</p>
          </div>
          <div className="rounded-xl bg-gray-950/70 border border-gray-800 p-3 space-y-1">
            <p className="font-bold text-white">Trick 2: Drop ȳ inside S_xy</p>
            <p className="font-mono text-indigo-300">∑(xᵢ − x̄)(yᵢ − ȳ) = ∑(xᵢ − x̄)yᵢ</p>
            <p className="text-gray-400">Because ȳ∑(xᵢ − x̄) = 0 (Trick 1), you can drop ȳ to make b₁ a linear combination of Yᵢ!</p>
          </div>
          <div className="rounded-xl bg-gray-950/70 border border-gray-800 p-3 space-y-1">
            <p className="font-bold text-white">Trick 3: Add &amp; subtract ŷᵢ (SST = SSR + SSE)</p>
            <p className="font-mono text-indigo-300">yᵢ − ȳ = (yᵢ − ŷᵢ) + (ŷᵢ − ȳ)</p>
            <p className="text-gray-400">Square both sides and sum: the cross-term 2∑(yᵢ − ŷᵢ)(ŷᵢ − ȳ) equals 0!</p>
          </div>
          <div className="rounded-xl bg-gray-950/70 border border-gray-800 p-3 space-y-1">
            <p className="font-bold text-white">Trick 4: Variance of b₁ uses independence</p>
            <p className="font-mono text-indigo-300">Var(∑ cᵢYᵢ) = ∑ cᵢ² Var(Yᵢ) = σ² ∑ cᵢ²</p>
            <p className="text-gray-400">With cᵢ = (xᵢ − x̄)/S_xx, ∑ cᵢ² = S_xx / S_xx² = 1 / S_xx, giving Var(b₁) = σ² / S_xx.</p>
          </div>
        </div>
      </div>

      {/* Proof grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {derivations.map(proof => {
          const diff = DIFFICULTY[proof.pattern] ?? { label: 'Medium', color: 'bg-yellow-700 text-yellow-100' };
          return (
            <button
              key={proof.id}
              onClick={() => setActiveProof(proof)}
              className="text-left p-5 bg-gray-800/60 border border-gray-700 hover:border-purple-600/60 hover:bg-gray-800 rounded-2xl transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="w-9 h-9 bg-purple-800/60 group-hover:bg-purple-700/60 rounded-lg text-purple-200 font-bold text-lg flex items-center justify-center transition-colors">
                  {proof.pattern}
                </span>
                <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', diff.color)}>
                  {diff.label}
                </span>
              </div>
              <h3 className="font-semibold text-white mb-1">{proof.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{proof.description}</p>
              <div className="mt-3 flex items-center gap-1 text-xs text-gray-500">
                <span>{proof.steps.length} steps</span>
                <span>·</span>
                <span className="text-purple-400 group-hover:text-purple-300">Open Proof Trainer →</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Trainer modal */}
      {activeProof && (
        <ProofTrainer proof={activeProof} onClose={() => setActiveProof(null)} />
      )}
    </main>
  );
}
