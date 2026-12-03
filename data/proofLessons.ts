export interface ProofLessonStep {
  stepNum: number;
  title: string;
  latex: string;
  humanExplanation: string;
  keyAlgebraTrick?: string;
}

export interface ProofLesson {
  id: string; // matches dojo-01 .. dojo-08
  pattern: number;
  title: string;
  sheetLocation: string;
  examPrompt: string;
  humanIntuition: string;
  steps: ProofLessonStep[];
  commonMistake: string;
}

export const proofLessons: Record<string, ProofLesson> = {
  'dojo-01': {
    id: 'dojo-01',
    pattern: 1,
    title: 'Slope Estimator β̂₁: Unbiasedness, Variance & Cov(Ȳ, β̂₁) = 0',
    sheetLocation: 'Page 4 → Exam 3 → Least-squares estimates (b₁) & Page 2 → Linear Combinations (Var(aX+bY))',
    examPrompt: 'Consider Yᵢ = β₀ + β₁xᵢ + εᵢ where εᵢ ~ N(0, σ²) iid. Express β̂₁ as ∑ kᵢYᵢ. Show E[β̂₁] = β₁, derive Var(β̂₁) = σ²/SS_xx, and prove Cov(Ȳ, β̂₁) = 0.',
    humanIntuition: 'Imagine you take 1,000 different samples and compute the slope b₁ each time. You want to prove two things: (1) on average, b₁ hits the true slope β₁ (unbiased), and (2) how much b₁ wobbles from sample to sample is σ²/SS_xx. The secret is turning the scary b₁ fraction into a simple weighted sum of Yᵢ.',
    steps: [
      {
        stepNum: 1,
        title: 'Drop Ȳ from the numerator of b₁',
        latex: 'b_1 = \\frac{\\sum (x_i - \\bar{x})(Y_i - \\bar{Y})}{SS_{xx}} = \\frac{\\sum (x_i - \\bar{x})Y_i - \\bar{Y}\\sum (x_i - \\bar{x})}{SS_{xx}} = \\sum k_i Y_i, \\quad k_i = \\frac{x_i - \\bar{x}}{SS_{xx}}',
        humanExplanation: 'Distribute (xᵢ − x̄) across (Yᵢ − Ȳ). Because Ȳ does not have an "i" subscript, it pulls out in front of ∑(xᵢ − x̄). And deviations from the mean ALWAYS add up to 0, so Ȳ·0 = 0 disappears! What is left is just ∑ kᵢ Yᵢ, where kᵢ is a pure constant (no Y in it).',
        keyAlgebraTrick: '∑(xᵢ − x̄) = 0, so you can always drop Ȳ.',
      },
      {
        stepNum: 2,
        title: 'Prove two quick facts about the weights kᵢ',
        latex: '\\sum k_i = \\frac{\\sum(x_i - \\bar{x})}{SS_{xx}} = 0, \\qquad \\sum k_i x_i = \\frac{\\sum(x_i - \\bar{x})x_i}{SS_{xx}} = \\frac{\\sum(x_i - \\bar{x})^2}{SS_{xx}} = 1',
        humanExplanation: 'Before taking expectations, write these two identities down—they will make Step 3 effortless. First, ∑kᵢ = 0 because the top is ∑(xᵢ − x̄) = 0. Second, ∑(xᵢ − x̄)xᵢ = ∑(xᵢ − x̄)(xᵢ − x̄ + x̄) = ∑(xᵢ − x̄)² + x̄∑(xᵢ − x̄) = SS_xx + 0 = SS_xx, so dividing by SS_xx gives 1.',
      },
      {
        stepNum: 3,
        title: 'Take the Expectation E[b₁] to prove unbiasedness',
        latex: 'E[b_1] = E\\left[\\sum k_i Y_i\\right] = \\sum k_i E[Y_i] = \\sum k_i (\\beta_0 + \\beta_1 x_i) = \\beta_0 \\sum k_i + \\beta_1 \\sum k_i x_i = \\beta_0(0) + \\beta_1(1) = \\beta_1',
        humanExplanation: 'Expectation passes straight through sums and constants (kᵢ). Replace E[Yᵢ] with the true line β₀ + β₁xᵢ. Split the sum into two pieces: β₀∑kᵢ + β₁∑kᵢxᵢ. Plug in our two facts from Step 2 (0 and 1), and you are left with β₁!',
      },
      {
        stepNum: 4,
        title: 'Take the Variance Var(b₁)',
        latex: '\\text{Var}(b_1) = \\text{Var}\\left(\\sum k_i Y_i\\right) = \\sum k_i^2 \\text{Var}(Y_i) = \\sigma^2 \\sum \\frac{(x_i - \\bar{x})^2}{SS_{xx}^2} = \\sigma^2 \\frac{SS_{xx}}{SS_{xx}^2} = \\frac{\\sigma^2}{SS_{xx}}',
        humanExplanation: 'Because the Yᵢ observations are independent, the variance of a sum is just the sum of the variances, and constants come out SQUARED (kᵢ²). Each Var(Yᵢ) = σ². Notice ∑(xᵢ − x̄)² on top is literally SS_xx, which cancels one SS_xx on the bottom!',
      },
      {
        stepNum: 5,
        title: 'Prove Cov(Ȳ, b₁) = 0',
        latex: '\\text{Cov}(\\bar{Y}, b_1) = \\text{Cov}\\left(\\sum \\frac{1}{n}Y_i, \\sum k_j Y_j\\right) = \\sum_{i=1}^n \\frac{k_i}{n}\\text{Var}(Y_i) = \\frac{\\sigma^2}{n}\\sum k_i = \\frac{\\sigma^2}{n}(0) = 0',
        humanExplanation: 'Write Ȳ = ∑(1/n)Yᵢ and b₁ = ∑kⱼYⱼ. Because different observations are independent, Cov(Yᵢ, Yⱼ) = 0 whenever i ≠ j. The only terms that survive are when i = j, where Cov(Yᵢ, Yᵢ) = Var(Yᵢ) = σ². Pull σ²/n out front, and ∑kᵢ = 0 kills the whole thing!',
      },
    ],
    commonMistake: 'Forgetting to square kᵢ when pulling it out of Var(∑ kᵢYᵢ).',
  },
  'dojo-02': {
    id: 'dojo-02',
    pattern: 2,
    title: 'Regression Identities: b₁ = r(s_y/s_x), SSR = b₁² SS_xx, and R² = r²',
    sheetLocation: 'Page 4 → Exam 3 → b₁ & R² = SSR/SST, plus Page 2 → Correlation ρ_XY',
    examPrompt: 'Show that in simple linear regression, b₁ = r(s_y/s_x), SSR = b₁² SS_xx, and R² = r².',
    humanIntuition: 'Correlation r is unitless (between −1 and 1), while slope b₁ has units (y-units per x-unit). This proof simply shows that slope is just correlation rescaled by the ratio of spreads (s_y/s_x), and that R² in SLR is literally just r².',
    steps: [
      {
        stepNum: 1,
        title: 'Write down r and solve for S_xy',
        latex: 'r = \\frac{S_{xy}}{\\sqrt{S_{xx} S_{yy}}} \\implies S_{xy} = r\\sqrt{S_{xx} S_{yy}}',
        humanExplanation: 'Start from the definition of sample correlation r. Multiply both sides by √(S_xx S_yy) so S_xy is alone.',
      },
      {
        stepNum: 2,
        title: 'Plug S_xy into b₁ = S_xy / S_xx',
        latex: 'b_1 = \\frac{r\\sqrt{S_{xx} S_{yy}}}{S_{xx}} = r\\sqrt{\\frac{S_{yy}}{S_{xx}}} = r\\sqrt{\\frac{S_{yy}/(n-1)}{S_{xx}/(n-1)}} = r\\frac{s_y}{s_x}',
        humanExplanation: 'Cancel √S_xx from top and bottom to get √(S_yy / S_xx). Then divide both top and bottom inside the square root by (n − 1)—since S_yy/(n−1) = s_y² and S_xx/(n−1) = s_x², taking the square root gives s_y / s_x!',
      },
      {
        stepNum: 3,
        title: 'Show SSR = b₁² SS_xx and R² = r²',
        latex: '\\text{SSR} = b_1 S_{xy} = b_1 (b_1 S_{xx}) = b_1^2 S_{xx}, \\qquad R^2 = \\frac{\\text{SSR}}{S_{yy}} = \\frac{b_1^2 S_{xx}}{S_{yy}} = \\frac{(r^2 S_{yy}/S_{xx})S_{xx}}{S_{yy}} = r^2',
        humanExplanation: 'Since b₁ = S_xy / S_xx, we can rewrite S_xy = b₁ S_xx. Plugging that into SSR = b₁ S_xy gives b₁² S_xx. Finally, divide by S_yy and replace b₁² with r²(S_yy/S_xx)—everything cancels except r²!',
      },
    ],
    commonMistake: 'Writing s_x / s_y instead of s_y / s_x. Remember slope is rise/run = y/x!',
  },
  'dojo-03': {
    id: 'dojo-03',
    pattern: 3,
    title: 'ANOVA Partitioning Identity: SST = SSR + SSE',
    sheetLocation: 'Page 4 → Exam 3 → Multiple Linear Regression → Sums of squares',
    examPrompt: 'Prove that ∑(yᵢ − ȳ)² = ∑(ŷᵢ − ȳ)² + ∑(yᵢ − ŷᵢ)² in simple linear regression.',
    humanIntuition: 'Total distance from the average (yᵢ − ȳ) can be split into two parts: (1) how far your prediction ŷᵢ moved from the average (explained), and (2) how far the real point still is from your prediction (error). This proof squares that split and shows the middle cross-term is 0.',
    steps: [
      {
        stepNum: 1,
        title: 'Add and subtract ŷᵢ inside (yᵢ − ȳ)',
        latex: 'y_i - \\bar{y} = (y_i - \\hat{y}_i) + (\\hat{y}_i - \\bar{y})',
        humanExplanation: 'This is a classic algebra trick: adding and subtracting the same number (ŷᵢ) changes nothing, but lets us group the Error piece (yᵢ − ŷᵢ) and the Regression piece (ŷᵢ − ȳ).',
      },
      {
        stepNum: 2,
        title: 'Square both sides and sum from 1 to n',
        latex: '\\sum (y_i - \\bar{y})^2 = \\sum (y_i - \\hat{y}_i)^2 + \\sum (\\hat{y}_i - \\bar{y})^2 + 2\\sum (y_i - \\hat{y}_i)(\\hat{y}_i - \\bar{y})',
        humanExplanation: 'Use (a + b)² = a² + b² + 2ab, then put ∑ in front of every term. Notice the first two terms are literally SSE and SSR! We just need to show the 2ab cross-term equals 0.',
      },
      {
        stepNum: 3,
        title: 'Show the cross-term equals 0',
        latex: '\\sum e_i (\\hat{y}_i - \\bar{y}) = \\sum e_i (b_0 + b_1 x_i - \\bar{y}) = (b_0 - \\bar{y})\\sum e_i + b_1\\sum e_i x_i = 0 + 0 = 0',
        humanExplanation: 'Write eᵢ = yᵢ − ŷᵢ and plug in ŷᵢ = b₀ + b₁xᵢ. By the OLS normal equations (setting derivatives of SSE to 0), ∑eᵢ = 0 and ∑eᵢxᵢ = 0. So both pieces vanish to 0, leaving SST = SSE + SSR!',
      },
    ],
    commonMistake: 'Forgetting to state WHY the cross-term is 0 (because ∑eᵢ = 0 and ∑eᵢxᵢ = 0 from OLS).',
  },
  'dojo-04': {
    id: 'dojo-04',
    pattern: 4,
    title: 'Rescaling & Shifting Predictors (e.g., °C to °F)',
    sheetLocation: 'Page 4 → Exam 3 → Simple Linear Regression (ŷ = b₀ + b₁x)',
    examPrompt: 'A fitted line relates energy use Y to temperature in Celsius C: ŷ = 120 − 2.5C. Rewrite the line in terms of Fahrenheit F = 1.8C + 32.',
    humanIntuition: 'This is the easiest Q4–Q7 question on the exam! Changing units of x (like Celsius to Fahrenheit, or inches to cm) does NOT change the predictions or R²—it just rescales the slope and shifts the intercept.',
    steps: [
      {
        stepNum: 1,
        title: 'Solve the unit conversion for the OLD variable',
        latex: 'F = 1.8C + 32 \\implies C = \\frac{F - 32}{1.8}',
        humanExplanation: 'You want your final equation to have F in it instead of C, so isolate C.',
      },
      {
        stepNum: 2,
        title: 'Plug that expression into the fitted line',
        latex: '\\hat{y} = 120 - 2.5\\left(\\frac{F - 32}{1.8}\\right) = 120 - \\frac{2.5}{1.8}F + \\frac{2.5(32)}{1.8}',
        humanExplanation: 'Substitute C = (F − 32)/1.8 directly into ŷ = 120 − 2.5C and distribute −2.5/1.8.',
      },
      {
        stepNum: 3,
        title: 'Combine the constant terms for new b₀ and new b₁',
        latex: '\\hat{y} = (120 + 44.44) - 1.389F = 164.44 - 1.389F',
        humanExplanation: 'The new intercept is 164.44 and the new slope is −1.389. Notice R² and SSE stay 100% unchanged!',
      },
    ],
    commonMistake: 'Plugging F = 1.8C + 32 directly in place of C instead of solving for C first!',
  },
  'dojo-05': {
    id: 'dojo-05',
    pattern: 5,
    title: 'Equivalence of t-Test and ANOVA F-Test in SLR (F = t²)',
    sheetLocation: 'Page 4 → Exam 3 → Slope inference (t) & Overall regression test (F)',
    examPrompt: 'Prove that in Simple Linear Regression, the ANOVA F-statistic equals the square of the slope t-statistic: F = t².',
    humanIntuition: 'In Simple Linear Regression (only 1 predictor x), asking "does the whole model work?" (F-test) is the exact same question as "is the slope β₁ ≠ 0?" (t-test). This 3-line proof shows their test statistics are literally F = t².',
    steps: [
      {
        stepNum: 1,
        title: 'Write F = MSR / MSE for k = 1 predictor',
        latex: 'F = \\frac{\\text{MSR}}{\\text{MSE}} = \\frac{\\text{SSR}/1}{s^2} = \\frac{\\text{SSR}}{s^2}',
        humanExplanation: 'From Page 4, MSR = SSR / k. In SLR, k = 1, so MSR is just SSR. And MSE is s².',
      },
      {
        stepNum: 2,
        title: 'Replace SSR with b₁² SS_xx',
        latex: 'F = \\frac{b_1^2 SS_{xx}}{s^2}',
        humanExplanation: 'Since SSR = b₁ S_xy and S_xy = b₁ S_xx, we have SSR = b₁² S_xx.',
      },
      {
        stepNum: 3,
        title: 'Factor out the square to reveal t²',
        latex: 'F = \\left(\\frac{b_1}{s / \\sqrt{SS_{xx}}}\\right)^2 = \\left(\\frac{b_1}{\\text{SE}(b_1)}\\right)^2 = t^2',
        humanExplanation: 'Rewrite b₁² S_xx / s² as [b₁ / (s / √S_xx)]². Look at Page 4: b₁ / (s / √S_xx) is literally the t-statistic for H₀: β₁ = 0!',
      },
    ],
    commonMistake: 'Thinking F = t² holds in Multiple Regression (MLR). It ONLY holds in SLR (k = 1)!',
  },
  'dojo-06': {
    id: 'dojo-06',
    pattern: 6,
    title: 'Partial F-Test Equals t² When Adding 1 Predictor (q = 1)',
    sheetLocation: 'Page 4 → Exam 3 → Multiple Linear Regression → Full vs. reduced model',
    examPrompt: 'A reduced model has k predictors; a full model adds 1 predictor. Show that the Partial F-test statistic equals t² for that added predictor.',
    humanIntuition: 'Just like F = t² in SLR, if you compare a Full model to a Reduced model that only differs by 1 single variable (q = 1), the Partial F-test and that variable’s individual t-test are testing the exact same thing, so Partial F = t².',
    steps: [
      {
        stepNum: 1,
        title: 'Write Partial F with ν₁ = 1',
        latex: 'F = \\frac{(\\text{SSE}_{\\text{red}} - \\text{SSE}_{\\text{full}})/1}{\\text{MSE}_{\\text{full}}}',
        humanExplanation: 'From Page 4, ν₁ = df_red − df_full = 1 because only 1 predictor was added.',
      },
      {
        stepNum: 2,
        title: 'Relate extra sum of squares to t_j²',
        latex: '\\text{SSE}_{\\text{red}} - \\text{SSE}_{\\text{full}} = t_j^2 \\cdot \\text{MSE}_{\\text{full}}',
        humanExplanation: 'By linear model theory, the drop in SSE from adding 1 predictor x_j equals t_j² · MSE_full.',
      },
      {
        stepNum: 3,
        title: 'Cancel MSE_full',
        latex: 'F = \\frac{t_j^2 \\cdot \\text{MSE}_{\\text{full}}}{\\text{MSE}_{\\text{full}}} = t_j^2',
        humanExplanation: 'MSE_full cancels from top and bottom, leaving F = t_j².',
      },
    ],
    commonMistake: 'Forgetting to state that ν₁ = df_red − df_full = 1.',
  },
  'dojo-07': {
    id: 'dojo-07',
    pattern: 7,
    title: 'Distribution Derivations (Poisson / Exponential / Linear Combinations)',
    sheetLocation: 'Page 1 → Expected value & Page 2 → Common Distributions & Linear Combinations',
    examPrompt: 'Let Y₁ ~ Pois(μ₁) and Y₂ ~ Pois(μ₂) be independent. Derive E[Y₁ + Y₂] and Var(Y₁ + Y₂), or prove the Exponential memoryless property.',
    humanIntuition: 'These Exam 1 / Q4 problems look scary, but you just look up the distribution’s PMF/PDF or Mean/Var on Page 2 and apply the Linear Combination rules on Page 2.',
    steps: [
      {
        stepNum: 1,
        title: 'Look up E[Yᵢ] and Var(Yᵢ) on Page 2',
        latex: 'E[Y_i] = \\mu_i, \\qquad \\text{Var}(Y_i) = \\mu_i',
        humanExplanation: 'For Poisson(μ), Page 2 tells you E[X] = Var(X) = λ (here μᵢ).',
      },
      {
        stepNum: 2,
        title: 'Apply Linear Combination rules from Page 2',
        latex: 'E[Y_1 + Y_2] = E[Y_1] + E[Y_2] = \\mu_1 + \\mu_2, \\qquad \\text{Var}(Y_1 + Y_2) = \\text{Var}(Y_1) + \\text{Var}(Y_2) + 0 = \\mu_1 + \\mu_2',
        humanExplanation: 'Because Y₁ and Y₂ are independent, Cov(Y₁, Y₂) = 0, so variances simply add!',
      },
    ],
    commonMistake: 'Forgetting to state Cov(Y₁, Y₂) = 0 due to independence.',
  },
  'dojo-08': {
    id: 'dojo-08',
    pattern: 8,
    title: 'Why Paired t-Test Beats 2-Sample t-Test: Var(X − Y)',
    sheetLocation: 'Page 2 → Linear Combinations Var(aX+bY) & Page 3 → Dependent Samples',
    examPrompt: 'Suppose X is a before-treatment measurement and Y is after-treatment on the same subject. Show why Var(X − Y) = Var(X) + Var(Y) − 2Cov(X, Y) makes the paired test more powerful.',
    humanIntuition: 'Measuring the same person twice means X and Y move together (Cov(X,Y) > 0). Subtracting X − Y cancels out person-to-person differences, shrinking the variance by 2Cov(X,Y)!',
    steps: [
      {
        stepNum: 1,
        title: 'Apply Var(aX + bY) from Page 2 with a = 1, b = −1',
        latex: '\\text{Var}(X - Y) = 1^2\\text{Var}(X) + (-1)^2\\text{Var}(Y) + 2(1)(-1)\\text{Cov}(X, Y) = \\text{Var}(X) + \\text{Var}(Y) - 2\\text{Cov}(X, Y)',
        humanExplanation: 'Plug a = 1 and b = −1 into the Linear Combinations variance formula on Page 2.',
      },
      {
        stepNum: 2,
        title: 'Compare Cov > 0 (Paired) vs Cov = 0 (Independent)',
        latex: '\\text{Cov}(X, Y) > 0 \\implies \\text{Var}(X - Y) < \\text{Var}(X) + \\text{Var}(Y)',
        humanExplanation: 'Because Cov(X,Y) > 0, subtracting 2Cov(X,Y) makes the variance (and standard error) smaller, which makes |t| larger and boosts power!',
      },
    ],
    commonMistake: 'Writing Var(X − Y) = Var(X) − Var(Y). Variance of a difference ALWAYS adds Var(X) + Var(Y)!',
  },
};
