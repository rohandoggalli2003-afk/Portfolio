import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-t border-slate-200/70 py-20 sm:py-24 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 · Education"
          title="Academic foundation in Big Data & Computer Science."
          description="Formal training across distributed systems, statistical inference, and machine learning algorithms."
        />

        <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:hidden before:w-px before:bg-slate-200 md:before:block dark:before:bg-white/10">
          {EDUCATION.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative md:pl-14"
            >
              {/* Timeline node */}
              <div className="absolute top-6 left-2.5 hidden h-5 w-5 items-center justify-center rounded-full border border-blue-500/40 bg-white md:flex dark:bg-[#080a0f]">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
              </div>

              <div className="rounded-2xl border border-slate-200/85 bg-white/85 p-6 shadow-xs transition-all hover:border-blue-500/30 sm:p-7 dark:border-white/[0.08] dark:bg-[#0f131c]/85 dark:hover:border-blue-400/30">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                        {edu.degree} — {edu.field}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {edu.institution}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs">
                          <MapPin className="h-3.5 w-3.5" />
                          {edu.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300">
                      <Calendar className="h-3 w-3 text-blue-500" />
                      {edu.period}
                    </span>
                    {edu.gpa && (
                      <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
                        {edu.gpa}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
