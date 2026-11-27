import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PrivacyModal } from './components/PrivacyModal';
import { TextCounterWorkspace } from './components/TextCounterWorkspace';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('text-counter-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [privacyOpen, setPrivacyOpen] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    window.localStorage.setItem('text-counter-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="bg-gradient-to-b from-sky-50/80 via-white to-white pt-10 pb-8 dark:from-slate-900/70 dark:via-slate-950 dark:to-slate-950"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight text-slate-900 text-balance dark:text-white">
                Free Online Text Counter
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                Count words, characters, sentences and paragraphs instantly. Analyse your text with our simple and powerful tool.
              </p>
            </div>
          </div>
        </section>

        {/* Main Counter Section */}
        <TextCounterWorkspace />

        {/* Features Section */}
        <FeaturesSection />

        {/* How It Works Section */}
        <HowItWorksSection />

        {/* About Section */}
        <AboutSection />

        {/* FAQ Section */}
        <FaqSection />

        {/* Contact Section */}
        <ContactSection />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
