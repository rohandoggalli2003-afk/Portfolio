import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  GitBranch,
  Github,
  Layers,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-slate-200/70 py-20 sm:py-24 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 · Featured Systems"
          title="Production-minded ML & Big Data architectures."
          description="Selected engineering builds emphasizing distributed ingestion, explainable modeling, dense vector retrieval, and reproducible serving."
        />

        <div className="space-y-8">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-xs transition-all duration-300 hover:border-blue-500/35 hover:shadow-xl hover:shadow-slate-900/5 sm:p-8 dark:border-white/[0.08] dark:bg-[#0f131c]/90 dark:hover:border-blue-400/30 dark:hover:shadow-black/40"
            >
              {/* Subtle top-right gradient wash */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accentGradient} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
              />

              <div className="relative z-10 grid gap-8 lg:grid-cols-12">
                {/* Left: Description, Stack & Actions */}
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-0.5 font-mono text-[11px] font-medium text-blue-700 dark:text-blue-300">
                        {project.category}
                      </span>
                      <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-400">
                        {project.impactMetric}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                      {project.tagline}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                      {project.description}
                    </p>

                    {/* Tech Stack Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-slate-800 active:scale-[0.98] dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Architecture Deep-Dive
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/20 dark:hover:bg-white/[0.09]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      View Source on GitHub
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </a>
                  </div>
                </div>

                {/* Right: Architecture Highlights & Pipeline Flow */}
                <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200/80 bg-slate-50/85 p-5 lg:col-span-5 dark:border-white/[0.07] dark:bg-[#090c12]/80">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                        <GitBranch className="h-3.5 w-3.5 text-blue-500" />
                        Architecture Highlights
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {project.featuredLabel}
                      </span>
                    </div>

                    <ul className="space-y-2.5">
                      {project.architectureHighlights.slice(0, 3).map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Mini Pipeline Flow Diagram */}
                  <div className="border-t border-slate-200/80 pt-4 dark:border-white/[0.07]">
                    <div className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Data & Inference Flow
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {project.pipelineFlow.map((node) => (
                        <div
                          key={node.stage}
                          className="rounded-lg border border-slate-200/80 bg-white px-2.5 py-2 dark:border-white/[0.07] dark:bg-white/[0.03]"
                        >
                          <div className="font-mono text-[10px] text-blue-600 dark:text-blue-400">
                            {node.stage}
                          </div>
                          <div className="mt-0.5 truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                            {node.component}
                          </div>
                          <div className="truncate font-mono text-[10px] text-slate-500 dark:text-slate-400">
                            {node.tech}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-white/10 dark:bg-[#0f131c]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close architecture modal"
                className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-0.5 font-mono text-[11px] font-medium text-blue-700 dark:text-blue-300">
                {selectedProject.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-3 pr-8 font-display text-2xl font-bold text-slate-900 dark:text-white"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  System Pipeline Stages
                </h4>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {selectedProject.pipelineFlow.map((node) => (
                    <div
                      key={node.stage}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]"
                    >
                      <div className="font-mono text-[11px] font-medium text-blue-600 dark:text-blue-400">
                        {node.stage}
                      </div>
                      <div className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white">
                        {node.component}
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                        {node.tech}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.architectureHighlights.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-end gap-3 border-t border-slate-200 pt-5 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="cursor-pointer rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/[0.06]"
                >
                  Close
                </button>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  <Github className="h-3.5 w-3.5" />
                  Open Repository
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
