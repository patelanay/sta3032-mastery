'use client';

import Link from 'next/link';
import { KatexRenderer } from '@/components/ui/KatexRenderer';

interface VariableItem {
  symbol: string;
  plainEnglish: string;
}

interface GuideSection {
  id: string;
  priority: string;
  title: string;
  subtitle: string;
  latex: string;
  variables: VariableItem[];
  plainEnglishTakeaway: string;
  practiceHref: string;
  practiceLabel: string;
}

const SECTIONS: GuideSection[] = [
  {
    id: 'slr-line',
    priority: 'Priority #1 — Majority of Exam',
    title: '1A. Simple Linear Regression: Finding the Line (b₀, b₁)',
    subtitle: 'Drawing a straight line ŷ = b₀ + b₁x through a cloud of points to predict y from x.',
    latex: 'S_{xx} = \\sum x_i^2 - \\frac{(\\sum x_i)^2}{n}, \\quad S_{xy} = \\sum x_i y_i - \\frac{(\\sum x_i)(\\sum y_i)}{n}, \\quad b_1 = \\frac{S_{xy}}{S_{xx}}, \\quad b_0 = \\bar{y} - b_1\\bar{x}',
    variables: [
      { symbol: 'x, y', plainEnglish: 'x is what you use to predict (input); y is what you are trying to predict (output).' },
      { symbol: 'n', plainEnglish: 'How many data points (pairs) you have.' },
      { symbol: 'x̄, ȳ', plainEnglish: 'The average of x and the average of y.' },
      { symbol: 'S_xx', plainEnglish: 'How spread out the x values are.' },
      { symbol: 'S_xy', plainEnglish: 'Whether x and y move together (+ = both go up; − = one goes up, the other goes down).' },
      { symbol: 'b₁ (Slope)', plainEnglish: 'How much y changes when x goes up by 1.' },
      { symbol: 'b₀ (Intercept)', plainEnglish: 'The predicted value of y when x = 0.' },
    ],
    plainEnglishTakeaway: 'Compute S_xx and S_xy first. Divide S_xy by S_xx to get the slope b₁, then plug into b₀ = ȳ − b₁x̄.',
    practiceHref: '/module-explorer/5',
    practiceLabel: 'Practice Module 5 Problems →',
  },
  {
    id: 'slr-error',
    priority: 'Priority #1 — Majority of Exam',
    title: '1B. SLR Error & Slope Inference (s², SSR, SSE, SE(b₁))',
    subtitle: 'Measuring how much your line explains vs. how much noise is left over, and testing if x actually matters.',
    latex: '\\text{SST} = S_{yy}, \\quad \\text{SSR} = b_1 S_{xy}, \\quad \\text{SSE} = \\text{SST} - \\text{SSR}, \\quad s^2 = \\text{MSE} = \\frac{\\text{SSE}}{n-2}, \\quad \\text{SE}(b_1) = \\frac{s}{\\sqrt{S_{xx}}}',
    variables: [
      { symbol: 'SST (S_yy)', plainEnglish: 'Total up-and-down variation in y before using x.' },
      { symbol: 'SSR', plainEnglish: 'How much of that variation your line EXPLAINED.' },
      { symbol: 'SSE', plainEnglish: 'How much variation is LEFTOVER NOISE (how far the points still miss the line).' },
      { symbol: 's² (MSE)', plainEnglish: 'Average squared miss of the line. Divide by (n − 2) because you used 2 numbers (b₀, b₁) to draw it.' },
      { symbol: 'SE(b₁)', plainEnglish: 'How much your slope b₁ would wobble if you took a different sample.' },
      { symbol: 't = b₁ / SE(b₁)', plainEnglish: 'How many standard errors away from 0 your slope is. Big |t| means x actually helps predict y.' },
    ],
    plainEnglishTakeaway: 'For a 95% CI on slope β₁, use b₁ ± t_{α/2, n−2} · SE(b₁). Remember df = n − 2.',
    practiceHref: '/walkthroughs',
    practiceLabel: 'Try 5-Stage Walkthroughs →',
  },
  {
    id: 'slr-ci-pi',
    priority: 'Priority #1 — Majority of Exam',
    title: '1C. Predicting at x₀: Mean CI vs. Individual PI',
    subtitle: 'The #1 wording trap on the exam: are they asking about the AVERAGE or ONE SINGLE observation?',
    latex: '\\text{CI (Mean): } \\hat{y}_0 \\pm t_{\\alpha/2, n-2}\\, s\\sqrt{\\frac{1}{n} + \\frac{(x_0-\\bar{x})^2}{S_{xx}}}, \\qquad \\text{PI (Individual): } \\hat{y}_0 \\pm t_{\\alpha/2, n-2}\\, s\\sqrt{1 + \\frac{1}{n} + \\frac{(x_0-\\bar{x})^2}{S_{xx}}}',
    variables: [
      { symbol: 'ŷ₀', plainEnglish: 'Plug x₀ into your fitted line: b₀ + b₁x₀.' },
      { symbol: 'CI (no +1)', plainEnglish: 'Use when the problem asks for the AVERAGE / MEAN y at x₀.' },
      { symbol: 'PI (has +1)', plainEnglish: 'Use when the problem asks for ONE INDIVIDUAL / FUTURE observation y₀ at x₀. The extra +1 makes it wider.' },
    ],
    plainEnglishTakeaway: 'One single point is harder to predict than an average, so PI always has the extra +1 under the square root.',
    practiceHref: '/scenarios',
    practiceLabel: 'Drill Test Selection →',
  },
  {
    id: 'mlr-partial-f',
    priority: 'Priority #1 — Majority of Exam',
    title: '2. Multiple Linear Regression: Partial F, R²_adj & AIC',
    subtitle: 'Testing if a group of q predictors can be dropped, and comparing competing models.',
    latex: 'F = \\frac{(\\text{SSE}_{\\text{red}} - \\text{SSE}_{\\text{full}}) / q}{\\text{MSE}_{\\text{full}}} \\sim F_{q,\\, n-k-1}, \\qquad \\text{AIC} = n\\ln\\left(\\frac{\\text{SSE}}{n}\\right) + 2(k+1)',
    variables: [
      { symbol: 'Full Model', plainEnglish: 'Has all k predictors. Its error is SSE_full, and MSE_full = SSE_full / (n − k − 1).' },
      { symbol: 'Reduced Model', plainEnglish: 'Drops q predictors you think might be useless. Its error SSE_red is always bigger.' },
      { symbol: 'R²_adj', plainEnglish: 'Penalizes junk variables. Higher is better.' },
      { symbol: 'AIC', plainEnglish: 'Balances low error against too many variables. Smaller (or more negative) is better.' },
    ],
    plainEnglishTakeaway: 'Partial F asks: "Did dropping those q variables make the error jump up enough to care?" If F > F_crit, KEEP the variables.',
    practiceHref: '/exam-simulator?exam=2',
    practiceLabel: 'Take Practice Final 2 →',
  },
  {
    id: 'anova-crd-tukey',
    priority: 'Priority #2 — Most Recent Content',
    title: '3. ANOVA: CRD, Tukey HSD, Bonferroni & RCBD',
    subtitle: 'Comparing 3 or more group averages at once, then finding WHICH specific pairs differ.',
    latex: 'F = \\frac{\\text{MSTrt}}{\\text{MSE}}, \\quad \\text{Tukey: } \\bar{y}_{i\\bullet} - \\bar{y}_{j\\bullet} \\pm q_{1-\\alpha;\\, t,\\, N-t}\\sqrt{\\frac{\\text{MSE}}{n}}, \\quad \\text{Bonferroni: } \\alpha_I = \\frac{\\alpha}{g}',
    variables: [
      { symbol: 't (or k)', plainEnglish: 'Number of treatment groups.' },
      { symbol: 'N', plainEnglish: 'Total number of observations across all groups.' },
      { symbol: 'n', plainEnglish: 'Sample size PER group (if unequal in Tukey, use n = 2 / (1/nᵢ + 1/nⱼ)).' },
      { symbol: 'g', plainEnglish: 'Number of pairs being compared. For all pairs: g = t(t − 1)/2.' },
      { symbol: 'RCBD df', plainEnglish: 'Trt = t − 1, Block = b − 1, Error = (b − 1)(t − 1), Total = bt − 1.' },
    ],
    plainEnglishTakeaway: 'F = (difference between groups) / (noise inside groups). In Tukey/Bonferroni CIs, if 0 is NOT in the interval, those two groups differ.',
    practiceHref: '/module-explorer/6',
    practiceLabel: 'Practice Module 6 Problems →',
  },
  {
    id: 'two-sample',
    priority: 'Priority #3 — High Yield',
    title: '4. Two-Sample Inference & Chi-Square',
    subtitle: 'Picking the right test for 2 groups or categorical tables.',
    latex: 't_{\\text{Welch}} = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}, \\qquad E_{ij} = \\frac{(\\text{Row}_i\\text{ Total})(\\text{Col}_j\\text{ Total})}{N}, \\quad \\text{df} = (r-1)(c-1)',
    variables: [
      { symbol: 'Paired t', plainEnglish: 'Same subjects measured twice (before & after). Subtract D = X − Y and do a 1-sample t-test.' },
      { symbol: 'Welch t', plainEnglish: 'Two separate groups with unequal spreads (max(s₁,s₂)/min(s₁,s₂) > 2). Compute ν and ROUND DOWN.' },
      { symbol: 'Oᵢⱼ, Eᵢⱼ', plainEnglish: 'Observed count in table box vs. Expected count if variables are independent (all Eᵢⱼ must be ≥ 5).' },
    ],
    plainEnglishTakeaway: 'Always check: Same subjects? → Paired. Separate groups with s_max/s_min > 2? → Welch (round df down).',
    practiceHref: '/module-explorer/4',
    practiceLabel: 'Practice Module 4 Problems →',
  },
];

