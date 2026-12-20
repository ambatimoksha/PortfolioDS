import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  Send,
  Terminal,
  User,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';
import { scrollToSection } from '../utils/scroll';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import HeroBackground from './HeroBackground';

interface HeroProps {
  theme: ThemeMode;
}

export default function Hero({ theme }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.rotatingRoles.length);
    }, 2500);
    return () => window.clearInterval(interval);
  }, []);

  const activeRole = personalInfo.rotatingRoles[roleIndex];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      <HeroBackground theme={theme} />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-4 py-1.5 font-mono text-xs font-medium tracking-wide text-cyan-700 dark:text-cyan-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            {personalInfo.mainHeading}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="font-display text-4xl font-extrabold tracking-tight text-slate-900 uppercase sm:text-5xl lg:text-6xl dark:text-white"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-3 font-display text-xl font-semibold bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500 bg-clip-text text-transparent sm:text-2xl dark:from-violet-300 dark:via-indigo-300 dark:to-cyan-300"
          >
            {personalInfo.professionalTitle}
          </motion.p>

          {/* Animated Rotating Interest Line (no "Aspiring" label) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-3.5 flex flex-wrap items-center gap-2 font-mono text-sm text-slate-600 dark:text-slate-300"
          >
            <span className="text-slate-500 dark:text-slate-400">Focus:</span>
            <div className="relative inline-flex h-8 min-w-[235px] items-center overflow-hidden rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 text-cyan-700 dark:text-cyan-300">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeRole}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="font-semibold"
                >
                  {activeRole}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-4 font-mono text-xs leading-relaxed tracking-wide text-slate-600 sm:text-sm dark:text-slate-400"
          >
            &ldquo;{personalInfo.supportingTagline}&rdquo;
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
          >
            {personalInfo.heroIntro}
          </motion.p>

          {/* Three Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:from-violet-500 hover:to-cyan-500 cursor-pointer"
            >
              Explore My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-5 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-violet-400 hover:bg-violet-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-violet-400/50 dark:hover:bg-violet-500/15"
            >
              <Download className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              Download Resume
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-transparent px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-cyan-400 hover:text-cyan-700 dark:border-white/15 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 cursor-pointer"
            >
              <Send className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              Contact Me
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <span className="mr-1 font-mono text-xs uppercase tracking-wider text-slate-500">
              Connect
            </span>
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-violet-400/50 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-violet-400/40 dark:hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-cyan-400/50 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              LinkedIn
            </a>
            <a
              href={personalInfo.socials.email}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-emerald-400/50 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:text-white"
            >
              <Mail className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Email
            </a>
          </motion.div>
        </div>

        {/* Right Column: Replaceable Portrait Placeholder + Analytical Snapshot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="glass-card relative overflow-hidden rounded-3xl p-6 shadow-xl">
            <div className="flex flex-col items-center text-center">
              {/* Replaceable Photograph Frame */}
              <div className="relative mb-5 h-44 w-44 overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-violet-600/15 via-indigo-500/10 to-cyan-500/15 shadow-inner">
                {personalInfo.photoUrl ? (
                  <img
                    src={personalInfo.photoUrl}
                    alt={`${personalInfo.name} portrait`}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/35 bg-violet-500/15 text-violet-600 dark:text-violet-300">
                      <User className="h-8 w-8" />
                    </div>
                    <span className="mt-3 font-display text-sm font-bold text-slate-800 dark:text-white">
                      {personalInfo.initials}
                    </span>
                    <span className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      Portrait Placeholder
                    </span>
                  </div>
                )}
              </div>

              <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {personalInfo.name}
              </p>
              <p className="mt-1 text-xs font-medium text-cyan-700 dark:text-cyan-300">
                {personalInfo.professionalTitle}
              </p>
            </div>

            {/* Subtle Data Science Notebook Snapshot (no graduation info, no fake stats) */}
            <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-900 p-4 font-mono text-[11.5px] text-slate-200 dark:border-white/[0.08] dark:bg-[#090c15]">
              <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  profile_snapshot.py
                </span>
                <span className="text-emerald-400">● Currently Learning</span>
              </div>
              <p className="leading-6">
                <span className="text-violet-300">focus</span> ={' '}
                <span className="text-cyan-300">&quot;Data Science · AI &amp; ML&quot;</span>
              </p>
              <p className="leading-6">
                <span className="text-violet-300">training</span> ={' '}
                <span className="text-emerald-300">&quot;10K Coders Institute&quot;</span>
              </p>
              <p className="leading-6">
                <span className="text-violet-300">stack</span> = [
                <span className="text-amber-300">&quot;Python&quot;</span>,{' '}
                <span className="text-amber-300">&quot;SQL&quot;</span>,{' '}
                <span className="text-amber-300">&quot;ML&quot;</span>,{' '}
                <span className="text-amber-300">&quot;RAG&quot;</span>]
              </p>
              <p className="leading-6">
                <span className="text-violet-300">bi_track</span> ={' '}
                <span className="text-sky-300">&quot;Power BI (Beginner)&quot;</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
