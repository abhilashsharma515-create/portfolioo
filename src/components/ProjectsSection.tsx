import {ArrowUpRight, FolderGit2, Layers, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {PROJECTS_LIST, type ProjectItem} from '../data/portfolioData';

interface ProjectsSectionProps {
  selectedSkill: string | null;
  onClearSkill: () => void;
}

export function ProjectsSection({selectedSkill, onClearSkill}: ProjectsSectionProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({...prev, [id]: true}));
  };

  return (
    <section id="projects" className="no-print border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-400">Selected Engineering Work</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Projects
            </h2>
          </div>
          <div className="flex items-center gap-4">
            {selectedSkill && (
              <button
                type="button"
                onClick={onClearSkill}
                className="text-xs font-medium text-indigo-300 hover:text-indigo-200 cursor-pointer"
              >
                Showing match for {selectedSkill} · Reset
              </button>
            )}
            <a
              href="https://github.com/aryankmt07"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-white whitespace-nowrap"
            >
              <span>All repositories on GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-indigo-400" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROJECTS_LIST.map((project) => {
            const matchesSkill = selectedSkill
              ? project.techStack.some(
                  (tech) => tech.toLowerCase() === selectedSkill.toLowerCase()
                )
              : true;

            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-xl border bg-[#1E293B] transition-all duration-150 ${
                  selectedSkill && matchesSkill
                    ? 'border-[#6366F1] ring-1 ring-[#6366F1]/40'
                    : selectedSkill && !matchesSkill
                      ? 'border-slate-800 opacity-50'
                      : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Inspect ${project.title} details`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F172A] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
                >
                  {!failedImages[project.id] ? (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(project.id)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1E293B] to-[#0F172A] p-6 text-center">
                      <Layers className="h-8 w-8 text-indigo-400" />
                      <span className="mt-2 font-display text-sm font-semibold text-slate-200">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E293B] via-transparent to-transparent opacity-60"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-indigo-400">{project.category}</p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-slate-50">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-700/70 pt-4 font-mono text-xs text-slate-400">
                      {project.techStack.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-2">
                          <span
                            className={
                              selectedSkill &&
                              tech.toLowerCase() === selectedSkill.toLowerCase()
                                ? 'font-semibold text-indigo-300'
                                : undefined
                            }
                          >
                            {tech}
                          </span>
                          {idx < project.techStack.length - 1 && (
                            <span aria-hidden="true" className="text-slate-600">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex min-h-[40px] items-center rounded-md border border-slate-700 bg-[#0F172A]/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
                      >
                        Project Details
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-semibold text-indigo-400 transition-colors hover:text-indigo-300 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
                      >
                        <FolderGit2 className="h-4 w-4" />
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-700 bg-[#1E293B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#0F172A]/90 text-slate-200 transition-colors hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#0F172A]">
              {!failedImages[activeProject.id] ? (
                <img
                  src={activeProject.imageUrl}
                  alt={activeProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#0F172A]">
                  <Layers className="h-10 w-10 text-indigo-400" />
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-indigo-400">{activeProject.category}</p>
              <h3
                id="project-modal-title"
                className="mt-1.5 font-display text-2xl font-bold text-slate-50"
              >
                {activeProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeProject.detailedSummary}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                  Key Technical Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-sm bg-[#6366F1]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-700 pt-5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
                  {activeProject.techStack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2">
                      <span>{tech}</span>
                      {idx < activeProject.techStack.length - 1 && (
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#6366F1] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap"
                >
                  <FolderGit2 className="h-4 w-4" />
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