export default function SurvivalGuidePage() {
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 p-6 max-w-5xl mx-auto space-y-8">
      <div className="border-b border-gray-800 pb-6 space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
          7-Day Extreme Cramming Guide
        </span>
        <h1 className="text-3xl font-black text-white">
          Plain-English Formula &amp; Variable Guide
        </h1>
        <p className="text-sm text-gray-400 max-w-3xl">
          Every key formula, what every variable actually means in normal English, and how to use it on the exam. Ordered from{' '}
          <span className="text-indigo-400 font-semibold">highest exam weight</span> to{' '}
          <span className="text-gray-300 font-semibold">lowest</span>.
        </p>
      </div>

      <div className="space-y-6">
        {SECTIONS.map((sec) => (
          <section
            key={sec.id}
            className="rounded-2xl border border-gray-800 bg-gray-900 overflow-hidden shadow-lg"
          >
            <div className="p-5 border-b border-gray-800 bg-gray-950/60 flex items-center justify-between flex-wrap gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  {sec.priority}
                </span>
                <h2 className="text-xl font-bold text-white mt-0.5">{sec.title}</h2>
                <p className="text-xs text-gray-400 mt-1">{sec.subtitle}</p>
              </div>
              <Link
                href={sec.practiceHref}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors whitespace-nowrap"
              >
                {sec.practiceLabel}
              </Link>
            </div>

            <div className="p-5 space-y-4">
              <div className="rounded-xl bg-gray-950 border border-gray-800 p-3 overflow-x-auto text-center">
                <KatexRenderer latex={sec.latex} display={true} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {sec.variables.map((v, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-gray-950/70 border border-gray-800 p-3 flex items-start gap-3"
                  >
                    <span className="font-mono text-xs font-bold text-indigo-300 bg-indigo-950/70 border border-indigo-800/60 px-2 py-0.5 rounded shrink-0">
                      {v.symbol}
                    </span>
                    <p className="text-xs text-gray-200 leading-relaxed">{v.plainEnglish}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-emerald-950/30 border border-emerald-800/50 p-3.5 text-xs text-emerald-200">
                <strong className="text-emerald-400">Bottom Line:</strong> {sec.plainEnglishTakeaway}
              </div>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
