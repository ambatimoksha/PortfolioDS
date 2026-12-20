import { motion } from 'framer-motion';
import { Award, ExternalLink, Trophy } from 'lucide-react';
import { achievements } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const iconMap = {
  Award,
  Trophy,
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Achievements"
          title="Achievements & Participation Certificates"
          description="Verified hackathon and project expo participation records with original certificate links preserved from my resume."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {achievements.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-violet-700 dark:text-violet-300">
                    {item.projectTitle}
                  </p>
                  {item.date && (
                    <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {item.date}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-white/[0.07]">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-300"
                  >
                    {item.linkLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
