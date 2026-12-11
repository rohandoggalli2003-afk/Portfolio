import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Container,
  Database,
  Sparkles,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import type { SkillCategory } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  'big-data': Database,
  'ml-mlops': BrainCircuit,
  genai: Sparkles,
  serving: Container,
};

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  {
    badge: string;
    iconBox: string;
    borderHover: string;
    dot: string;
  }
> = {
  blue: {
    badge: 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20',
    iconBox: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    borderHover: 'hover:border-blue-500/35 dark:hover:border-blue-400/35',
    dot: 'bg-blue-500',
  },
  cyan: {
    badge: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/20',
    iconBox: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
    borderHover: 'hover:border-cyan-500/35 dark:hover:border-cyan-400/35',
    dot: 'bg-cyan-500',
  },
  emerald: {
    badge:
      'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
    iconBox:
      'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    borderHover: 'hover:border-emerald-500/35 dark:hover:border-emerald-400/35',
    dot: 'bg-emerald-500',
  },
  indigo: {
    badge:
      'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/20',
    iconBox:
      'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    borderHover: 'hover:border-indigo-500/35 dark:hover:border-indigo-400/35',
    dot: 'bg-indigo-500',
  },
  amber: {
    badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
    iconBox: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    borderHover: 'hover:border-amber-500/35 dark:hover:border-amber-400/35',
    dot: 'bg-amber-500',
  },
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-slate-200/70 py-20 sm:py-24 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="02 · Technical Stack"
            title="Categorized tools across data, ML, and serving."
            description="A cohesive engineering stack spanning distributed lakehouse processing, gradient-boosted & RAG modeling, and containerized deployment."
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mb-12 flex flex-wrap gap-1.5 rounded-xl border border-slate-200/80 bg-white/70 p-1.5 backdrop-blur-xs dark:border-white/[0.08] dark:bg-white/[0.03]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-slate-900 text-white shadow-xs dark:bg-white dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              All (15)
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-slate-900 text-white shadow-xs dark:bg-white dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {cat.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            const styles = ACCENT_STYLES[category.accent];

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`flex flex-col rounded-2xl border border-slate-200/85 bg-white/85 p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg dark:border-white/[0.08] dark:bg-[#0f131c]/85 ${styles.borderHover} ${
                  visibleCategories.length === 1 ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${styles.iconBox}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    {category.skills.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-slate-200/70 bg-slate-50/75 p-3 transition-colors hover:bg-slate-100/80 dark:border-white/[0.06] dark:bg-white/[0.025] dark:hover:bg-white/[0.05]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
                          <span className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {skill.name}
                          </span>
                        </div>
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${styles.badge}`}
                        >
                          {skill.level}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {skill.context}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
