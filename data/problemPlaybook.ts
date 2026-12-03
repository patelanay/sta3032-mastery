export interface VariableMapping {
  symbol: string;
  meaning: string;
  howToFind: string;
}

export interface ProblemArchetype {
  id: string;
  module: 1 | 2 | 3 | 4 | 5 | 6;
  title: string;
  plainEnglishConcept?: string;
  examTip?: string;
  sheetLocation?: string;
  triggerWords: string[]; // "If the problem says..."
  formulaLatex: string;
  onExam3Sheet: boolean;
  variables: VariableMapping[];
  executionSteps: string[];
  quickExample: {
    prompt: string;
    solutionSteps: string[];
    finalAnswer: string;
  };
  weDo?: {
    prompt: string;
    givenSteps: string[];
    blankLabel: string;
    answer: string;
  };
  youDo?: {
    prompt: string;
    solutionSteps: string[];
    finalAnswer: string;
  };
}

export const problemPlaybook: Record<number, ProblemArchetype[]> = {
  1: [
    {
      id: 'pb-1-1',
      module: 1,
      title: 'Outliers, IQR & Fences (1.5 × IQR Rule)',
      triggerWords: [
        '"Determine if any observations are outliers"',
        '"Construct a boxplot / find fences"',
        '"Q1, Q3, or 25th/75th percentile"',
      ],
      formulaLatex: '\\text{IQR} = Q_3 - Q_1, \\quad \\text{Fences} = [Q_1 - 1.5(\\text{IQR}), \\; Q_3 + 1.5(\\text{IQR})]',
      onExam3Sheet: true,
      sheetLocation: 'Page 1 → Exam 1 → Top Left: Sample Statistics (IQR & 1.5 IQR rule)',
      variables: [
        { symbol: 'Q₁', meaning: '25th percentile', howToFind: 'Sort data ascending. L = 0.25n. If non-integer round UP; if integer average L and L+1.' },
        { symbol: 'Q₃', meaning: '75th percentile', howToFind: 'Same rule with L = 0.75n.' },
        { symbol: 'IQR', meaning: 'Interquartile Range (middle 50% spread)', howToFind: 'Subtract Q₃ − Q₁.' },
      ],
      executionSteps: [
        'Step 1: Sort the numbers from smallest to largest.',
        'Step 2: Find Q₁ and Q₃ using L = n·(p/100), then compute IQR = Q₃ − Q₁.',
        'Step 3: Compute Lower Fence = Q₁ − 1.5(IQR) and Upper Fence = Q₃ + 1.5(IQR).',
        'Step 4: Any data point strictly outside [Lower, Upper] is an outlier.',
      ],
      quickExample: {
        prompt: 'Q₁ = 30, Q₃ = 50. Is x = 85 an outlier?',
        solutionSteps: [
          'IQR = 50 − 30 = 20',
          'Upper Fence = 50 + 1.5(20) = 80',
          'Since 85 > 80, x = 85 is an outlier.',
        ],
        finalAnswer: 'Yes, 85 is an outlier (exceeds upper fence 80).',
      },
    },
    {
      id: 'pb-1-2',
      module: 1,
      title: 'Sample Mean, Variance s² & Skewness',
      triggerWords: [
        '"Compute sample variance s² or std dev s"',
        '"Which measure of center/spread for skewed data?"',
      ],
      formulaLatex: 's^2 = \\frac{\\sum x_i^2 - \\frac{(\\sum x_i)^2}{n}}{n - 1}',
      onExam3Sheet: true,
      sheetLocation: 'Page 1 → Exam 1 → Top Left: Sample Statistics (Sample variance s²)',
      variables: [
        { symbol: 'n', meaning: 'Sample size', howToFind: 'Count how many observations are in the sample.' },
        { symbol: '∑xᵢ', meaning: 'Sum of all observations', howToFind: 'Add all x values (or read from summary).' },
        { symbol: '∑xᵢ²', meaning: 'Sum of squared observations', howToFind: 'Square each x first, then add (or read from summary).' },
      ],
      executionSteps: [
        'Step 1: Plug ∑xᵢ, ∑xᵢ², and n into the shortcut formula above.',
        'Step 2: Divide by (n − 1), NEVER by n.',
        'Step 3: Take √s² to get s.',
        'Step 4: If data is skewed (Mean ≠ Median), report Median and IQR.',
      ],
      quickExample: {
        prompt: 'n = 4, ∑xᵢ = 20, ∑xᵢ² = 112. Find s².',
        solutionSteps: [
          'Numerator = 112 − (20² / 4) = 112 − 100 = 12',
          's² = 12 / (4 − 1) = 12 / 3 = 4',
        ],
        finalAnswer: 's² = 4 (and s = 2)',
      },
    },
  ],
  2: [
    {
      id: 'pb-2-1',
      module: 2,
      title: "Bayes' Rule (Reverse Conditional Probability)",
      triggerWords: [
        '"Given that it tested positive / is defective, what is the probability it came from..."',
        '"Machine A/B/C produces X% with defect rate Y%"',
      ],
      formulaLatex: 'P(B_j \\mid A) = \\frac{P(A \\mid B_j)P(B_j)}{\\sum_{i=1}^k P(A \\mid B_i)P(B_i)}',
      onExam3Sheet: true,
      sheetLocation: 'Page 1 → Exam 1 → Top Right: Bayes’ rule & Theorem of total probability',
      variables: [
        { symbol: 'P(Bᵢ)', meaning: 'Prior probability of source/group i', howToFind: 'Percentage of total output from machine/group i.' },
        { symbol: 'P(A | Bᵢ)', meaning: 'Conditional rate inside group i', howToFind: 'Defect rate or test sensitivity for group i.' },
        { symbol: 'P(A)', meaning: 'Total probability of event A (denominator)', howToFind: 'Multiply each P(Bᵢ)·P(A|Bᵢ) and add them all up.' },
      ],
      executionSteps: [
        'Step 1: List every branch: P(Bᵢ) and P(A | Bᵢ).',
        'Step 2: Multiply along each branch: P(A ∩ Bᵢ) = P(Bᵢ) · P(A | Bᵢ).',
        'Step 3: Sum all branches to get total P(A) (the denominator).',
        'Step 4: Divide the target branch by P(A).',
      ],
      quickExample: {
        prompt: 'M1: 60% of parts, 2% defect. M2: 40% of parts, 5% defect. A part is defective. Find P(M2 | Defective).',
        solutionSteps: [
          'M1 branch = 0.60 × 0.02 = 0.012',
          'M2 branch = 0.40 × 0.05 = 0.020',
          'Total P(D) = 0.012 + 0.020 = 0.032',
          'P(M2 | D) = 0.020 / 0.032 = 0.625',
        ],
        finalAnswer: '0.625 (62.5%)',
      },
    },
    {
      id: 'pb-2-2',
      module: 2,
      title: 'Linear Combinations & Central Limit Theorem (CLT)',
      triggerWords: [
        '"Find E[aX + bY] or Var(aX − bY)"',
        '"Sample mean x̄ of n observations..."',
        '"Probability that the average exceeds..."',
      ],
      formulaLatex: '\\text{Var}(aX + bY) = a^2\\text{Var}(X) + b^2\\text{Var}(Y) + 2ab\\,\\text{Cov}(X,Y), \\qquad Z = \\frac{\\bar{x} - \\mu}{\\sigma / \\sqrt{n}}',
      onExam3Sheet: true,
      sheetLocation: 'Page 2 → Exam 1 → Left: Linear Combinations / Right: Central Limit Theorem',
      variables: [
        { symbol: 'a, b', meaning: 'Constants multiplying X and Y', howToFind: 'Read coefficients directly (e.g., for 3X − 2Y, a = 3, b = −2).' },
        { symbol: 'σ / √n', meaning: 'Standard error of the sample mean x̄', howToFind: 'Divide population std dev σ by √n (NOT just σ!).' },
      ],
      executionSteps: [
        'Step 1: For Var(aX + bY), square the constants: a² and b² (always positive!).',
        'Step 2: If independent, Cov(X,Y) = 0. Otherwise add 2ab·Cov(X,Y).',
        'Step 3: For sample mean probability, compute SE = σ / √n, then Z = (x̄ − μ) / SE.',
        'Step 4: Look up Z in the Normal table.',
      ],
      quickExample: {
        prompt: 'X, Y independent with Var(X)=4, Var(Y)=9. Find Var(2X − Y).',
        solutionSteps: [
          'a = 2, b = −1',
          'Var(2X − Y) = 2²(4) + (−1)²(9) = 16 + 9 = 25',
        ],
        finalAnswer: '25 (Std Dev = 5)',
      },
    },
    {
      id: 'pb-2-3',
      module: 2,
      title: 'Counting (Permutations vs Combinations) & Set Probability',
      plainEnglishConcept: 'When counting how many ways something can happen, ask one question: Does ORDER matter? If yes (passwords, 1st/2nd/3rd place), use Permutations nPr. If no (picking a committee or batch of parts), use Combinations nCr.',
      examTip: 'Disjoint (mutually exclusive) events with P > 0 are NEVER independent! If A and B cannot happen together, knowing A happened tells you B did not.',
      triggerWords: [
        '"How many ways can r items be chosen / arranged?"',
        '"Find P(A ∪ B), P(A ∩ B), or P(A | B)"',
        '"Are A and B independent or mutually exclusive?"',
      ],
      formulaLatex: '{}_nP_r = \\frac{n!}{(n-r)!}, \\quad \\binom{n}{r} = \\frac{n!}{r!(n-r)!}, \\quad P(A\\cup B) = P(A)+P(B)-P(A\\cap B), \\quad P(B|A)=\\frac{P(A\\cap B)}{P(A)}',
      onExam3Sheet: true,
      sheetLocation: 'Page 1 → Exam 1 → Left: Set Operations, Counting & Probability',
      variables: [
        { symbol: 'n', meaning: 'Total number of items to choose from', howToFind: 'Total pool size.' },
        { symbol: 'r', meaning: 'Number of items chosen / arranged', howToFind: 'Subset size.' },
        { symbol: 'P(A ∩ B)', meaning: 'Probability BOTH A and B happen', howToFind: 'If independent: P(A)·P(B). If disjoint: 0.' },
      ],
      executionSteps: [
        'Step 1: Order matters → nPr. Order does NOT matter → nCr.',
        'Step 2: For P(A ∪ B), add P(A) + P(B) and subtract the overlap P(A ∩ B).',
        'Step 3: To check independence, test if P(A ∩ B) == P(A)·P(B).',
      ],
      quickExample: {
        prompt: 'A team of 3 engineers is chosen from 8. How many teams? If P(A)=0.4, P(B)=0.5, and A, B are independent, find P(A ∪ B).',
        solutionSteps: [
          'Order does not matter → C(8, 3) = 8! / (3! 5!) = (8×7×6)/(3×2×1) = 56 teams',
          'Independent → P(A ∩ B) = 0.4 × 0.5 = 0.20',
          'P(A ∪ B) = 0.4 + 0.5 − 0.20 = 0.70',
        ],
        finalAnswer: '56 teams; P(A ∪ B) = 0.70',
      },
    },
    {
      id: 'pb-2-4',
      module: 2,
      title: 'Discrete Distributions: Binomial, Poisson, Geometric, Hypergeometric',
      plainEnglishConcept: 'Every discrete distribution is just a different counting story. Fixed n trials with replacement = Binomial. Trials until the FIRST success = Geometric. Counting events per hour/area = Poisson. Sampling WITHOUT replacement from a finite batch = Hypergeometric.',
      examTip: 'Poisson is the ONLY one with E[X] = Var(X) = λ. Always check if the time/area interval changed (e.g., 2 per hour → λ = 6 for 3 hours).',
      triggerWords: [
        '"Out of n independent trials, probability of x successes" → Binomial',
        '"Average rate λ per hour / mile / square inch" → Poisson',
        '"Number of trials until the FIRST success" → Geometric',
        '"Sampled WITHOUT replacement from N items" → Hypergeometric',
      ],
      formulaLatex: '\\text{Bin: } \\binom{n}{x}p^x(1-p)^{n-x}, \\quad \\text{Pois: } \\frac{e^{-\\lambda}\\lambda^x}{x!}, \\quad \\text{Geom: } p(1-p)^{x-1}',
      onExam3Sheet: true,
      sheetLocation: 'Page 2 → Exam 1 → Bottom Left: Common Distributions',
      variables: [
        { symbol: 'n, p', meaning: 'Number of trials & success probability', howToFind: 'Given in Binomial/Geometric.' },
        { symbol: 'λ', meaning: 'Average number of events in the interval', howToFind: 'Scale rate × interval length (e.g., 3/hr × 2 hr = 6).' },
      ],
      executionSteps: [
        'Step 1: Match the story to Binomial, Poisson, Geometric, or Hypergeometric.',
        'Step 2: For "at least 1" (X ≥ 1), always use 1 − P(X = 0)!',
        'Step 3: Plug into the matching PMF on Page 2.',
      ],
      quickExample: {
        prompt: 'Flaws occur on a wire at λ = 2 per meter. Find the probability of at least 1 flaw in a 1.5-meter wire.',
        solutionSteps: [
          'Scale λ = 2 × 1.5 = 3 flaws',
          'P(X ≥ 1) = 1 − P(X = 0) = 1 − (e⁻³ · 3⁰ / 0!) = 1 − e⁻³ = 1 − 0.0498 = 0.9502',
        ],
        finalAnswer: '0.9502 (95.0%)',
      },
    },
    {
      id: 'pb-2-5',
      module: 2,
      title: 'Continuous Distributions: Uniform, Exponential & Normal',
      plainEnglishConcept: 'For continuous variables, probability is the AREA under the curve (so P(X = exact number) = 0). Exponential models wait times and is "memoryless"—having already waited s hours doesn\'t change the chance of waiting another t hours.',
      examTip: 'For Exponential, check whether you are given the rate λ or the mean μ = 1/λ! If mean wait = 5 min, then λ = 1/5 = 0.2.',
      triggerWords: [
        '"Equally likely on [a, b]" → Uniform',
        '"Time until failure / wait time with rate λ / memoryless" → Exponential',
        '"Normally distributed N(μ, σ²)" → Standardize Z = (X − μ)/σ',
      ],
      formulaLatex: 'F_{\\text{Exp}}(x) = 1 - e^{-\\lambda x}, \\quad P(X > s+t \\mid X > s) = P(X > t) = e^{-\\lambda t}, \\quad Z = \\frac{X - \\mu}{\\sigma}',
      onExam3Sheet: true,
      sheetLocation: 'Page 2 → Exam 1 → Top Right: Uniform, Exponential, Normal',
      variables: [
        { symbol: 'λ', meaning: 'Exponential rate parameter', howToFind: 'If mean E[X] is given, λ = 1 / E[X].' },
        { symbol: 'μ, σ', meaning: 'Normal mean and std dev', howToFind: 'If variance σ² is given, take √σ² for σ!' },
      ],
      executionSteps: [
        'Step 1: Uniform: P(c ≤ X ≤ d) = (d − c) / (b − a).',
        'Step 2: Exponential: P(X > x) = e^(−λx). If conditioned on X > s, reset the clock!',
        'Step 3: Normal: Convert to Z = (X − μ)/σ and look up in Normal table.',
      ],
      quickExample: {
        prompt: 'Component lifetime is Exp(λ = 0.05/hr). Given it survived 100 hrs, find P(survives another 20 hrs).',
        solutionSteps: [
          'By memoryless property: P(X > 120 | X > 100) = P(X > 20)',
          'P(X > 20) = e^(−0.05 × 20) = e⁻¹ = 0.3679',
        ],
        finalAnswer: '0.3679 (36.8%)',
      },
    },
    {
      id: 'pb-2-6',
      module: 2,
      title: 'Joint, Marginal & Conditional PDFs/PMFs',
      plainEnglishConcept: 'A joint PDF f(x,y) describes two variables at once. To get just X alone (the marginal), integrate out y. To check if X and Y are independent, see if f(x,y) = f_X(x)·f_Y(y) AND the bounds of x and y do NOT depend on each other.',
      examTip: 'If the domain is triangular (like 0 < x < y < 1), X and Y are AUTOMATICALLY dependent—you don\'t even need to integrate to know they fail independence!',
      triggerWords: [
        '"Given joint pdf f(x, y), find marginal f_X(x)"',
        '"Find conditional density f(y | X = x)"',
        '"Are X and Y independent?"',
      ],
      formulaLatex: 'f_X(x) = \\int_{-\\infty}^{\\infty} f(x,y)\\,dy, \\qquad f(y \\mid X=x) = \\frac{f(x,y)}{f_X(x)}',
      onExam3Sheet: true,
      sheetLocation: 'Page 1 → Exam 1 → Bottom Right: Random Variables (Joint, Marginal, Conditional)',
      variables: [
        { symbol: 'f(x, y)', meaning: 'Joint density/mass function', howToFind: 'Given in problem (must integrate/sum to 1).' },
        { symbol: 'f_X(x)', meaning: 'Marginal density of X alone', howToFind: 'Integrate f(x,y) over all valid y.' },
      ],
      executionSteps: [
        'Step 1: Find constant c (if unknown) by setting ∬ f(x,y) dx dy = 1.',
        'Step 2: Marginal f_X(x): integrate out y using the exact y-bounds.',
        'Step 3: Conditional f(y | x) = f(x,y) / f_X(x).',
      ],
      quickExample: {
        prompt: 'f(x, y) = 2 for 0 < x < y < 1. Are X and Y independent?',
        solutionSteps: [
          'The upper bound of x depends on y (x < y), so the support is triangular, not rectangular.',
          'Therefore, X and Y are NOT independent.',
        ],
        finalAnswer: 'No, dependent (non-rectangular support 0 < x < y < 1).',
      },
    },
  ],
  3: [
    {
      id: 'pb-3-1',
      module: 3,
      title: 'One-Sample Mean (t vs z) & Proportion (z)',
      triggerWords: [
        '"95% CI or test for population mean μ"',
        '"σ is unknown / sample std dev s is given" → USE t',
        '"Proportion / percentage / out of n items" → USE z',
      ],
      formulaLatex: 't = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} \\; (\\text{df}=n-1), \\qquad z = \\frac{\\hat{p} - p_0}{\\sqrt{p_0(1-p_0)/n}}',
      onExam3Sheet: true,
      sheetLocation: 'Page 3 → Exam 2 → Top Left: Inference for μ (σ unknown) & Inference for p',
      variables: [
        { symbol: 'x̄', meaning: 'Sample mean', howToFind: 'Given in problem or compute ∑xᵢ / n.' },
        { symbol: 'μ₀ / p₀', meaning: 'Null hypothesis value', howToFind: 'The target/claim number in H₀.' },
        { symbol: 's', meaning: 'Sample standard deviation', howToFind: 'Given in problem. If s is used instead of σ, ALWAYS use t-table!' },
        { symbol: 'p̂', meaning: 'Sample proportion', howToFind: 'x / n (number of successes divided by sample size).' },
      ],
      executionSteps: [
        'Step 1: Identify parameter: Mean (μ) or Proportion (p)?',
        'Step 2: For μ: if σ unknown → t-test/CI with df = n − 1. If σ known → z-test/CI.',
        'Step 3: For p: use p₀ in SE for hypothesis tests, and p̂ in SE for CIs.',
        'Step 4: Compare |t| > t_crit (or p-value < α) → Reject H₀.',
      ],
      quickExample: {
        prompt: 'n = 16, x̄ = 345, s = 20. Test H₀: μ = 350 vs Hₐ: μ < 350 at α = 0.05.',
        solutionSteps: [
          'df = 16 − 1 = 15. Lower-tailed t_crit = −t_{0.05, 15} = −1.753.',
          't = (345 − 350) / (20 / √16) = −5 / 5 = −1.00.',
          'Since −1.00 > −1.753, fail to reject H₀.',
        ],
        finalAnswer: 't = −1.00; Fail to reject H₀.',
      },
    },
    {
      id: 'pb-3-2',
      module: 3,
      title: 'Chi-Square CI & Test for Variance σ²',
      triggerWords: [
        '"Confidence interval or test for population variance σ² or std dev σ"',
        '"Consistency / variability of a process"',
      ],
      formulaLatex: '\\left[\\frac{(n-1)s^2}{\\chi^2_{\\alpha/2, \\, n-1}}, \\; \\frac{(n-1)s^2}{\\chi^2_{1-\\alpha/2, \\, n-1}}\\right]',
      onExam3Sheet: true,
      sheetLocation: 'Page 3 → Exam 2 → Middle Left: Inference for σ²',
      variables: [
        { symbol: '(n−1)s²', meaning: 'Numerator of both bounds', howToFind: 'Multiply (n−1) by sample variance s² (if s is given, square it first!).' },
        { symbol: 'χ²_{α/2, n−1}', meaning: 'LARGER right-tail critical value', howToFind: 'Goes under the LEFT (lower) bound!' },
        { symbol: 'χ²_{1−α/2, n−1}', meaning: 'SMALLER left-tail critical value', howToFind: 'Goes under the RIGHT (upper) bound!' },
      ],
      executionSteps: [
        'Step 1: Compute df = n − 1 and numerator (n − 1)s².',
        'Step 2: Look up BOTH χ²_{α/2, df} and χ²_{1−α/2, df} in the Chi-Square table.',
        'Step 3: Divide (n − 1)s² by the LARGER χ² for the lower bound, and SMALLER χ² for the upper bound.',
        'Step 4: If the question asks for σ (not σ²), take √ of both endpoints!',
      ],
      quickExample: {
        prompt: 'n = 10, s = 3, 95% CI for σ². (χ²_{0.025, 9} = 19.02, χ²_{0.975, 9} = 2.70).',
        solutionSteps: [
          'Numerator = (10 − 1) × 3² = 9 × 9 = 81',
          'Lower = 81 / 19.02 = 4.26',
          'Upper = 81 / 2.70 = 30.00',
        ],
        finalAnswer: '95% CI for σ²: [4.26, 30.00]',
      },
    },
  ],
  4: [
    {
      id: 'pb-4-1',
      module: 4,
      title: 'Two-Sample Means: Paired vs Welch vs Pooled t',
      triggerWords: [
        '"Same subjects measured before & after" → PAIRED t',
        '"Two independent groups, max(s₁,s₂)/min(s₁,s₂) > 2" → WELCH t',
        '"Two independent groups, equal variances assumed" → POOLED t',
      ],
      formulaLatex: 't_{\\text{Welch}} = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}, \\quad \\nu = \\frac{(s_1^2/n_1 + s_2^2/n_2)^2}{\\frac{(s_1^2/n_1)^2}{n_1-1} + \\frac{(s_2^2/n_2)^2}{n_2-1}}',
      onExam3Sheet: true,
      sheetLocation: 'Page 3 → Exam 2 → Right: Inference for μ₁−μ₂ (σ₁²≠σ₂² unknown) & Dependent Samples',
      variables: [
        { symbol: 'x̄₁, x̄₂', meaning: 'Sample means of groups 1 and 2', howToFind: 'Given in problem.' },
        { symbol: 's₁², s₂²', meaning: 'Sample variances', howToFind: 'Square the given standard deviations s₁ and s₂.' },
        { symbol: 'ν', meaning: 'Satterthwaite degrees of freedom', howToFind: 'Compute formula and ALWAYS ROUND DOWN to nearest integer.' },
      ],
      executionSteps: [
        'Step 1: Check if observations are paired (same subjects) → if yes, take differences D = X − Y and run 1-sample t.',
        'Step 2: If independent, check s_max / s_min. If > 2, use Welch t (above).',
        'Step 3: Compute Satterthwaite df ν and round DOWN.',
        'Step 4: Compare |t| to t_{α/2, ν}.',
      ],
      quickExample: {
        prompt: 'Group 1: n₁=10, s₁=4. Group 2: n₂=8, s₂=10. Which test?',
        solutionSteps: [
          's₂ / s₁ = 10 / 4 = 2.5 > 2',
          'Variances are unequal → Use Welch Two-Sample t-test with Satterthwaite df.',
        ],
        finalAnswer: 'Welch Two-Sample t-test (round ν down).',
      },
    },
    {
      id: 'pb-4-2',
      module: 4,
      title: 'Chi-Square Test of Independence & GOF',
      triggerWords: [
        '"Contingency table / r × c table / associated / independent"',
        '"Counts across categories match expected proportions (GOF)"',
      ],
      formulaLatex: '\\chi^2 = \\sum \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}, \\quad E_{ij} = \\frac{(\\text{Row}_i\\text{ Total})(\\text{Col}_j\\text{ Total})}{N}',
      onExam3Sheet: true,
      sheetLocation: 'Page 3 → Exam 2 → Bottom Right: Test of Independence (χ²)',
      variables: [
        { symbol: 'Oᵢⱼ', meaning: 'Observed count in cell (i,j)', howToFind: 'Read directly from the table.' },
        { symbol: 'Eᵢⱼ', meaning: 'Expected count under H₀', howToFind: '(Row Total × Col Total) / Grand Total N. All Eᵢⱼ must be ≥ 5.' },
        { symbol: 'df', meaning: 'Degrees of freedom', howToFind: 'Independence: (r − 1)(c − 1). GOF: k − 1 − (# estimated params).' },
      ],
      executionSteps: [
        'Step 1: Compute Row Totals, Column Totals, and Grand Total N.',
        'Step 2: Compute Eᵢⱼ for every cell and verify all Eᵢⱼ ≥ 5.',
        'Step 3: Sum (Oᵢⱼ − Eᵢⱼ)² / Eᵢⱼ across all cells.',
        'Step 4: Compare χ² to χ²_{α, df} (always upper-tailed!).',
      ],
      quickExample: {
        prompt: 'In a 3 × 4 table (N = 200), Row 1 total = 50, Col 2 total = 80. Find df and E₁₂.',
        solutionSteps: [
          'df = (3 − 1)(4 − 1) = 2 × 3 = 6',
          'E₁₂ = (50 × 80) / 200 = 4000 / 200 = 20',
        ],
        finalAnswer: 'df = 6, E₁₂ = 20',
      },
    },
  ],
  5: [
    {
      id: 'pb-5-1',
      module: 5,
      title: 'Fit SLR Line (b₀, b₁), s², & Inference for β₁',
      plainEnglishConcept: 'You are drawing the best straight line ŷ = b₀ + b₁x through a scatter of points so the vertical misses (residuals) are as small as possible. S_xx measures how spread out x is, S_xy measures how x and y move together, and s² is the average squared miss of your line.',
      examTip: 'Always use df = n − 2 (not n − 1) because you estimated two numbers (b₀ and b₁). Never plug in an x outside the data range (extrapolation).',
      triggerWords: [
        '"Estimate least squares regression line ŷ = b₀ + b₁x"',
        '"Given ∑xᵢ, ∑yᵢ, ∑xᵢ², ∑yᵢ², ∑xᵢyᵢ or S_xx, S_xy, S_yy"',
        '"Test H₀: β₁ = 0 or find 95% CI for slope β₁"',
      ],
      formulaLatex: 'b_1 = \\frac{S_{xy}}{S_{xx}}, \\quad b_0 = \\bar{y} - b_1\\bar{x}, \\quad s^2 = \\frac{\\text{SSE}}{n-2}, \\quad \\text{SE}(b_1) = \\frac{s}{\\sqrt{S_{xx}}}',
      onExam3Sheet: true,
      sheetLocation: 'Page 4 → Exam 3 → Simple Linear Regression → Least-squares estimates & Slope inference',
      variables: [
        { symbol: 'S_xx', meaning: '∑(xᵢ − x̄)²', howToFind: '∑xᵢ² − (∑xᵢ)² / n' },
        { symbol: 'S_xy', meaning: '∑(xᵢ − x̄)(yᵢ − ȳ)', howToFind: '∑xᵢyᵢ − (∑xᵢ)(∑yᵢ) / n' },
        { symbol: 'S_yy (SST)', meaning: 'Total Sum of Squares', howToFind: '∑yᵢ² − (∑yᵢ)² / n' },
        { symbol: 'SSR', meaning: 'Regression Sum of Squares', howToFind: 'b₁ × S_xy (or S_xy² / S_xx)' },
        { symbol: 'SSE', meaning: 'Error Sum of Squares', howToFind: 'S_yy − SSR' },
      ],
      executionSteps: [
        'Step 1: Compute S_xx, S_xy (and S_yy if needed for SSE/s²).',
        'Step 2: b₁ = S_xy / S_xx, then b₀ = ȳ − b₁x̄.',
        'Step 3: For s², find SSR = b₁·S_xy, SSE = S_yy − SSR, and s² = SSE / (n − 2).',
        'Step 4: For CI/test on β₁, compute SE(b₁) = s / √S_xx, with df = n − 2.',
      ],
      quickExample: {
        prompt: 'n = 10, S_xx = 44.8, S_xy = 89.2, S_yy = 310.5. Find b₁, SSR, SSE, and s².',
        solutionSteps: [
          'b₁ = 89.2 / 44.8 = 1.9911',
          'SSR = 1.9911 × 89.2 = 177.60',
          'SSE = 310.5 − 177.60 = 132.90',
          's² = 132.90 / (10 − 2) = 16.61',
        ],
        finalAnswer: 'b₁ = 1.991, s² = 16.61',
      },
    },
    {
      id: 'pb-5-2',
      module: 5,
      title: 'Mean Response CI vs Individual Prediction Interval (PI)',
      plainEnglishConcept: 'Predicting the AVERAGE of a group is much easier than predicting ONE single person or item. That is why the Prediction Interval (PI) has an extra "+ 1" inside the square root—it accounts for the random scatter of that one individual point around the line.',
      examTip: 'Read the prompt for "average / mean" (use CI, no +1) vs "one individual / future / next" (use PI, has +1).',
      triggerWords: [
        '"Estimate the AVERAGE / MEAN y at x₀" → CI',
        '"Predict ONE INDIVIDUAL / FUTURE observation y₀ at x₀" → PI',
      ],
      formulaLatex: '\\text{CI: } \\hat{y}_0 \\pm t_{\\alpha/2, n-2}\\, s\\sqrt{\\frac{1}{n} + \\frac{(x_0-\\bar{x})^2}{S_{xx}}}, \\qquad \\text{PI: } \\hat{y}_0 \\pm t_{\\alpha/2, n-2}\\, s\\sqrt{1 + \\frac{1}{n} + \\frac{(x_0-\\bar{x})^2}{S_{xx}}}',
      onExam3Sheet: true,
      sheetLocation: 'Page 4 → Exam 3 → Simple Linear Regression → Mean response at x₀ & Prediction interval',
      variables: [
        { symbol: 'ŷ₀', meaning: 'Point prediction at x₀', howToFind: 'Plug x₀ into fitted line: b₀ + b₁x₀.' },
        { symbol: 's', meaning: 'Residual standard error', howToFind: '√MSE = √[SSE / (n − 2)].' },
        { symbol: '1 + ...', meaning: 'Extra variance for single observation', howToFind: 'ONLY present in Prediction Interval (makes PI wider than CI).' },
      ],
      executionSteps: [
        'Step 1: Read the prompt carefully: "mean/average" = CI; "individual/single/new" = PI.',
        'Step 2: Compute ŷ₀ = b₀ + b₁x₀.',
        'Step 3: Plug into the matching radical (with or without "+ 1") and multiply by t_{α/2, n-2} · s.',
      ],
      quickExample: {
        prompt: 'ŷ = 10 + 2x, n = 25, x̄ = 15, S_xx = 200, s = 4, t_{0.025, 23} = 2.069. Find 95% PI at x₀ = 15.',
        solutionSteps: [
          'ŷ₀ = 10 + 2(15) = 40',
          '(x₀ − x̄)² / S_xx = 0',
          'ME = 2.069 × 4 × √(1 + 1/25 + 0) = 8.276 × 1.0198 = 8.44',
        ],
        finalAnswer: '95% PI = 40 ± 8.44 = [31.56, 48.44]',
      },
    },
    {
      id: 'pb-5-3',
      module: 5,
      title: 'MLR: Partial F-Test, R²_adj, & AIC',
      plainEnglishConcept: 'In Multiple Regression, you want to know if dropping q predictors hurts the model. Partial F checks if the error (SSE) jumps up enough to care when you drop them. AIC and R²_adj penalize you for adding junk variables that do not actually help.',
      examTip: 'Partial F IS on Page 4 (Full vs. reduced model)! Remember: q = df_red − df_full, and for AIC, SMALLER is better.',
      triggerWords: [
        '"Test if a subset of q predictors can be dropped" → PARTIAL F',
        '"Compare Full vs Reduced model"',
        '"Compare non-nested models" → AIC (smallest wins)',
      ],
      formulaLatex: 'F = \\frac{(SSE_{\\text{red}} - SSE_{\\text{full}}) / q}{MSE_{\\text{full}}} \\sim F_{q, \\, n-k-1}, \\qquad \\text{AIC} = n\\ln\\left(\\frac{SSE}{n}\\right) + 2(k+1)',
      onExam3Sheet: true,
      sheetLocation: 'Page 4 → Exam 3 → Multiple Linear Regression → Full vs. reduced model & Goodness of fit',
      variables: [
        { symbol: 'q', meaning: 'Number of dropped predictors', howToFind: 'k_full − k_reduced.' },
        { symbol: 'k', meaning: 'Total predictors in FULL model', howToFind: 'Count X variables in full model (excludes intercept).' },
        { symbol: 'MSE_full', meaning: 'Error mean square of FULL model', howToFind: 'SSE_full / (n − k − 1).' },
      ],
      executionSteps: [
        'Step 1: Compute SSE_red − SSE_full and divide by q.',
        'Step 2: Divide by MSE_full = SSE_full / (n − k − 1).',
        'Step 3: Compare to F_{α, q, n−k−1}. If F > F_crit, keep the predictors!',
      ],
      quickExample: {
        prompt: 'n = 30, Full (k=5): SSE = 180. Reduced drops q = 2 predictors: SSE = 260. Find Partial F.',
        solutionSteps: [
          'MSE_full = 180 / (30 − 5 − 1) = 180 / 24 = 7.5',
          'Numerator = (260 − 180) / 2 = 40',
          'Partial F = 40 / 7.5 = 5.33 on (2, 24) df',
        ],
        finalAnswer: 'F = 5.33 on (2, 24) df',
      },
    },
  ],
  6: [
    {
      id: 'pb-6-1',
      module: 6,
      title: 'CRD (One-Way ANOVA) & Tukey HSD',
      triggerWords: [
        '"Compare 3 or more group means"',
        '"Complete the ANOVA table"',
        '"Which specific pairs differ? / Tukey HSD / R output"',
      ],
      formulaLatex: 'F = \\frac{MSTrt}{MSE} = \\frac{SSTrt / (t-1)}{SSE / (N-t)}, \\qquad \\bar{y}_{i\\bullet} - \\bar{y}_{j\\bullet} \\pm q_{1-\\alpha;\\, t,\\, N-t}\\sqrt{\\frac{MSE}{n}}',
      onExam3Sheet: false,
      sheetLocation: '⚠️ NOT on Final Exam Formula Sheet — Memorize CRD F, Tukey q√(MSE/n), & unequal n!',
      variables: [
        { symbol: 't (or k)', meaning: 'Number of treatment groups', howToFind: 'Count the groups.' },
        { symbol: 'N', meaning: 'Total sample size across all groups', howToFind: 'Sum all group sizes (if equal, N = t·n).' },
        { symbol: 'n', meaning: 'Sample size PER group', howToFind: 'If unequal nᵢ ≠ nⱼ, use harmonic mean: n = 2 / (1/nᵢ + 1/nⱼ).' },
      ],
      executionSteps: [
        'Step 1: Fill df: Trt = t − 1, Error = N − t, Total = N − 1.',
        'Step 2: Divide SS by df to get MSTrt and MSE, then F = MSTrt / MSE.',
        'Step 3: Only if F rejects H₀, compute Tukey W = q · √(MSE / n).',
        'Step 4: If reading R TukeyHSD() output: any pair with p adj < α (or CI [lwr, upr] not containing 0) differs!',
      ],
      quickExample: {
        prompt: 't = 4 treatments, n = 5 per group (N = 20, df_err = 16), MSE = 63.98, q_{0.95; 4, 16} = 4.046. Test C−A where ȳ_C = 271.0, ȳ_A = 253.8.',
        solutionSteps: [
          'Diff = 271.0 − 253.8 = 17.2',
          'ME = 4.046 × √(63.98 / 5) = 4.046 × 3.577 = 14.47',
          '95% Tukey CI = 17.2 ± 14.47 = [2.73, 31.67]',
          'Since 0 is NOT in [2.73, 31.67], μ_A < μ_C.',
        ],
        finalAnswer: '[2.73, 31.67] → C and A differ significantly.',
      },
    },
    {
      id: 'pb-6-2',
      module: 6,
      title: 'RCBD (Randomized Complete Block Design) & RBD Comparisons',
      triggerWords: [
        '"Blocked by operator / lab / day / subject"',
        '"SST = SSTrt + SSBlock + SSE"',
        '"Fixed vs Random effects"',
      ],
      formulaLatex: '\\text{df}_{\\text{Trt}} = t-1, \\quad \\text{df}_{\\text{Bl}} = b-1, \\quad \\text{df}_{\\text{Err}} = (b-1)(t-1), \\quad F_{\\text{Trt}} = \\frac{MSTrt}{MSE}, \\quad F_{\\text{Bl}} = \\frac{MSBlock}{MSE}',
      onExam3Sheet: false,
      sheetLocation: '⚠️ NOT on Final Exam Formula Sheet — Memorize RCBD df (b−1)(t−1) & F_Trt / F_Block!',
      variables: [
        { symbol: 't', meaning: 'Number of treatments', howToFind: 'Count treatment levels.' },
        { symbol: 'b', meaning: 'Number of blocks', howToFind: 'Count blocking levels (labs, operators, subjects).' },
        { symbol: 'nᵢ = b', meaning: 'Observations per treatment', howToFind: 'In RBD Tukey/Bonferroni, replace n with b and df_err with (b−1)(t−1).' },
      ],
      executionSteps: [
        'Step 1: Fill df: Trt = t − 1, Block = b − 1, Error = (b − 1)(t − 1), Total = bt − 1.',
        'Step 2: Compute MS = SS / df for Treatment, Block, and Error.',
        'Step 3: Test treatment effect with F_Trt = MSTrt / MSE on (t−1, (b−1)(t−1)) df.',
        'Step 4: For pairwise comparisons in RBD, use MSE from RBD with n = b and df = (b−1)(t−1).',
      ],
      quickExample: {
        prompt: 'Aluminum study: t = 4 methods, b = 5 labs. Find Error df and Total df.',
        solutionSteps: [
          'df_Error = (5 − 1)(4 − 1) = 4 × 3 = 12',
          'df_Total = (5 × 4) − 1 = 19',
        ],
        finalAnswer: 'df_Error = 12, df_Total = 19',
      },
    },
    {
      id: 'pb-6-3',
      module: 6,
      title: 'Bonferroni Multiple Comparisons Procedure',
      triggerWords: [
        '"Bonferroni procedure / joint confidence level 100(1−α)%"',
        '"Make g pairwise comparisons"',
      ],
      formulaLatex: '\\alpha_I = \\frac{\\alpha}{g}, \\qquad \\bar{y}_{i\\bullet} - \\bar{y}_{j\\bullet} \\pm t_{1-\\alpha/(2g),\\, N-t}\\sqrt{MSE\\left(\\frac{1}{n_i} + \\frac{1}{n_j}\\right)}',
      onExam3Sheet: false,
      sheetLocation: '⚠️ NOT on Final Exam Formula Sheet — Memorize Bonferroni α_I = α/g & CI!',
      variables: [
        { symbol: 'g', meaning: 'Number of comparisons', howToFind: 'For all pairwise comparisons of t groups: g = t(t−1)/2.' },
        { symbol: 'α_I', meaning: 'Individual significance level', howToFind: 'Divide experimentwise α by g (e.g., 0.05 / 6).' },
        { symbol: 't_{1−α/(2g)}', meaning: 'Bonferroni critical t-value', howToFind: 'Use df = N − t (CRD) or (b−1)(t−1) (RBD).' },
      ],
      executionSteps: [
        'Step 1: Find g (number of comparisons; all pairs = t(t−1)/2).',
        'Step 2: Compute α_I = α / g (and individual confidence = 100(1 − α/g)%).',
        'Step 3: Plug into the CI formula above; if 0 is NOT in the interval, the pair differs.',
      ],
      quickExample: {
        prompt: 't = 4 treatments, joint 95% confidence (α = 0.05), all pairwise comparisons. Find g and α_I.',
        solutionSteps: [
          'g = 4(3)/2 = 6 comparisons',
          'α_I = 0.05 / 6 = 0.00833 (individual confidence = 99.17%)',
        ],
        finalAnswer: 'g = 6, α_I = 0.00833',
      },
    },
  ],
};
