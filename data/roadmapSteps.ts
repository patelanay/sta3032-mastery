export interface RoadmapStep {
  id: string;
  stepNum: number;
  module: 1 | 2 | 3 | 4 | 5 | 6;
  kind: 'module-topics' | 'scenario-drill' | 'walkthrough' | 'checkpoint-gate' | 'exam-milestone';
  title: string;
  shortDesc: string;
  estimatedMinutes: number;
  href: string;
  prerequisiteStepId?: string;
}

// Ordered from MOST IMPORTANT / MOST RECENT (Majority of Exam) -> LEAST IMPORTANT (Extreme Cramming Order)
export const ROADMAP_STEPS: RoadmapStep[] = [
  // ── PRIORITY 1: MODULE 5 — LINEAR REGRESSION (MAJORITY OF EXAM) ──
  {
    id: 'step-5-1',
    stepNum: 1,
    module: 5,
    kind: 'module-topics',
    title: 'Priority #1 — Linear Regression Playbook (SLR, MLR, Partial F, CI vs PI)',
    shortDesc: 'Majority of the exam! Master b₀, b₁, s², SE(b₁), CI vs PI (+1 radical), Partial F, R²_adj, and AIC.',
    estimatedMinutes: 30,
    href: '/module-explorer/5',
  },
  {
    id: 'step-5-2',
    stepNum: 2,
    module: 5,
    kind: 'walkthrough',
    title: 'Practice: 5-Stage Regression Walkthroughs',
    shortDesc: 'Work through full multi-part SLR/MLR exam problems: setup → compute → conclude.',
    estimatedMinutes: 25,
    href: '/walkthroughs',
    prerequisiteStepId: 'step-5-1',
  },
  {
    id: 'step-5-3',
    stepNum: 3,
    module: 5,
    kind: 'checkpoint-gate',
    title: 'Module 5 Regression Problem Check',
    shortDesc: 'Verify you can compute Partial F, spot CI vs PI, and use F = t² under exam pressure.',
    estimatedMinutes: 10,
    href: '/module-explorer/5#checkpoint',
    prerequisiteStepId: 'step-5-2',
  },
  {
    id: 'step-5-4',
    stepNum: 4,
    module: 5,
    kind: 'exam-milestone',
    title: 'Practice Final 2 (Linear Regression Focus)',
    shortDesc: 'Timed exam simulation focused heavily on SLR, MLR, ANOVA, and Partial F.',
    estimatedMinutes: 60,
    href: '/exam-simulator?exam=2',
    prerequisiteStepId: 'step-5-3',
  },

  // ── PRIORITY 2: MODULE 6 — CRD, MULTIPLE COMPARISONS & RCBD (MOST RECENT) ──
  {
    id: 'step-6-1',
    stepNum: 5,
    module: 6,
    kind: 'module-topics',
    title: 'Priority #2 — CRD, Bonferroni, Tukey HSD & RCBD Playbook',
    shortDesc: 'Most recent content! ANOVA tables, α/g Bonferroni, Tukey q√(MSE/n), unequal n, and RCBD (b−1)(t−1) df.',
    estimatedMinutes: 25,
    href: '/module-explorer/6',
    prerequisiteStepId: 'step-5-4',
  },
  {
    id: 'step-6-2',
    stepNum: 6,
    module: 6,
    kind: 'checkpoint-gate',
    title: 'Module 6 ANOVA & Multiple Comparisons Check',
    shortDesc: 'Practice RCBD df, Tukey HSD threshold W, and reading R TukeyHSD() output.',
    estimatedMinutes: 10,
    href: '/module-explorer/6#checkpoint',
    prerequisiteStepId: 'step-6-1',
  },
  {
    id: 'step-6-3',
    stepNum: 7,
    module: 6,
    kind: 'exam-milestone',
    title: 'Practice Final 3 (Full Comprehensive Simulator)',
    shortDesc: 'Full 120-minute exam covering Regression + RCBD + CRD/Tukey + Mixed Inference.',
    estimatedMinutes: 90,
    href: '/exam-simulator?exam=3',
    prerequisiteStepId: 'step-6-2',
  },

  // ── PRIORITY 3: MODULE 4 — TWO-SAMPLE INFERENCE & CHI-SQUARE ──
  {
    id: 'step-4-1',
    stepNum: 8,
    module: 4,
    kind: 'module-topics',
    title: 'Priority #3 — Two-Sample Inference & Chi-Square Playbook',
    shortDesc: 'Welch t (Satterthwaite df, round down!), Pooled t, Paired t, and Chi-Square (r−1)(c−1).',
    estimatedMinutes: 25,
    href: '/module-explorer/4',
    prerequisiteStepId: 'step-6-3',
  },
  {
    id: 'step-4-2',
    stepNum: 9,
    module: 4,
    kind: 'scenario-drill',
    title: 'Practice: Test Selection Drill (Welch vs Pooled vs Paired)',
    shortDesc: 'Read a problem paragraph and immediately pick the right test.',
    estimatedMinutes: 15,
    href: '/scenarios',
    prerequisiteStepId: 'step-4-1',
  },
  {
    id: 'step-4-3',
    stepNum: 10,
    module: 4,
    kind: 'checkpoint-gate',
    title: 'Module 4 Two-Sample & Chi-Square Check',
    shortDesc: 'Verify Welch df rounding, pooled vs unpooled proportion SE, and contingency table df.',
    estimatedMinutes: 10,
    href: '/module-explorer/4#checkpoint',
    prerequisiteStepId: 'step-4-2',
  },

  // ── PRIORITY 4: MODULE 3 — ONE-SAMPLE INFERENCE ──
  {
    id: 'step-3-1',
    stepNum: 11,
    module: 3,
    kind: 'module-topics',
    title: 'Priority #4 — One-Sample Inference (t vs z, Prop, χ² σ²)',
    shortDesc: 'When to use t vs z, proportion SE (p₀ vs p̂), and asymmetric Chi-Square variance CI.',
    estimatedMinutes: 20,
    href: '/module-explorer/3',
    prerequisiteStepId: 'step-4-3',
  },
  {
    id: 'step-3-4',
    stepNum: 12,
    module: 3,
    kind: 'exam-milestone',
    title: 'Practice Final 1 (Mixed Foundation Simulator)',
    shortDesc: 'Test yourself on Probability + One-Sample + Two-Sample + SLR.',
    estimatedMinutes: 60,
    href: '/exam-simulator?exam=1',
    prerequisiteStepId: 'step-3-1',
  },

  // ── PRIORITY 5: MODULES 2 & 1 — PROBABILITY & DESCRIPTIVE STATS (QUICK REVIEW) ──
  {
    id: 'step-2-1',
    stepNum: 13,
    module: 2,
    kind: 'module-topics',
    title: 'Priority #5 — Probability, Bayes & CLT Playbook',
    shortDesc: 'Quick-hit Bayes tree setup, Var(aX + bY) with Cov, and CLT Z = (x̄−μ)/(σ/√n).',
    estimatedMinutes: 20,
    href: '/module-explorer/2',
    prerequisiteStepId: 'step-3-4',
  },
  {
    id: 'step-1-1',
    stepNum: 14,
    module: 1,
    kind: 'module-topics',
    title: 'Priority #6 — Outliers (1.5×IQR) & Variance s²',
    shortDesc: 'Fastest points on the exam: 1.5×IQR fences and s² shortcut formula.',
    estimatedMinutes: 15,
    href: '/module-explorer/1',
    prerequisiteStepId: 'step-2-1',
  },
];
