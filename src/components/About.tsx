import { motion } from 'framer-motion';
import { BarChart3, BrainCircuit, Sparkles } from 'lucide-react';
import { aboutInfo } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const iconMap = {
  BarChart3,
  BrainCircuit,
  Sparkles,
};

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Exploring Data, Intelligent Systems & Analytical Problem-Solving"
          description="Computer Science Engineering graduate building a grounded foundation in Data Science, Machine Learning, SQL, and Generative AI."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Authentic Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              {aboutInfo.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Three Requested Highlight Cards */}
          <div className="grid gap-4 lg:col-span-5">
            {aboutInfo.highlights.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
