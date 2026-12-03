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

// Custom Priority: Exam 3 (Mod 5 + Q4-Q7 Proofs) & Exam 1 (Mods 2 & 1) FIRST -> Exam 2 Brush-Up -> Practice Finals -> Optional Mod 6
export const ROADMAP_STEPS: RoadmapStep[] = [
  // ── DAY 1: EXAM 3 (MODULE 5 CORE + WALKTHROUGHS) ──
  {
    id: 'd1-mod5-playbook',
    stepNum: 1,
    day: 1,
    dayTitle: 'Day 1 — Exam 3 Core: Linear Regression (Module 5)',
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
    dayTitle: 'Day 1 — Exam 3 Core: Linear Regression (Module 5)',
    module: 5,
    kind: 'walkthrough',
    title: '5-Stage Regression Walkthroughs (Exam 3 Q1–Q3)',
    shortDesc: 'Step-by-step worked exam problems: setup → compute → conclude.',
    estimatedMinutes: 45,
    href: '/walkthroughs?module=5',
  },
  {
    id: 'd1-mod5-check',
    stepNum: 3,
    day: 1,
    dayTitle: 'Day 1 — Exam 3 Core: Linear Regression (Module 5)',
    module: 5,
    kind: 'checkpoint-gate',
    title: 'Module 5 Regression Checkpoint',
    shortDesc: 'Verify Partial F, CI vs PI, and F = t² under exam pressure.',
    estimatedMinutes: 20,
    href: '/module-explorer/5#checkpoint',
  },

  // ── DAY 2: PROOF PREP -> Q4-Q7 PROOFS -> EXAM 1 (MODS 2 & 1) ──
  {
    id: 'd2-proof-prep',
    stepNum: 4,
    day: 2,
    dayTitle: 'Day 2 — Proof Prep, Q4–Q7 Proofs & Exam 1 (Prob & Stats)',
    module: 5,
    kind: 'module-topics',
    title: 'Proof Prep: The 4 Algebra Tricks for Q4–Q7',
    shortDesc: 'Learn ∑(xᵢ−x̄)=0, dropping ȳ in S_xy, add/subtract ŷᵢ, and Var(∑cᵢYᵢ) BEFORE doing the proofs.',
    estimatedMinutes: 20,
    href: '/derivation-dojo',
  },
  {
    id: 'd2-q4-q7-proofs',
    stepNum: 5,
    day: 2,
    dayTitle: 'Day 2 — Proof Prep, Q4–Q7 Proofs & Exam 1 (Prob & Stats)',
    module: 5,
    kind: 'walkthrough',
    title: 'Exam 3 Q4–Q7 Long Proof Walkthroughs (Derivation Dojo)',
    shortDesc: 'Master the 6 recurring regression proof/derivation patterns from Practice Finals 1–3.',
    estimatedMinutes: 45,
    href: '/derivation-dojo',
  },
  {
    id: 'd2-mod2-playbook',
    stepNum: 6,
    day: 2,
    dayTitle: 'Day 2 — Proof Prep, Q4–Q7 Proofs & Exam 1 (Prob & Stats)',
    module: 2,
    kind: 'module-topics',
    title: 'Exam 1 — Module 2 Playbook (All 6 Exam 1 Scenarios)',
    shortDesc: 'Bayes, Counting, Discrete RVs (Binom/Pois/Geom), Continuous (Exp/Norm), Joint PDFs, Cov & CLT.',
    estimatedMinutes: 75,
    href: '/module-explorer/2',
  },
  {
    id: 'd2-mod2-scenarios',
    stepNum: 7,
    day: 2,
    dayTitle: 'Day 2 — Proof Prep, Q4–Q7 Proofs & Exam 1 (Prob & Stats)',
    module: 2,
    kind: 'scenario-drill',
    title: 'Practice: Exam 1 Probability Scenario Drills',
    shortDesc: 'Train picking Binomial vs Poisson vs Geometric vs Exponential vs Bayes from word problems.',
    estimatedMinutes: 25,
    href: '/scenarios?module=2',
  },
  {
    id: 'd2-mod1-playbook',
    stepNum: 6,
    day: 2,
    dayTitle: 'Day 2 — Exam 3 Q4–Q7 Proofs & Exam 1 (Prob & Stats)',
    module: 1,
    kind: 'module-topics',
    title: 'Exam 1 — Module 1 Playbook: Outliers (1.5×IQR) & Variance s²',
    shortDesc: '1.5×IQR outlier fences, percentile interpolation, and s² shortcut formula.',
    estimatedMinutes: 30,
    href: '/module-explorer/1',
  },

  // ── DAY 3: EXAM 1 & EXAM 3 QUESTION BANK + EXAM 2 BRUSH-UP ──
  {
    id: 'd3-question-bank',
    stepNum: 7,
    day: 3,
    dayTitle: 'Day 3 — Predicted Question Bank & Quick Exam 2 Brush-Up',
    module: 5,
    kind: 'checkpoint-gate',
    title: 'Predicted Final Exam Question Bank (20 Problems)',
    shortDesc: 'Drill Exam 3 & Exam 1 predicted questions with hints and step-by-step solutions.',
    estimatedMinutes: 90,
    href: '/question-bank',
  },
  {
    id: 'd3-mod4-mod3-brushup',
    stepNum: 8,
    day: 3,
    dayTitle: 'Day 3 — Predicted Question Bank & Quick Exam 2 Brush-Up',
    module: 4,
    kind: 'module-topics',
    title: 'Quick Exam 2 Brush-Up: Welch vs Pooled vs Paired & χ²',
    shortDesc: 'Fast refresh on 2-sample t-tests, Chi-Square (r−1)(c−1), and σ² CI.',
    estimatedMinutes: 45,
    href: '/module-explorer/4',
  },

  // ── DAY 4: PRACTICE EXAM CRAM DAY 1 ──
  {
    id: 'd4-pf2',
    stepNum: 9,
    day: 4,
    dayTitle: 'Day 4 — Practice Exam Cram Day 1 (Exam 3 Focus)',
    module: 5,
    kind: 'exam-milestone',
    title: 'Practice Final 2 (Linear Regression Focus)',
    shortDesc: 'Timed exam simulation focused heavily on SLR, MLR, ANOVA, Partial F, and Q4–Q7.',
    estimatedMinutes: 120,
    href: '/exam-simulator?exam=2',
  },

  // ── DAY 5: PRACTICE EXAM CRAM DAY 2 ──
  {
    id: 'd5-pf3',
    stepNum: 10,
    day: 5,
    dayTitle: 'Day 5 — Practice Exam Cram Day 2 (Full Finals)',
    module: 5,
    kind: 'exam-milestone',
    title: 'Practice Final 3 (Full Comprehensive Simulator)',
    shortDesc: 'Full 120-minute exam covering Regression + Mixed Inference + Q4–Q7.',
    estimatedMinutes: 120,
    href: '/exam-simulator?exam=3',
  },
  {
    id: 'd5-pf1',
    stepNum: 11,
    day: 5,
    dayTitle: 'Day 5 — Practice Exam Cram Day 2 (Full Finals)',
    module: 2,
    kind: 'exam-milestone',
    title: 'Practice Final 1 (Mixed Foundation Simulator)',
    shortDesc: 'Mixed Exam 1 + Exam 2 + Exam 3 under timed conditions.',
    estimatedMinutes: 90,
    href: '/exam-simulator?exam=1',
  },

  // ── DAY 6: WEAK SPOTS & OPTIONAL MODULE 6 ──
  {
    id: 'd6-weakspot',
    stepNum: 12,
    day: 6,
    dayTitle: 'Day 6 — Clear Weak Spots & Optional Module 6',
    module: 5,
    kind: 'checkpoint-gate',
    title: 'Clear Weak Spot Journal & Scenario Drills',
    shortDesc: 'Re-drill every missed question from your 3 Practice Finals.',
    estimatedMinutes: 60,
    href: '/weak-spot',
  },
  {
    id: 'd6-mod6-optional',
    stepNum: 13,
    day: 6,
    dayTitle: 'Day 6 — Clear Weak Spots & Optional Module 6',
    module: 6,
    kind: 'module-topics',
    title: 'Optional: Module 6 Quick Skim (CRD, Tukey, RCBD)',
    shortDesc: 'Only if you want backup coverage for ANOVA/RCBD.',
    estimatedMinutes: 30,
    href: '/module-explorer/6',
  },

  // ── DAY 7: LIGHT POLISH BEFORE EXAM DAY ──
  {
    id: 'd7-polish',
    stepNum: 14,
    day: 7,
    dayTitle: 'Day 7 — Light Polish & Rest',
    module: 5,
    kind: 'scenario-drill',
    title: 'Final Polish: Plain-English Guide & Rest',
    shortDesc: 'Skim the Plain-English Guide once and sleep early for Dec 8, 10:00 AM.',
    estimatedMinutes: 30,
    href: '/survival-guide',
  },
];
