import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Clock,
  GraduationCap,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { journeyMilestones } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';
import SectionHeader from './SectionHeader';

const milestoneIcons = {
  education: GraduationCap,
  programming: Code2,
  training: Sparkles,
  projects: Rocket,
  ai: BrainCircuit,
  growth: Clock,
};

export default function JourneyTimeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<string>(journeyMilestones[0].id);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const handleMilestoneClick = (id: string, targetSectionId: string) => {
    setActiveId(id);
    scrollToSection(targetSectionId);
  };

  return (
    <section id="journey" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="My Learning Journey"
          title="My Journey – Learning, Exploring & Growing"
          description="From undergraduate computer science fundamentals and verified coursework to active Data Science training and proposed AI/ML mini-projects. Click any milestone to scroll to its detailed section."
        />

        {/* Quick Milestone Jump Bar */}
        <div
          role="navigation"
          aria-label="Milestone Navigation"
          className="mx-auto mb-12 flex max-w-5xl flex-wrap items-center justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white/75 p-2.5 backdrop-blur-md dark:border-white/[0.08] dark:bg-white/[0.03]"
        >
          {journeyMilestones.map((milestone) => {
            const isSelected = activeId === milestone.id;
            const isPursuing = milestone.status === 'pursuing';
            return (
              <button
                key={milestone.id}
                type="button"
                onClick={() => handleMilestoneClick(milestone.id, milestone.jumpToSectionId)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition cursor-pointer ${
                  isSelected
                    ? isPursuing
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white'
                }`}
              >
                {isPursuing && (
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
                )}
                {milestone.timestampLabel}
              </button>
            );
          })}
        </div>

        <div ref={containerRef} className="relative mx-auto max-w-5xl">
          {/* Static Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-6 w-[2px] bg-slate-200 dark:bg-white/[0.08] md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll Progress Spine */}
          <motion.div
            aria-hidden="true"
            style={{ height: lineHeight }}
            className="absolute top-2 left-6 w-[2px] origin-top bg-gradient-to-b from-cyan-400 via-violet-500 to-emerald-400 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-14">
            {journeyMilestones.map((milestone, index) => {
              const Icon = milestoneIcons[milestone.type];
              const isLeft = index % 2 === 0;
              const isPursuing = milestone.status === 'pursuing';
              const isPlanned = milestone.status === 'planned';
              const isLearning = milestone.status === 'learning';

              return (
                <div
                  key={milestone.id}
                  id={milestone.id}
                  className="relative scroll-mt-28 flex flex-col md:flex-row md:items-center md:justify-between"
                >
                  {/* Node Icon */}
                  <motion.div
                    initial={{ scale: 0.75, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.35 }}
                    className={`absolute top-6 left-6 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-2xl border shadow-md md:top-1/2 md:left-1/2 md:-translate-y-1/2 ${
                      isPursuing
                        ? 'border-emerald-500/50 bg-emerald-50 text-emerald-700 dark:bg-[#081713] dark:text-emerald-300'
                        : isPlanned
                          ? 'border-amber-500/45 bg-amber-50 text-amber-700 dark:bg-[#1a1508] dark:text-amber-300'
                          : isLearning
                            ? 'border-cyan-500/45 bg-cyan-50 text-cyan-700 dark:bg-[#081822] dark:text-cyan-300'
                            : 'border-violet-500/40 bg-violet-50 text-violet-700 dark:bg-[#0d1020] dark:text-violet-300'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </motion.div>

                  {/* Clickable Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -24 : 24, y: 14 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={`ml-14 md:ml-0 md:w-[calc(50%-2.75rem)] ${
                      isLeft ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <article
                      role="button"
                      tabIndex={0}
                      onClick={() => handleMilestoneClick(milestone.id, milestone.jumpToSectionId)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleMilestoneClick(milestone.id, milestone.jumpToSectionId);
                        }
                      }}
                      className={`glass-card glass-card-hover cursor-pointer rounded-2xl p-6 text-left sm:p-7 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-violet-500 ${
                        activeId === milestone.id
                          ? 'ring-1 ring-violet-500/60 shadow-lg shadow-violet-500/15'
                          : isPursuing
                            ? 'border-emerald-500/45'
                            : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                          {milestone.period}
                        </span>

                        {isPursuing ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold tracking-wide text-emerald-700 dark:text-emerald-300">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
                            {milestone.statusLabel}
                          </span>
                        ) : isPlanned ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                            <Clock className="h-3 w-3" />
                            {milestone.statusLabel}
                          </span>
                        ) : isLearning ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                            <Sparkles className="h-3 w-3" />
                            {milestone.statusLabel}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full border border-violet-500/25 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-medium text-violet-700 dark:text-violet-300">
                            <CheckCircle2 className="h-3 w-3" />
                            {milestone.statusLabel}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                        {milestone.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-cyan-700 dark:text-cyan-300">
                        {milestone.subtitle}
                      </p>
                      {milestone.institution && (
                        <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                          {milestone.institution}
                        </p>
                      )}

                      <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {milestone.description}
                      </p>

                      {milestone.highlights && (
                        <ul className="mt-3.5 space-y-1.5 rounded-xl border border-slate-200/70 bg-slate-50/70 p-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
                          {milestone.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs font-medium text-slate-700 dark:text-slate-200"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {milestone.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] ${
                              isPursuing
                                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                                : 'border-slate-200 bg-slate-100/80 text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 border-t border-slate-200/70 pt-3 dark:border-white/[0.07]">
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-violet-700 dark:text-violet-300">
                          {milestone.jumpLabel}
                          <ArrowDownRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </article>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
