import { motion } from 'framer-motion';
import { BookOpen, Code2, ExternalLink, TerminalSquare } from 'lucide-react';
import { codingProfiles } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import SectionHeader from './SectionHeader';

const platformIcons = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  LeetCode: Code2,
  HackerRank: TerminalSquare,
  GeeksforGeeks: BookOpen,
};

export default function CodingProfiles() {
  return (
    <section id="profiles" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Coding & Professional Profiles"
          title="Connect Across Platforms"
          description="Verified links from my resume alongside clean slots for additional coding platforms — no fabricated rankings or statistics."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {codingProfiles.map((profile, idx) => {
            const Icon = platformIcons[profile.platform];
            const isConnected = Boolean(profile.url);

            return (
              <motion.article
                key={profile.platform}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-medium ${
                        isConnected
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                          : 'border-slate-300 bg-slate-100 text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400'
                      }`}
                    >
                      {isConnected ? 'Verified' : 'Pending URL'}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                    {profile.platform}
                  </h3>
                  <p className="font-mono text-[11px] text-violet-700 dark:text-violet-300 truncate">
                    {profile.username ? `@${profile.username}` : 'Not linked yet'}
                  </p>
                  <p className="mt-2 text-xs font-medium text-cyan-700 dark:text-cyan-300">
                    {profile.focus}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {profile.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-3.5 dark:border-white/[0.07]">
                  {isConnected && profile.url ? (
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-violet-400 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-violet-400/50 dark:hover:bg-violet-500/15"
                    >
                      Open
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex w-full items-center justify-center rounded-xl border border-dashed border-slate-300 px-2 py-2 font-mono text-[10px] text-slate-500 dark:border-white/15 dark:text-slate-400">
                      Add URL later
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
