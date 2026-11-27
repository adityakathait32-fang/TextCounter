interface FooterProps {
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <span className="font-display text-base font-bold text-slate-900 dark:text-white">
            Text Counter
          </span>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} Text Counter. All rights reserved.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          <a
            href="#about"
            className="hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
          >
            About Us
          </a>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="hover:text-sky-700 dark:hover:text-sky-300 transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <a
            href="#contact"
            className="hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
          >
            Contact Us
          </a>
        </nav>
      </div>
    </footer>
  );
}
