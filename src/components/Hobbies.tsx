import { motion } from 'framer-motion';
import { BookOpen, Music } from 'lucide-react';
import { hobbies } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const iconMap = {
  Music,
  BookOpen,
};

export default function Hobbies() {
  return (
    <section id="hobbies" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Hobbies & Personal Interests"
          title="Beyond Code & Data"
          description="Personal interests that help me unwind, stay curious, and keep a balanced perspective."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {hobbies.map((hobby, idx) => {
            const Icon = iconMap[hobby.icon];
            return (
              <motion.article
                key={hobby.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: idx * 0.08 }}
                className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/12 text-violet-700 dark:text-violet-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {hobby.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {hobby.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
