import { motion } from 'framer-motion';
import { BadgeCheck, ExternalLink, Sparkles } from 'lucide-react';
import { certifications } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Certifications"
          title="Certifications"
          description="Ordered training and verified certifications from my source resume. Ongoing training is clearly marked as Currently Pursuing."
        />

        <div className="space-y-4">
          {certifications.map((cert, idx) => {
            const isPursuing = cert.status === 'Currently Pursuing';
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className={`glass-card glass-card-hover flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-7 ${
                  isPursuing ? 'border-emerald-500/40 ring-1 ring-emerald-500/15' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                      isPursuing
                        ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'border-violet-500/30 bg-violet-500/12 text-violet-700 dark:text-violet-300'
                    }`}
                  >
                    {isPursuing ? (
                      <Sparkles className="h-5 w-5" />
                    ) : (
                      <BadgeCheck className="h-5 w-5" />
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
                        0{cert.order}
                      </span>
                      {cert.certificateUrl ? (
                        <a
                          href={cert.certificateUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-display text-lg font-bold text-slate-900 underline decoration-violet-500/40 underline-offset-4 transition hover:text-violet-700 dark:text-white dark:hover:text-violet-300"
                        >
                          {cert.title} – {cert.issuer}
                        </a>
                      ) : (
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                          {cert.title} – {cert.issuer}{' '}
                          {isPursuing && (
                            <span className="text-emerald-700 dark:text-emerald-300">
                              (Currently Pursuing)
                            </span>
                          )}
                        </h3>
                      )}
                    </div>

                    {cert.dateRange && (
                      <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                        {cert.dateRange}
                      </p>
                    )}

                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {cert.description}
                    </p>
                    {cert.note && (
                      <p className="mt-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                        {cert.note}
                      </p>
                    )}
                  </div>
                </div>

                <div className="shrink-0 sm:pl-4">
                  {isPursuing ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-1.5 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
                      Currently Pursuing
                    </span>
                  ) : cert.certificateUrl ? (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/35 bg-violet-500/12 px-4 py-2 text-xs font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-200"
                    >
                      View Certificate
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
