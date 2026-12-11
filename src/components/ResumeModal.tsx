import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, Github, Printer, X } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { downloadResumePdf } from '../utils/resumePdf';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const { heading, education, skills, projects, publications, achievements } = RESUME_DATA;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-preview-title"
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0f131c]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-white/10">
              <div>
                <h3
                  id="resume-preview-title"
                  className="font-display text-base font-bold text-slate-900 dark:text-white"
                >
                  Resume Preview
                </h3>
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {RESUME_DATA.fileName}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="hidden cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 sm:inline-flex dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/[0.06]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print
                </button>
                <button
                  type="button"
                  onClick={downloadResumePdf}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-white/10 dark:text-slate-400 dark:hover:bg-white/[0.08]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* LaTeX-faithful Resume Sheet */}
            <div className="overflow-y-auto bg-slate-100 p-4 sm:p-8 dark:bg-[#080a0f]">
              <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-10">
                {/* Heading */}
                <div className="flex flex-col justify-between gap-2 pb-3 sm:flex-row sm:items-start">
                  <div>
                    <h4 className="font-display text-2xl font-bold tracking-tight text-slate-950">
                      {heading.name}
                    </h4>
                    <div className="mt-1 space-y-0.5 text-xs text-slate-700">
                      <div>
                        <a
                          href={heading.portfolioUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-blue-700 hover:underline"
                        >
                          Portfolio: {heading.portfolioLabel}
                        </a>
                      </div>
                      <div>
                        <a
                          href={heading.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-blue-700 hover:underline"
                        >
                          Github: {heading.githubLabel}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-0.5 text-xs text-slate-700 sm:text-right">
                    <div>Mobile: {heading.mobile}</div>
                    <div>
                      Email:{' '}
                      <a
                        href={`mailto:${heading.email}`}
                        className="hover:text-blue-700 hover:underline"
                      >
                        {heading.email}
                      </a>
                    </div>
                    <div>
                      Linkedin:{' '}
                      <a
                        href={heading.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-blue-700 hover:underline"
                      >
                        {heading.linkedinLabel}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Education */}
                <div className="mt-4">
                  <h5 className="border-b border-slate-900 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-950">
                    Education
                  </h5>
                  <div className="mt-2 space-y-2.5 text-xs">
                    {education.map((edu) => (
                      <div key={edu.institution} className="flex flex-col justify-between gap-0.5 sm:flex-row">
                        <div>
                          <div className="font-bold text-slate-950">{edu.institution}</div>
                          <div className="italic text-slate-700">{edu.degree}</div>
                        </div>
                        <div className="sm:text-right">
                          <div className="text-slate-900">{edu.location}</div>
                          <div className="italic text-slate-600">{edu.period}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div className="mt-5">
                  <h5 className="border-b border-slate-900 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-950">
                    Skills
                  </h5>
                  <div className="mt-2 space-y-1 text-xs leading-relaxed text-slate-800">
                    {skills.map((group) => (
                      <div key={group.category}>
                        <span className="font-bold text-slate-950">{group.category}: </span>
                        <span>{group.items}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div className="mt-5">
                  <h5 className="border-b border-slate-900 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-950">
                    Projects
                  </h5>
                  <div className="mt-2 space-y-3.5 text-xs">
                    {projects.map((proj) => (
                      <div key={proj.title}>
                        <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                          <div className="flex items-center gap-1.5 font-bold text-slate-950">
                            <span>{proj.title}</span>
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${proj.title} GitHub repository`}
                              className="inline-flex items-center text-slate-700 hover:text-blue-700"
                            >
                              <Github className="h-3.5 w-3.5" />
                            </a>
                          </div>
                          <span className="shrink-0 text-slate-700">{proj.period}</span>
                        </div>
                        <div className="italic text-slate-700">{proj.subtitle}</div>
                        <ul className="mt-1 space-y-1 pl-3 text-[11.5px] leading-relaxed text-slate-800">
                          {proj.bullets.map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="font-bold text-slate-700">–</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Publications */}
                <div className="mt-5">
                  <h5 className="border-b border-slate-900 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-950">
                    Publications
                  </h5>
                  <div className="mt-2 space-y-3 text-xs">
                    {publications.map((pub) => (
                      <div key={pub.title}>
                        <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                          <div className="flex flex-wrap items-center gap-1.5 font-bold text-slate-950">
                            <span>{pub.title}</span>
                            <a
                              href={pub.doiUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-0.5 font-semibold underline hover:text-blue-700"
                            >
                              [DOI]
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                          <span className="shrink-0 text-slate-700">{pub.date}</span>
                        </div>
                        <div className="italic text-slate-700">{pub.venue}</div>
                        <ul className="mt-1 space-y-1 pl-3 text-[11.5px] leading-relaxed text-slate-800">
                          {pub.bullets.map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="font-bold text-slate-700">–</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certifications and Technical Achievements */}
                <div className="mt-5">
                  <h5 className="border-b border-slate-900 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-950">
                    Certifications and Technical Achievements
                  </h5>
                  <ul className="mt-2 space-y-1 pl-3 text-[11.5px] leading-relaxed text-slate-800">
                    {achievements.map((item) => (
                      <li key={item.title} className="flex items-start gap-2">
                        <span className="font-bold text-slate-700">–</span>
                        <span>
                          <span className="font-bold text-slate-950">{item.title}</span> —{' '}
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
