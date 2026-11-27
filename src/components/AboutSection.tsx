import { useState } from 'react';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="border-t border-slate-200/80 bg-sky-50/35 py-20 dark:border-slate-800/80 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              About our Free Online Text Counter
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Text Counter is a fast, distraction-free word counter online built for writers, students, editors, journalists, and marketers who need trustworthy numbers without cluttered ads or slow page reloads.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Whether you are checking a 160-character meta description with our character counter, verifying paragraph flow, or timing a speech with our sentence counter and reading speed calculator, every calculation runs privately in your browser.
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-slate-200 pt-6 dark:border-slate-800">
              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Processing
                </dt>
                <dd className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                  100% Client-Side
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Cost
                </dt>
                <dd className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                  Always Free
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Formats
                </dt>
                <dd className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                  TXT, MD &amp; CSV
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              {!imgError ? (
                <img
                  src="/src/assets/images/editorial_writing_desk_1795798701086.jpg"
                  alt="Minimalist white and light-blue writing desk with a laptop, notebook, and fountain pen in natural morning daylight"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-sky-50 via-white to-sky-100 p-8 text-center dark:from-slate-900 dark:via-slate-900 dark:to-sky-950">
                  <span className="font-display text-lg font-bold text-slate-800 dark:text-slate-100">
                    Precision Writing Workspace
                  </span>
                  <span className="mt-2 max-w-xs text-sm text-slate-600 dark:text-slate-400">
                    Clean typography, instant word counting, and private browser-based editing.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
