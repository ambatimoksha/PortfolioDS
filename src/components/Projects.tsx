import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Clock, ExternalLink, Sparkles } from 'lucide-react';
import { projects } from '../data/portfolioData';
import type { ProjectItem, ProjectStatus } from '../types/portfolio';
import { GitHubIcon } from './BrandIcons';
import ProjectDetails from './ProjectDetails';
import ProjectThumbnail from './ProjectThumbnail';
import SectionHeader from './SectionHeader';

function getStatusBadge(status: ProjectStatus): string {
  switch (status) {
    case 'Proposed':
      return 'border-amber-500/35 bg-amber-500/12 text-amber-700 dark:text-amber-300';
    case 'In Progress':
      return 'border-cyan-500/35 bg-cyan-500/12 text-cyan-700 dark:text-cyan-300';
    case 'Completed':
      return 'border-emerald-500/35 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300';
  }
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Projects – Turning Data into Intelligent Solutions"
          description="Two proposed end-to-end Data Science & Machine Learning systems planned with Vercel deployment, alongside my completed real-time video conferencing app (Connectify) from my resume."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group glass-card glass-card-hover flex flex-col overflow-hidden rounded-2xl"
            >
              <ProjectThumbnail
                type={project.thumbnailType}
                screenshotUrl={project.screenshotUrl}
                title={project.title}
              />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    PROJECT {project.number}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${getStatusBadge(
                      project.status
                    )}`}
                  >
                    {project.status === 'Proposed' ? (
                      <Clock className="h-3 w-3" />
                    ) : project.status === 'Completed' ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : (
                      <Sparkles className="h-3 w-3" />
                    )}
                    {project.status}
                  </span>
                </div>

                <p className="mt-2 font-mono text-[10px] leading-snug text-cyan-700 dark:text-cyan-300">
                  {project.category}
                </p>

                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-violet-700 dark:text-violet-300">
                  {project.subtitle}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 6 && (
                    <span className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                      +{project.techStack.length - 6} more
                    </span>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 pt-4 dark:border-white/[0.07]">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-violet-400 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-violet-400/50"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-violet-500"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {!project.githubUrl && !project.liveUrl && (
                    <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      Repo pending build
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="ml-auto inline-flex items-center gap-1 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-200 cursor-pointer"
                  >
                    View Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectDetails project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
