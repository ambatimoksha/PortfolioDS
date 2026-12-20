import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import {
  achievements,
  certifications,
  educationList,
  hobbies,
  personalInfo,
  projects,
  skillCategories,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-[#0d101b]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-6 py-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {personalInfo.name} — Updated Resume Preview
                  </h3>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {personalInfo.professionalTitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={personalInfo.resumeUrl}
                  download={personalInfo.resumeFileName}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 px-4 py-2 text-xs font-semibold text-white transition hover:from-violet-500 hover:to-cyan-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Resume
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:text-slate-900 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:text-white"
                >
                  Open PDF
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-6 overflow-y-auto p-6 text-sm text-slate-700 sm:p-8 dark:text-slate-300">
              <div className="border-b border-slate-200 pb-4 dark:border-white/[0.08]">
                <h4 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {personalInfo.name}
                </h4>
                <p className="mt-1 font-medium text-cyan-700 dark:text-cyan-300">
                  {personalInfo.identityHeadline}
                </p>
                <p className="mt-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {personalInfo.email} · {personalInfo.phone} · {personalInfo.location}
                </p>
              </div>

              <div>
                <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                  Summary
                </h5>
                <p className="mt-2 leading-relaxed">{personalInfo.heroIntro}</p>
              </div>

              <div>
                <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                  Technical Skills
                </h5>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {skillCategories.map((cat) => (
                    <p key={cat.id} className="text-xs leading-relaxed">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {cat.category}:{' '}
                      </span>
                      {cat.skills.map((s) => s.name).join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                  Projects
                </h5>
                <div className="mt-2.5 space-y-2.5">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-white/[0.07] dark:bg-white/[0.02]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {p.title}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                            p.status === 'Completed'
                              ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                              : 'border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                          }`}
                        >
                          {p.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        {p.techStack.join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                  Education
                </h5>
                <ul className="mt-2 space-y-1.5 text-xs">
                  {educationList.map((e) => (
                    <li key={e.degree}>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {e.branch ? `${e.branch} (${e.degree})` : e.degree}
                      </span>{' '}
                      — {e.institution}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                    Achievements &amp; Participation Certificates
                  </h5>
                  <ul className="mt-2 space-y-2 text-xs">
                    {achievements.map((a) => (
                      <li key={a.id}>
                        <a
                          href={a.link}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-violet-700 underline decoration-violet-500/30 underline-offset-2 dark:text-violet-300"
                        >
                          {a.title} – {a.projectTitle}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                    Certifications
                  </h5>
                  <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs">
                    {certifications.map((c) => (
                      <li key={c.id}>
                        {c.certificateUrl ? (
                          <a
                            href={c.certificateUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-semibold text-violet-700 underline decoration-violet-500/30 underline-offset-2 dark:text-violet-300"
                          >
                            {c.title} – {c.issuer}
                          </a>
                        ) : (
                          <span className="font-semibold text-slate-900 dark:text-white">
                            {c.title} – {c.issuer}{' '}
                            {c.status === 'Currently Pursuing' ? '(Currently Pursuing)' : ''}
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <p className="border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-white/[0.08] dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Interests:{' '}
                </span>
                {hobbies.map((h) => h.title).join(', ')}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
