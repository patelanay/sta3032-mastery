export interface RoadmapStep {
  id: string;
  stepNum: number;
  day: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  dayTitle: string;
  module: 1 | 2 | 3 | 4 | 5 | 6;
  kind: 'module-topics' | 'scenario-drill' | 'walkthrough' | 'checkpoint-gate' | 'exam-milestone';
  title: string;
  shortDesc: string;
  estimatedMinutes: number;
  href: string;
}

export const ROADMAP_STEPS: RoadmapStep[] = [
  // ── DAY 1 (DEC 1): MODULE 5 — LINEAR REGRESSION ──
  {
    id: 'd1-mod5-playbook',
    stepNum: 1,
    day: 1,
    dayTitle: 'Day 1 (Dec 1) — Linear Regression (Module 5)',
    module: 5,
    kind: 'module-topics',
    title: 'Module 5 Playbook: SLR, MLR, Partial F, CI vs PI',
    shortDesc: 'Use I Do → We Do → You Do on b₀, b₁, s², CI vs PI (+1 radical), Partial F, R²_adj, and AIC.',
    estimatedMinutes: 60,
    href: '/module-explorer/5',
  },
  {
    id: 'd1-mod5-walkthroughs',
    stepNum: 2,
    day: 1,
    dayTitle: 'Day 1 (Dec 1) — Linear Regression (Module 5)',
    module: 5,
    kind: 'walkthrough',
    title: '5-Stage Regression Walkthroughs',
    shortDesc: 'Practice writing out full multi-part SLR/MLR exam problems step by step.',
    estimatedMinutes: 45,
    href: '/walkthroughs?module=5',
  },
  {
    id: 'd1-mod5-check',
    stepNum: 3,
    day: 1,
    dayTitle: 'Day 1 (Dec 1) — Linear Regression (Module 5)',
    module: 5,
    kind: 'checkpoint-gate',
    title: 'Module 5 Regression Checkpoint',
    shortDesc: 'Verify Partial F, CI vs PI, and F = t² under exam pressure.',
    estimatedMinutes: 20,
    href: '/module-explorer/5#checkpoint',
  },

  // ── DAY 2 (DEC 2): MODULE 6 — ANOVA, TUKEY, BONFERRONI & RCBD ──
  {
    id: 'd2-mod6-playbook',
    stepNum: 4,
    day: 2,
    dayTitle: 'Day 2 (Dec 2) — ANOVA & Multiple Comparisons (Module 6)',
    module: 6,
    kind: 'module-topics',
    title: 'Module 6 Playbook: CRD, Bonferroni, Tukey HSD & RCBD',
    shortDesc: 'ANOVA tables, α/g Bonferroni, Tukey q√(MSE/n), unequal n, and RCBD (b−1)(t−1) df.',
    estimatedMinutes: 60,
    href: '/module-explorer/6',
  },
  {
    id: 'd2-mod6-check',
    stepNum: 5,
    day: 2,
    dayTitle: 'Day 2 (Dec 2) — ANOVA & Multiple Comparisons (Module 6)',
    module: 6,
    kind: 'checkpoint-gate',
    title: 'Module 6 ANOVA & RCBD Checkpoint',
    shortDesc: 'Practice RCBD df, Tukey HSD threshold W, and reading R TukeyHSD() output.',
    estimatedMinutes: 25,
    href: '/module-explorer/6#checkpoint',
  },

  // ── DAY 3 (DEC 3): MODULES 4 & 3 — 2-SAMPLE, CHI-SQUARE & 1-SAMPLE ──
  {
    id: 'd3-mod4-playbook',
    stepNum: 6,
    day: 3,
    dayTitle: 'Day 3 (Dec 3) — Two-Sample, Chi-Square & One-Sample (Mods 4 & 3)',
    module: 4,
    kind: 'module-topics',
    title: 'Module 4 Playbook: Welch vs Pooled vs Paired & Chi-Square',
    shortDesc: 'Welch t (round ν down!), Pooled t, Paired t, and Chi-Square (r−1)(c−1).',
    estimatedMinutes: 60,
    href: '/module-explorer/4',
  },
  {
    id: 'd3-scenarios',
    stepNum: 7,
    day: 3,
    dayTitle: 'Day 3 (Dec 3) — Two-Sample, Chi-Square & One-Sample (Mods 4 & 3)',
    module: 4,
    kind: 'scenario-drill',
    title: 'Test Selection Drill (Welch vs Pooled vs Paired)',
    shortDesc: 'Read a problem paragraph and immediately pick the right test.',
    estimatedMinutes: 30,
    href: '/scenarios?module=4',
  },
  {
    id: 'd3-mod3-playbook',
    stepNum: 8,
    day: 3,
    dayTitle: 'Day 3 (Dec 3) — Two-Sample, Chi-Square & One-Sample (Mods 4 & 3)',
    module: 3,
    kind: 'module-topics',
    title: 'Module 3 Playbook: One-Sample Inference (t vs z, Prop, χ² σ²)',
    shortDesc: 'When to use t vs z, proportion SE (p₀ vs p̂), and asymmetric Chi-Square variance CI.',
    estimatedMinutes: 45,
    href: '/module-explorer/3',
  },

  // ── DAY 4 (DEC 4): MODULES 2 & 1 + PREDICTED QUESTION BANK ──
  {
    id: 'd4-mod2-playbook',
    stepNum: 9,
    day: 4,
    dayTitle: 'Day 4 (Dec 4) — Prob/Stats & Predicted Question Bank',
    module: 2,
    kind: 'module-topics',
    title: 'Modules 2 & 1 Quick-Hit Playbook (Bayes, Cov, CLT, 1.5×IQR)',
    shortDesc: 'Bayes tree setup, Var(aX+bY) with Cov, CLT, 1.5×IQR fences, and s².',
    estimatedMinutes: 45,
    href: '/module-explorer/2',
  },
  {
    id: 'd4-question-bank',
    stepNum: 10,
    day: 4,
    dayTitle: 'Day 4 (Dec 4) — Prob/Stats & Predicted Question Bank',
    module: 5,
    kind: 'checkpoint-gate',
    title: 'Final Module: 20-Question Predicted Exam Bank',
    shortDesc: 'From-scratch question bank modeled on Exam 1, 2, and 3 patterns. Finish before Practice Finals!',
    estimatedMinutes: 120,
    href: '/question-bank',
  },

  // ── DAY 5 (DEC 5): PRACTICE EXAM CRAM DAY 1 ──
  {
    id: 'd5-pf2',
    stepNum: 11,
    day: 5,
    dayTitle: 'Day 5 (Dec 5) — Practice Exam Cram Day 1',
    module: 5,
    kind: 'exam-milestone',
    title: 'Practice Final 2 (Linear Regression Focus)',
    shortDesc: 'Timed exam simulation focused heavily on SLR, MLR, ANOVA, and Partial F.',
    estimatedMinutes: 90,
    href: '/exam-simulator?exam=2',
  },
  {
    id: 'd5-pf3',
    stepNum: 12,
    day: 5,
    dayTitle: 'Day 5 (Dec 5) — Practice Exam Cram Day 1',
    module: 6,
    kind: 'exam-milestone',
    title: 'Practice Final 3 (Full Comprehensive Simulator)',
    shortDesc: 'Full 120-minute exam covering Regression + RCBD + CRD/Tukey + Mixed Inference.',
    estimatedMinutes: 120,
    href: '/exam-simulator?exam=3',
  },

  // ── DAY 6 (DEC 6): PRACTICE EXAM CRAM DAY 2 ──
  {
    id: 'd6-pf1',
    stepNum: 13,
    day: 6,
    dayTitle: 'Day 6 (Dec 6) — Practice Exam Cram Day 2',
    module: 3,
    kind: 'exam-milestone',
    title: 'Practice Final 1 (Mixed Foundation Simulator)',
    shortDesc: 'Test yourself on mixed problems across all modules under timed conditions.',
    estimatedMinutes: 90,
    href: '/exam-simulator?exam=1',
  },
  {
    id: 'd6-review',
    stepNum: 14,
    day: 6,
    dayTitle: 'Day 6 (Dec 6) — Practice Exam Cram Day 2',
    module: 6,
    kind: 'checkpoint-gate',
    title: 'Review: Clear Weak Spots & Memorize Module 6 (ANOVA/RCBD)',
    shortDesc: 'Modules 1–5 are on your Final Exam Formula Sheet! Only Module 6 (CRD, Tukey, Bonferroni, RCBD) must be memorized.',
    estimatedMinutes: 60,
    href: '/note-sheet',
  },

  // ── DAY 7 (DEC 7): LIGHT POLISH BEFORE EXAM DAY ──
  {
    id: 'd7-polish',
    stepNum: 15,
    day: 7,
    dayTitle: 'Day 7 (Dec 7) — Light Polish & Rest',
    module: 5,
    kind: 'scenario-drill',
    title: 'Final Polish: Plain-English Guide & Light Warmup',
    shortDesc: 'Skim the Plain-English Guide once, do a 15-min warmup, and sleep early for Dec 8, 10:00 AM.',
    estimatedMinutes: 45,
    href: '/survival-guide',
  },
];
