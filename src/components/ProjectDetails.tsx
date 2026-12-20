import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Clock, ExternalLink, FolderTree, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { GitHubIcon } from './BrandIcons';

interface ProjectDetailsProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8 dark:bg-[#0d101b]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-600 transition hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold ${
                  project.status === 'Completed'
                    ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                    : project.status === 'In Progress'
                      ? 'border-cyan-500/35 bg-cyan-500/12 text-cyan-700 dark:text-cyan-300'
                      : 'border-amber-500/35 bg-amber-500/12 text-amber-700 dark:text-amber-300'
                }`}
              >
                {project.status === 'Completed' ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <Clock className="h-3.5 w-3.5" />
                )}
                Status: {project.status}
              </span>
              <span className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
                {project.category}
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-violet-700 dark:text-violet-300">
              {project.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.description}
            </p>

            {/* Disclaimer / Learning Note */}
            {project.disclaimer && (
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300" />
                <span>{project.disclaimer}</span>
              </div>
            )}

            {/* Problem & Objective */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Problem Statement
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.problemStatement}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Project Objective
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.objective}
                </p>
              </div>
            </div>

            {/* Dataset Info */}
            <div className="mt-4 rounded-xl border border-cyan-500/25 bg-cyan-500/[0.05] p-4">
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                Dataset Information
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {project.datasetInfo}
              </p>
            </div>

            {/* Project 1 Phased Breakdown */}
            {project.phases && (
              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Layers className="h-3.5 w-3.5 text-violet-500" />
                  Implementation Phases
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {project.phases.map((p) => (
                    <div
                      key={p.phase}
                      className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/[0.07] dark:bg-white/[0.025]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold text-violet-700 dark:text-violet-300">
                          {p.phase}
                        </span>
                        {p.environment && (
                          <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
                            {p.environment}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                        {p.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {p.summary}
                      </p>
                      <ul className="mt-2 space-y-1">
                        {p.steps.map((s) => (
                          <li key={s} className="text-[11px] text-slate-700 dark:text-slate-300">
                            • {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Suggested Folder Structure */}
            {project.folderStructure && (
              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <FolderTree className="h-3.5 w-3.5 text-cyan-500" />
                  Suggested Project Folder Structure
                </h4>
                <pre className="mt-2.5 overflow-x-auto rounded-xl border border-slate-200/80 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-cyan-200 dark:border-white/10">
                  {`${project.folderStructure.rootName}\n${project.folderStructure.lines.join('\n')}`}
                </pre>
              </div>
            )}

            {/* Key Concept Breakdown (RAG) */}
            {project.additionalNotes && (
              <div className="mt-6 rounded-2xl border border-violet-500/25 bg-violet-500/[0.04] p-5">
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {project.additionalNotes.heading}
                </h4>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.additionalNotes.items.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-200/70 bg-white/80 p-3 dark:border-white/[0.07] dark:bg-white/[0.02]"
                    >
                      <p className="font-mono text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Methodology */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Planned Methodology
              </h4>
              <ol className="mt-2.5 space-y-1.5">
                {project.methodology.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-violet-500/15 font-mono text-[10px] font-bold text-violet-700 dark:text-violet-300">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Key Features
              </h4>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {project.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Techniques & Tech Stack */}
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Models &amp; Analytical Techniques
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.techniques.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] text-cyan-800 dark:text-cyan-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Technology Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Results & Observations (Honest note only) */}
            <div className="mt-6 rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Results &amp; Observations
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {project.resultsNote}
              </p>
            </div>

            {/* Links (only rendered when genuine URLs exist) */}
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5 dark:border-white/[0.08]">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-500"
                >
                  <GitHubIcon className="h-4 w-4" />
                  View Repository
                </a>
              ) : (
                <span className="rounded-xl border border-dashed border-slate-300 px-4 py-2 font-mono text-[11px] text-slate-500 dark:border-white/15 dark:text-slate-400">
                  GitHub link will be added once this proposed project is built and published.
                </span>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/35 bg-cyan-500/12 px-5 py-2.5 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-300"
                >
                  Live Demo
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
