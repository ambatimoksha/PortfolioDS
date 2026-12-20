import { motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Info,
  Layers,
  LineChart,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import type { SkillStatus } from '../types/portfolio';
import SectionHeader from './SectionHeader';

const categoryIcons = {
  Code2,
  LineChart,
  BrainCircuit,
  Sparkles,
  Database,
  BarChart3,
  Wrench,
  Layers,
};

function getStatusStyle(status: SkillStatus): string {
  switch (status) {
    case 'Core Foundation':
      return 'border-violet-500/35 bg-violet-500/15 text-violet-700 dark:text-violet-300';
    case 'Practically Used':
      return 'border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300';
    case 'Currently Learning':
      return 'border-cyan-500/30 bg-cyan-500/12 text-cyan-700 dark:text-cyan-300';
    case 'Planned in Projects':
      return 'border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-300';
    case 'Additional Knowledge':
      return 'border-slate-300 bg-slate-100 text-slate-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300';
  }
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills Dashboard"
          title="Skills, Tools & Learning Areas"
          description="Categorized transparently without invented percentages or experience claims. Microsoft Power BI is clearly listed as a beginner learning area."
        />

        {/* Status Legend */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5 text-xs">
          {(
            [
              'Core Foundation',
              'Practically Used',
              'Currently Learning',
              'Planned in Projects',
              'Additional Knowledge',
            ] as SkillStatus[]
          ).map((status) => (
            <span
              key={status}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${getStatusStyle(
                status
              )}`}
            >
              {status}
            </span>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.icon];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="glass-card rounded-2xl p-6 sm:p-7"
              >
                <div className="mb-5 flex items-center gap-3 border-b border-slate-200/80 pb-4 dark:border-white/[0.07]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {category.category}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                {category.note && (
                  <div className="mb-4 flex items-start gap-2 rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-3 text-xs leading-relaxed text-cyan-900 dark:text-cyan-200">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-300" />
                    <span>{category.note}</span>
                  </div>
                )}

                <div className="space-y-3.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition hover:border-violet-400/40 dark:border-white/[0.07] dark:bg-white/[0.025]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                          {skill.name}
                        </h4>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${getStatusStyle(
                            skill.status
                          )}`}
                        >
                          {skill.status}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {skill.description}
                      </p>

                      {skill.highlights && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {skill.highlights.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
