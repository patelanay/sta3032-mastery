export interface BankQuestion {
  id: string;
  module: 1 | 2 | 3 | 4 | 5 | 6;
  predictedFrom: string;
  title: string;
  prompt: string;
  hint: string;
  solutionSteps: string[];
  finalAnswer: string;
}

export const questionBank: BankQuestion[] = [
  // ── MODULE 5: LINEAR REGRESSION (HIGHEST WEIGHT) ──
  {
    id: 'qb-5-1',
    module: 5,
    predictedFrom: 'Exam 3 / PF2 Pattern',
    title: 'SLR from Summary Statistics (b₁, b₀, s²)',
    prompt: 'A civil engineer models concrete compressive strength y (MPa) vs. curing time x (days) for n = 10 samples: ∑xᵢ = 140, ∑yᵢ = 320, ∑xᵢ² = 2160, ∑yᵢ² = 10840, ∑xᵢyᵢ = 4780. Find the fitted line ŷ = b₀ + b₁x and estimate the error variance s².',
    hint: 'Compute S_xx, S_xy, and S_yy first. Then b₁ = S_xy / S_xx, SSR = b₁·S_xy, SSE = S_yy − SSR, and s² = SSE / (n − 2).',
    solutionSteps: [
      'x̄ = 140/10 = 14, ȳ = 320/10 = 32',
      'S_xx = 2160 − 140²/10 = 2160 − 1960 = 200',
      'S_xy = 4780 − (140)(320)/10 = 4780 − 4480 = 300',
      'S_yy = 10840 − 320²/10 = 10840 − 10240 = 600',
      'b₁ = 300 / 200 = 1.50; b₀ = 32 − 1.50(14) = 11.0',
      'SSR = 1.50(300) = 450; SSE = 600 − 450 = 150',
      's² = 150 / (10 − 2) = 18.75',
    ],
    finalAnswer: 'ŷ = 11.0 + 1.50x, s² = 18.75',
  },
  {
    id: 'qb-5-2',
    module: 5,
    predictedFrom: 'Exam 3 / PF2 Pattern',
    title: 'Slope Hypothesis Test & 95% CI for β₁',
    prompt: 'Using the concrete model above (n = 10, b₁ = 1.50, S_xx = 200, s² = 18.75), test H₀: β₁ = 0 vs Hₐ: β₁ > 0 at α = 0.05 (t_{0.05, 8} = 1.860) and compute a 95% CI for β₁ (t_{0.025, 8} = 2.306).',
    hint: 'SE(b₁) = s / √S_xx, where s = √s².',
    solutionSteps: [
      's = √18.75 = 4.3301',
      'SE(b₁) = 4.3301 / √200 = 4.3301 / 14.1421 = 0.3062',
      't = 1.50 / 0.3062 = 4.899 > 1.860 → Reject H₀',
      '95% CI: 1.50 ± 2.306(0.3062) = 1.50 ± 0.706 = [0.794, 2.206]',
    ],
    finalAnswer: 't = 4.90 (Reject H₀); 95% CI = [0.794, 2.206]',
  },
  {
    id: 'qb-5-3',
    module: 5,
    predictedFrom: 'Exam 3 / PF1 Pattern',
    title: 'Mean Response CI vs. Individual Prediction Interval',
    prompt: 'For ŷ = 11.0 + 1.50x (n = 10, x̄ = 14, S_xx = 200, s = 4.3301, t_{0.025, 8} = 2.306), find (a) a 95% CI for the MEAN strength at x₀ = 18 days, and (b) a 95% PI for ONE NEW beam at x₀ = 18 days.',
    hint: 'CI uses √(1/n + (x₀−x̄)²/S_xx). PI adds +1 inside the square root.',
    solutionSteps: [
      'ŷ₀ = 11.0 + 1.50(18) = 38.0',
      '(x₀ − x̄)² / S_xx = (18 − 14)² / 200 = 16 / 200 = 0.08',
      '1/n + 0.08 = 0.10 + 0.08 = 0.18',
      '(a) CI: 38.0 ± 2.306(4.3301)√0.18 = 38.0 ± 4.236 = [33.76, 42.24]',
      '(b) PI: 38.0 ± 2.306(4.3301)√1.18 = 38.0 ± 10.846 = [27.15, 48.85]',
    ],
    finalAnswer: 'CI = [33.76, 42.24] MPa; PI = [27.15, 48.85] MPa',
  },
  {
    id: 'qb-5-4',
    module: 5,
    predictedFrom: 'Exam 3 / PF2 Pattern',
    title: 'Partial F-Test for Dropping Predictors in MLR',
    prompt: 'An MLR model with n = 28 observations and k = 4 predictors has SSE_full = 230. Dropping q = 2 predictors gives SSE_red = 310. Test at α = 0.05 (F_{0.05; 2, 23} = 3.42) whether the 2 dropped predictors are useful.',
    hint: 'Partial F = [(SSE_red − SSE_full) / q] / [SSE_full / (n − k − 1)].',
    solutionSteps: [
      'df_error(full) = 28 − 4 − 1 = 23',
      'MSE_full = 230 / 23 = 10.0',
      'Numerator = (310 − 230) / 2 = 40.0',
      'F = 40.0 / 10.0 = 4.00 > 3.42 → Reject H₀',
    ],
    finalAnswer: 'F = 4.00 > 3.42 → Reject H₀; keep the 2 predictors.',
  },
  {
    id: 'qb-5-5',
    module: 5,
    predictedFrom: 'Exam 3 / PF2 Pattern',
    title: 'Comparing Non-Nested Models with AIC & R²_adj',
    prompt: 'With n = 40, Model A (k = 2 predictors) has SSE = 160 and SST = 500. Model B (k = 5 predictors) has SSE = 140. Which model is preferred by AIC?',
    hint: 'AIC = n·ln(SSE/n) + 2(k + 1). Smaller AIC wins.',
    solutionSteps: [
      'AIC_A = 40·ln(160/40) + 2(2+1) = 40·ln(4) + 6 = 55.45 + 6 = 61.45',
      'AIC_B = 40·ln(140/40) + 2(5+1) = 40·ln(3.5) + 12 = 50.11 + 12 = 62.11',
      'Since 61.45 < 62.11, Model A has the lower AIC.',
    ],
    finalAnswer: 'Model A is preferred (AIC = 61.45 < 62.11).',
  },
  {
    id: 'qb-5-6',
    module: 5,
    predictedFrom: 'Exam 3 / PF3 Pattern',
    title: 'SLR F = t² Relationship & ANOVA Table',
    prompt: 'A simple linear regression with n = 18 observations has t = −3.20 for testing H₀: β₁ = 0 and SST = 200. Find the ANOVA F-statistic and R².',
    hint: 'In SLR, F = t² and F = MSR / MSE = [SSR/1] / [(SST−SSR)/(n−2)].',
    solutionSteps: [
      'F = t² = (−3.20)² = 10.24 on (1, 16) df',
      'R² = F / (F + n − 2) = 10.24 / (10.24 + 16) = 10.24 / 26.24 = 0.3902',
    ],
    finalAnswer: 'F = 10.24, R² = 0.390 (39.0%)',
  },
  {
    id: 'qb-5-7',
    module: 5,
    predictedFrom: 'Exam 3 / PF3 Pattern',
    title: 'Dummy Variables & Interaction Slope',
    prompt: 'A regression predicting salary y ($k) from years experience x and degree (D = 1 if Master\'s, 0 if Bachelor\'s) gives ŷ = 60 + 2.5x + 12D + 0.8(x·D). What is the predicted slope for a Master\'s holder?',
    hint: 'Plug in D = 1 and collect the x terms.',
    solutionSteps: [
      'For D = 1: ŷ = 60 + 2.5x + 12(1) + 0.8x(1) = 72 + 3.3x',
      'The slope with respect to x is 2.5 + 0.8 = 3.3 ($k per year).',
    ],
    finalAnswer: 'Slope = 3.3 ($3,300 per year of experience).',
  },

  // ── MODULE 6: ANOVA, CRD, TUKEY, BONFERRONI, RCBD ──
  {
    id: 'qb-6-1',
    module: 6,
    predictedFrom: 'Exam 3 / PF2 Pattern',
    title: 'CRD ANOVA Table Completion',
    prompt: 'A CRD compares t = 4 catalysts with n = 6 runs each (N = 24). Given SSTrt = 180 and SST = 300, complete df, SS, MS, and F.',
    hint: 'df_Trt = t − 1, df_Err = N − t, SSE = SST − SSTrt.',
    solutionSteps: [
      'df_Trt = 4 − 1 = 3; df_Err = 24 − 4 = 20; df_Total = 23',
      'SSE = 300 − 180 = 120',
      'MSTrt = 180 / 3 = 60.0; MSE = 120 / 20 = 6.0',
      'F = 60.0 / 6.0 = 10.00 on (3, 20) df',
    ],
    finalAnswer: 'F = 10.00 (df = 3, 20; MSE = 6.0)',
  },
  {
    id: 'qb-6-2',
    module: 6,
    predictedFrom: 'Exam 3 / L31 Pattern',
    title: 'Tukey HSD Confidence Interval (Equal & Unequal n)',
    prompt: 'From the CRD above (t = 4, df_Err = 20, MSE = 6.0, n = 6), ȳ₁ = 42.0 and ȳ₂ = 36.5. Using q_{0.95; 4, 20} = 3.958, build the 95% Tukey CI for μ₁ − μ₂.',
    hint: 'Tukey CI = (ȳ₁ − ȳ₂) ± q · √(MSE / n).',
    solutionSteps: [
      'Difference = 42.0 − 36.5 = 5.5',
      'ME = 3.958 × √(6.0 / 6) = 3.958 × 1 = 3.958',
      '95% CI = 5.5 ± 3.958 = [1.542, 9.458]',
    ],
    finalAnswer: '[1.54, 9.46] → Significant difference (0 not in CI).',
  },
  {
    id: 'qb-6-3',
    module: 6,
    predictedFrom: 'Exam 3 / L31 Pattern',
    title: 'Bonferroni Individual α_I & CI',
    prompt: 'You want 95% joint confidence across all pairwise comparisons of t = 4 treatments (n = 6 each, MSE = 6.0, df_Err = 20). Find g, α_I, and the CI for ȳ₁ − ȳ₂ = 5.5 if t_{1−α/(2g), 20} = 2.927.',
    hint: 'g = t(t−1)/2, α_I = α / g.',
    solutionSteps: [
      'g = 4(3)/2 = 6 comparisons',
      'α_I = 0.05 / 6 = 0.00833',
      'ME = 2.927 × √(6.0 × (1/6 + 1/6)) = 2.927 × √2 = 4.139',
      'CI = 5.5 ± 4.139 = [1.36, 9.64]',
    ],
    finalAnswer: 'g = 6, α_I = 0.00833, CI = [1.36, 9.64]',
  },
  {
    id: 'qb-6-4',
    module: 6,
    predictedFrom: 'Exam 3 / PF3 Pattern',
    title: 'RCBD ANOVA & Block Efficiency',
    prompt: 'An RCBD tests t = 4 alloys across b = 5 labs. Given SSTrt = 90, SSBlock = 60, and SSE = 24, find all df, MSE, F_Trt, and F_Block.',
    hint: 'df_Trt = t−1, df_Bl = b−1, df_Err = (b−1)(t−1).',
    solutionSteps: [
      'df_Trt = 3, df_Bl = 4, df_Err = (4)(3) = 12, df_Total = 19',
      'MSTrt = 90/3 = 30.0; MSBlock = 60/4 = 15.0; MSE = 24/12 = 2.0',
      'F_Trt = 30.0 / 2.0 = 15.00 on (3, 12) df',
      'F_Block = 15.0 / 2.0 = 7.50 on (4, 12) df',
    ],
    finalAnswer: 'F_Trt = 15.00, F_Block = 7.50, MSE = 2.0 (df_Err = 12)',
  },

  // ── MODULE 4: TWO-SAMPLE & CHI-SQUARE ──
  {
    id: 'qb-4-1',
    module: 4,
    predictedFrom: 'Exam 2 / PF1 Pattern',
    title: 'Welch Two-Sample t-Test & Satterthwaite df',
    prompt: 'Method A: n₁ = 10, x̄₁ = 82, s₁ = 3. Method B: n₂ = 8, x̄₂ = 76, s₂ = 9. Test H₀: μ₁ = μ₂ vs Hₐ: μ₁ ≠ μ₂.',
    hint: 'Check s₂/s₁ = 9/3 = 3 > 2 → Welch t! Round ν DOWN.',
    solutionSteps: [
      's₁²/n₁ = 9/10 = 0.90; s₂²/n₂ = 81/8 = 10.125',
      'SE = √(0.90 + 10.125) = √11.025 = 3.320',
      't = (82 − 76) / 3.320 = 1.807',
      'ν = (11.025)² / (0.90²/9 + 10.125²/7) = 121.55 / (0.09 + 14.645) = 8.25 → round down to 8',
    ],
    finalAnswer: 't = 1.807, df = 8',
  },
  {
    id: 'qb-4-2',
    module: 4,
    predictedFrom: 'Exam 2 / PF1 Pattern',
    title: 'Paired t-Test on Before/After Differences',
    prompt: 'The same n = 12 drivers test a fuel additive. Differences D = After − Before have D̄ = 1.8 mpg and s_D = 2.4 mpg. Test H₀: μ_D = 0 vs Hₐ: μ_D > 0 at α = 0.05 (t_{0.05, 11} = 1.796).',
    hint: '1-sample t-test on differences: t = D̄ / (s_D / √n).',
    solutionSteps: [
      'SE = 2.4 / √12 = 0.6928',
      't = 1.8 / 0.6928 = 2.598 > 1.796 → Reject H₀',
    ],
    finalAnswer: 't = 2.60 > 1.796 → Reject H₀ (additive increases mpg).',
  },
  {
    id: 'qb-4-3',
    module: 4,
    predictedFrom: 'Exam 2 / PF2 Pattern',
    title: 'Chi-Square Test of Independence (r × c Table)',
    prompt: 'A 2 × 3 contingency table (N = 150) has Row 1 total = 60 and Col 2 total = 50. Observed count O₁₂ = 28. Find df and the contribution of cell (1,2) to χ².',
    hint: 'df = (r−1)(c−1), E₁₂ = (Row₁·Col₂)/N.',
    solutionSteps: [
      'df = (2 − 1)(3 − 1) = 2',
      'E₁₂ = (60 × 50) / 150 = 20',
      'Cell contribution = (28 − 20)² / 20 = 64 / 20 = 3.20',
    ],
    finalAnswer: 'df = 2, E₁₂ = 20, cell χ² = 3.20',
  },
  {
    id: 'qb-4-4',
    module: 4,
    predictedFrom: 'Exam 2 Pattern',
    title: 'Two-Proportion Pooled z-Test',
    prompt: 'Line 1: 18 defects in 200 parts. Line 2: 30 defects in 200 parts. Find pooled p̄ and test statistic z for H₀: p₁ = p₂.',
    hint: 'p̄ = (x₁ + x₂) / (n₁ + n₂), SE = √[p̄(1−p̄)(1/n₁ + 1/n₂)].',
    solutionSteps: [
      'p̂₁ = 0.09, p̂₂ = 0.15',
      'p̄ = (18 + 30) / (200 + 200) = 48 / 400 = 0.12',
      'SE = √[0.12(0.88)(1/200 + 1/200)] = √(0.1056 × 0.01) = 0.0325',
      'z = (0.09 − 0.15) / 0.0325 = −1.846',
    ],
    finalAnswer: 'p̄ = 0.12, z = −1.85',
  },

  // ── MODULE 3: ONE-SAMPLE & VARIANCE ──
  {
    id: 'qb-3-1',
    module: 3,
    predictedFrom: 'Exam 2 Pattern',
    title: 'Chi-Square 95% CI for Population Variance σ²',
    prompt: 'A sample of n = 15 bolts has s = 2.0 mm. Construct a 95% CI for σ² using χ²_{0.025, 14} = 26.12 and χ²_{0.975, 14} = 5.63.',
    hint: 'Lower bound divides by LARGER χ²; Upper bound divides by SMALLER χ².',
    solutionSteps: [
      '(n − 1)s² = 14 × 2.0² = 56',
      'Lower = 56 / 26.12 = 2.144',
      'Upper = 56 / 5.63 = 9.947',
    ],
    finalAnswer: '95% CI for σ²: [2.14, 9.95]',
  },
  {
    id: 'qb-3-2',
    module: 3,
    predictedFrom: 'Exam 2 Pattern',
    title: 'One-Sample t CI & Hypothesis Equivalence',
    prompt: 'For n = 25, x̄ = 52.0, s = 10.0, construct a 95% CI for μ (t_{0.025, 24} = 2.064). Would you reject H₀: μ = 47 at α = 0.05?',
    hint: 'CI = x̄ ± t·(s/√n). If 47 is outside the CI, reject H₀.',
    solutionSteps: [
      'ME = 2.064 × (10.0 / √25) = 2.064 × 2.0 = 4.128',
      'CI = [52.0 − 4.128, 52.0 + 4.128] = [47.87, 56.13]',
      'Since 47 is NOT in [47.87, 56.13], reject H₀: μ = 47.',
    ],
    finalAnswer: 'CI = [47.87, 56.13]; Yes, reject H₀: μ = 47.',
  },

  // ── MODULE 2 & 1: PROBABILITY & DESCRIPTIVE STATS ──
  {
    id: 'qb-2-1',
    module: 2,
    predictedFrom: 'Exam 1 / PF1 Pattern',
    title: "Bayes' Rule Diagnostic / Factory Defect",
    prompt: 'Supplier A supplies 70% of chips (1% defective). Supplier B supplies 30% (4% defective). A chip is defective. What is P(Supplier B | Defective)?',
    hint: 'Multiply each branch, sum for denominator P(D), divide B branch by P(D).',
    solutionSteps: [
      'A branch = 0.70 × 0.01 = 0.007',
      'B branch = 0.30 × 0.04 = 0.012',
      'P(D) = 0.007 + 0.012 = 0.019',
      'P(B | D) = 0.012 / 0.019 = 0.6316',
    ],
    finalAnswer: '0.632 (63.2%)',
  },
  {
    id: 'qb-2-2',
    module: 2,
    predictedFrom: 'Exam 1 Pattern',
    title: 'Linear Combination Variance with Covariance',
    prompt: 'Given Var(X) = 5, Var(Y) = 8, Cov(X, Y) = −1.5, find Var(2X − 3Y).',
    hint: 'Var(aX + bY) = a²Var(X) + b²Var(Y) + 2ab·Cov(X,Y). Watch the signs!',
    solutionSteps: [
      'a = 2, b = −3',
      'Var(2X − 3Y) = 2²(5) + (−3)²(8) + 2(2)(−3)(−1.5)',
      '= 20 + 72 + 18 = 110',
    ],
    finalAnswer: '110',
  },
  {
    id: 'qb-1-1',
    module: 1,
    predictedFrom: 'Exam 1 Pattern',
    title: 'Outlier Fences (1.5 × IQR)',
    prompt: 'A dataset has Q₁ = 24 and Q₃ = 36. Is x = 56 an outlier?',
    hint: 'IQR = Q₃ − Q₁; Upper Fence = Q₃ + 1.5(IQR).',
    solutionSteps: [
      'IQR = 36 − 24 = 12',
      'Upper Fence = 36 + 1.5(12) = 36 + 18 = 54',
      'Since 56 > 54, x = 56 is an outlier.',
    ],
    finalAnswer: 'Yes, 56 > 54 (outlier).',
  },
];
