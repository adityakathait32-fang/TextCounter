import { HOW_IT_WORKS_STEPS } from '../data/content';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-t border-slate-200/80 bg-white py-20 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            How it works
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Measure your text in three straightforward steps with no sign-up or installation required.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.stepNumber}
              className="rounded-2xl border border-slate-200 bg-sky-50/35 p-6 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <span className="font-mono text-2xl font-bold tabular-nums text-sky-600 dark:text-sky-400">
                {step.stepNumber}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
