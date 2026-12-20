import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, Sparkles, Wrench } from 'lucide-react';
import { learningItems } from '../data/portfolioData';
import type { LearningItem } from '../types/portfolio';
import SectionHeader from './SectionHeader';

function getStatusStyles(status: LearningItem['status']): string {
  switch (status) {
    case 'Currently Pursuing':
      return 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
    case 'Learning':
      return 'border-cyan-500/35 bg-cyan-500/12 text-cyan-700 dark:text-cyan-300';
    case 'Practically Implemented':
      return 'border-violet-500/35 bg-violet-500/12 text-violet-700 dark:text-violet-300';
    case 'Completed':
      return 'border-slate-300 bg-slate-100 text-slate-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300';
  }
}

export default function Learning() {
  return (
    <section id="learning" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Courses & Continuous Learning"
          title="Learning, Exploring & Growing"
          description="Active training and focused self-study across Data Science, Python, Machine Learning, SQL, Power BI, and Generative AI."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {learningItems.map((item, idx) => {
            const isPursuing = item.status === 'Currently Pursuing';
            const isPractical = item.status === 'Practically Implemented';
            const isCompleted = item.status === 'Completed';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 ${
                  isPursuing ? 'border-emerald-500/45 ring-1 ring-emerald-500/20' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                        isPursuing
                          ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : isPractical
                            ? 'border-violet-500/30 bg-violet-500/12 text-violet-700 dark:text-violet-300'
                            : 'border-cyan-500/30 bg-cyan-500/12 text-cyan-700 dark:text-cyan-300'
                      }`}
                    >
                      {isPursuing ? (
                        <Sparkles className="h-4 w-4" />
                      ) : isPractical ? (
                        <Wrench className="h-4 w-4" />
                      ) : isCompleted ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <BookOpen className="h-4 w-4" />
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${getStatusStyles(
                        item.status
                      )}`}
                    >
                      {isPursuing && (
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
                      )}
                      {item.status}
                    </span>
                  </div>

                  {item.institute && (
                    <p className="mt-3 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      {item.institute}
                    </p>
                  )}

                  <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-3.5 dark:border-white/[0.07]">
                  {item.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
