import { FEATURES } from '../data/content';

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-t border-slate-200/80 bg-sky-50/40 py-20 dark:border-slate-800/80 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Built for clear writing and fast editing
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Whether you need a quick character counter for social posts or an online word count tool for essays and articles, every metric updates locally as you write.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <article
              key={feature.id}
              className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-transform duration-150 hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900 ${
                feature.spanWide ? 'md:col-span-2' : 'md:col-span-1'
              }`}
            >
              <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                0{index + 1}. {feature.metricHint}
              </div>
              <h3 className="mt-2.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
