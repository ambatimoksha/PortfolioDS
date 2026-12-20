import { ArrowUp, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const currentYear = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 bg-slate-100/70 dark:border-white/[0.08] dark:bg-[#040508]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/35 bg-violet-500/15 font-display text-xs font-bold text-slate-900 dark:text-white">
                {personalInfo.initials}
              </span>
              <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                {personalInfo.name}
              </span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {personalInfo.secondaryTagline}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 transition hover:border-violet-400 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 transition hover:border-sky-400 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.socials.email}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 transition hover:border-emerald-400 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="ml-1 inline-flex h-9 items-center gap-1.5 rounded-xl border border-violet-500/35 bg-violet-500/15 px-3 text-xs font-semibold text-violet-700 transition hover:bg-violet-500/25 dark:text-violet-200 cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-center justify-between gap-2 border-t border-slate-200/80 pt-5 text-xs text-slate-500 sm:flex-row dark:border-white/[0.06]">
          <p>
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Built with React, TypeScript, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
