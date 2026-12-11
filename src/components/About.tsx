import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const PRINCIPLE_ICONS = [Cpu, ShieldCheck, Layers];

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-slate-200/70 py-20 sm:py-24 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 · About Me"
          title="Engineering intelligence from raw streams to reliable inference."
          description="Focused on the intersection of distributed data platforms, statistical machine learning, and production-grade generative AI."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative & Key Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-slate-300">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {PROFILE.aboutHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200/80 bg-white/80 p-4 shadow-xs dark:border-white/[0.08] dark:bg-white/[0.03]"
                >
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.label}
                  </div>
                  <div className="mt-1.5 font-display text-sm font-semibold text-slate-900 dark:text-white">
                    {item.value}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Engineering Principles */}
          <div className="space-y-4 lg:col-span-5">
            {PROFILE.engineeringPrinciples.map((principle, idx) => {
              const Icon = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group rounded-xl border border-slate-200/80 bg-white/80 p-5 transition-all hover:border-blue-500/30 hover:shadow-md hover:shadow-blue-500/5 dark:border-white/[0.08] dark:bg-[#0f131c]/80 dark:hover:border-blue-400/30"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {principle.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
