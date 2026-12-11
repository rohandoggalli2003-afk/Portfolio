import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  Download,
  FileText,
  Github,
  Linkedin,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumePdf';

interface HeroProps {
  onOpenResumePreview: () => void;
}

const TELEMETRY_CARDS = [
  {
    label: 'Streaming & Lakehouse',
    value: 'Kafka · Spark · Delta',
    detail: 'ACID Medallion Pipelines',
  },
  {
    label: 'Modeling & MLOps',
    value: 'XGBoost · SHAP · MLflow',
    detail: 'Explainable Production ML',
  },
  {
    label: 'Retrieval & Serving',
    value: 'RAG · FAISS · FastAPI',
    detail: 'Containerized Inference',
  },
];

export const Hero: React.FC<HeroProps> = ({ onOpenResumePreview }) => {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Subtle architectural background */}
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_65%,transparent_100%)]" />
      <div className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-500/18 via-cyan-400/12 to-indigo-500/15 blur-3xl dark:from-blue-500/16 dark:via-cyan-400/10 dark:to-indigo-500/14" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PROFILE.roleBadge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-3 bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 bg-clip-text font-display text-xl font-semibold tracking-tight text-transparent sm:text-2xl dark:from-blue-400 dark:via-cyan-300 dark:to-indigo-400"
            >
              {PROFILE.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400"
            >
              {PROFILE.introduction}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={downloadResumePdf}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-600/10 px-5 py-3 text-sm font-semibold text-blue-700 transition-all hover:-translate-y-0.5 hover:bg-blue-600/15 dark:border-blue-400/25 dark:bg-blue-500/10 dark:text-blue-300 dark:hover:bg-blue-500/20"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>

              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08]"
              >
                <FileText className="h-4 w-4" />
                View CV
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-8 flex items-center gap-5 text-sm text-slate-500 dark:text-slate-400"
            >
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-900 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
                GitHub
                <ArrowDownRight className="h-3.5 w-3.5 opacity-60" />
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-900 dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
                <ArrowDownRight className="h-3.5 w-3.5 opacity-60" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-900 dark:hover:text-white"
              >
                Contact
              </a>
            </motion.div>
          </div>

          {/* Architectural System Overview Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-slate-200/90 bg-white/85 p-5 shadow-xl shadow-slate-900/5 backdrop-blur-xl sm:p-6 dark:border-white/[0.09] dark:bg-[#0f131c]/90 dark:shadow-black/40">
              <div className="mb-4 flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-white/[0.07]">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-blue-500" />
                  <span>ml-systems.architecture</span>
                </div>
                <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  production-ready
                </span>
              </div>

              <div className="space-y-3">
                {TELEMETRY_CARDS.map((card, idx) => (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.25 + idx * 0.08 }}
                    className="rounded-xl border border-slate-200/70 bg-slate-50/80 p-3.5 transition-colors hover:border-blue-500/30 dark:border-white/[0.06] dark:bg-white/[0.03] dark:hover:border-blue-400/30"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {card.label}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {card.detail}
                      </span>
                    </div>
                    <div className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {card.value}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-dashed border-slate-300/80 bg-slate-100/60 px-3.5 py-2.5 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400">
                <span>15 core technologies</span>
                <span className="text-blue-600 dark:text-blue-400">3 flagship ML platforms</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
