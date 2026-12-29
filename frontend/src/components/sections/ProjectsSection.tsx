// src/components/sections/ProjectsSection.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ExternalLink, X, CheckCircle2 } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '@/data/portfolio';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { Card } from '@/components/ui/Card';

function GitHubIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function formatDisplayUrl(url: string) {
  return url.replace(/^https?:\/\//, '');
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <SectionContainer
      id="projects"
      eyebrow="Portfolio Showcase"
      title="Featured Projects"
      subtitle="Full-stack web applications engineered with clean architecture and responsive interfaces."
      className="scroll-mt-20"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {PROJECTS_DATA.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="h-full"
          >
            <Card className="h-full flex flex-col p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              {/* Top Badges Row */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-full bg-slate-900 text-white text-[10px] font-semibold tracking-wide">
                  Full-Stack App
                </span>
                <span className="text-[11px] font-mono text-ink-muted">
                  #{String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Browser Mockup + Screenshot */}
              <div className="rounded-xl overflow-hidden border border-border-subtle bg-slate-900 shadow-sm">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1e1b4b]">
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="w-2 h-2 rounded-full bg-slate-400/60" />
                    <span className="w-2 h-2 rounded-full bg-slate-400/60" />
                    <span className="w-2 h-2 rounded-full bg-slate-400/60" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-200 truncate">
                    {formatDisplayUrl(project.liveUrl)}
                  </span>
                </div>
                <div className="aspect-video w-full overflow-hidden bg-lavender/30">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-105"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="mt-5 flex-1 flex flex-col">
                <h3 className="text-base font-bold text-ink leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted mt-2.5 leading-relaxed">
                  {project.shortDescription}
                </p>

                {/* Tech Stack Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.cardTechStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-lavender/75 text-ink border border-border-subtle text-[11px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer Actions */}
                <div className="mt-auto pt-5">
                  <div className="pt-4 border-t border-border-subtle flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold text-ink hover:text-primary transition-colors text-left cursor-pointer"
                    >
                      Explore Project Details
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline transition-colors shrink-0 cursor-pointer"
                    >
                      Case Study
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white border border-border-subtle shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-5 border-b border-border-subtle bg-white">
                <div>
                  <h3 className="text-lg font-bold text-ink leading-snug">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs font-mono text-primary mt-1">
                    {selectedProject.caseStudyNote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-lavender/70 transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 space-y-5 bg-white">
                <div className="rounded-xl overflow-hidden border border-border-subtle bg-slate-900 shadow-sm">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1e1b4b]">
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="w-2 h-2 rounded-full bg-slate-400/60" />
                      <span className="w-2 h-2 rounded-full bg-slate-400/60" />
                      <span className="w-2 h-2 rounded-full bg-slate-400/60" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-200 truncate">
                      {formatDisplayUrl(selectedProject.liveUrl)}
                    </span>
                  </div>
                  <div className="aspect-video w-full overflow-hidden bg-lavender/30">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-ink mb-1.5">Overview</h4>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {selectedProject.fullDescription}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-ink mb-2">Key Highlights</h4>
                  <ul className="space-y-1.5">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-ink-muted"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-ink mb-2">Tech Stack</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.modalTechStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-lavender/75 text-ink border border-border-subtle text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-3 border-t border-border-subtle">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                  >
                    Launch Live Demo
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-lavender/70 border border-primary/25 text-xs font-semibold text-primary hover:bg-primary hover:text-white transition-all duration-200"
                  >
                    <GitHubIcon className="w-3.5 h-3.5" />
                    View Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionContainer>
  );
}