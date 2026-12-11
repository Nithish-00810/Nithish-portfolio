import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Eye,
  FolderGit2,
  GitBranch,
  Globe,
  Layers,
  X,
} from 'lucide-react';
import { TerminalType } from './TerminalType';
import type { ProjectEntry } from '../types/portfolio';

export interface ProjectsGridProps {
  projects: ProjectEntry[];
}

function getStatusBadgeClass(status: string): string {
  const normalized = status.trim().toUpperCase();
  if (normalized === 'DEPLOYED' || normalized === 'ACTIVE' || normalized === 'LIVE') {
    return 'hud-badge hud-badge-crimson';
  }
  return 'hud-badge';
}

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [inspectedProject, setInspectedProject] = useState<ProjectEntry | null>(null);

  const categories = useMemo(() => {
    const unique = new Set<string>();
    for (const project of projects) {
      if (project.category.trim()) {
        unique.add(project.category);
      }
    }
    return ['ALL', ...Array.from(unique)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'ALL') {
      return projects;
    }
    return projects.filter((project) => project.category === selectedCategory);
  }, [projects, selectedCategory]);

  useEffect(() => {
    if (!inspectedProject) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setInspectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [inspectedProject]);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-20 py-12 sm:py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="h-4 w-0.5 bg-hud-crimson" aria-hidden="true" />
          <h2
            id="projects-heading"
            className="font-mono text-sm font-semibold tracking-[0.16em] text-hud-text uppercase sm:text-base"
          >
            <TerminalType text="03 // ACTIVE_OPS_&_BUILDS" speed={24} />
          </h2>
        </div>
        <span className="hud-label">
          <TerminalType
            text={`RECORDS :: ${String(filteredProjects.length).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`}
            speed={16}
            startDelay={180}
          />
        </span>
      </div>

      {/* Category Filter Strip */}
      <div
        className="hud-panel mb-6 flex flex-wrap items-center justify-between gap-3 px-4 py-3"
        role="region"
        aria-label="Filter projects by category"
      >
        <div className="flex items-center gap-2">
          <Layers className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
          <span className="hud-label"><TerminalType text="FILTER_SECTOR" speed={20} startDelay={120} /></span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={
                  isActive
                    ? 'cursor-pointer border border-hud-crimson bg-hud-crimson/15 px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-hud-rose uppercase'
                    : 'cursor-pointer border border-hud-border bg-hud-canvas px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-hud-muted uppercase hover:border-hud-muted hover:text-hud-text'
                }
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="hud-window p-8 text-center">
          <p className="font-mono text-xs tracking-[0.12em] text-hud-muted uppercase">
            <TerminalType text={`NO_OPS_MATCHED // SECTOR: ${selectedCategory}`} speed={16} />
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="hud-window flex h-full flex-col justify-between"
            >
              <div>
                <div className="hud-window-bar">
                  <div className="flex min-w-0 items-center gap-2 text-hud-text">
                    <FolderGit2 className="h-3.5 w-3.5 shrink-0 text-hud-crimson" aria-hidden="true" />
                    <span className="truncate">
                      <TerminalType text={project.codeName} speed={16} startDelay={100 + index * 80} />
                    </span>
                  </div>
                  <span className={getStatusBadgeClass(project.status)}>
                    <TerminalType text={project.status} speed={24} startDelay={160 + index * 80} />
                  </span>
                </div>

                <div className="space-y-4 p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight text-hud-text">
                      <TerminalType text={project.title} speed={24} startDelay={160 + index * 100} />
                    </h3>
                    <span className="hud-badge">
                      <TerminalType text={project.category} speed={18} startDelay={220 + index * 100} />
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-hud-muted">
                    <TerminalType text={project.summary} speed={5} startDelay={260 + index * 100} />
                  </p>

                  {project.highlights.length > 0 && (
                    <div className="space-y-2">
                      <div className="hud-divider" />
                      <span className="hud-label block pt-1">
                        <TerminalType text="KEY_TELEMETRY" speed={20} startDelay={300 + index * 100} />
                      </span>
                      <ul className="space-y-1.5">
                        {project.highlights.map((highlight, hIndex) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-hud-text/90 sm:text-[13px]"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-hud-crimson"
                              aria-hidden="true"
                            />
                            <span>
                              <TerminalType text={highlight} speed={4} startDelay={340 + index * 100 + hIndex * 120} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.map((tech, tIndex) => (
                        <span
                          key={tech}
                          className="border border-hud-border bg-hud-canvas px-2 py-0.5 font-mono text-[11px] text-hud-muted"
                        >
                          <TerminalType text={tech} speed={18} startDelay={380 + index * 100 + tIndex * 40} />
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2 border-t border-hud-border bg-hud-canvas/70 px-5 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setInspectedProject(project)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 border border-hud-border bg-hud-surface px-2.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.1em] text-hud-text uppercase hover:border-hud-crimson hover:text-hud-rose sm:w-auto"
                >
                  <Eye className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
                  INSPECT
                </button>

                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 border border-hud-border bg-hud-surface px-2.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.1em] text-hud-text uppercase hover:border-hud-muted sm:w-auto"
                  >
                    <GitBranch className="h-3.5 w-3.5 text-hud-muted" aria-hidden="true" />
                    REPO
                    <ArrowUpRight className="h-3 w-3 text-hud-muted" aria-hidden="true" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 border border-hud-crimson bg-hud-crimson/10 px-2.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.1em] text-hud-rose uppercase hover:bg-hud-crimson/20 sm:w-auto"
                    >
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                      LIVE
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Static Project Dossier Modal */}
      {inspectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-hud-canvas/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dossier-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setInspectedProject(null);
            }
          }}
        >
          <div className="hud-window max-h-[90vh] w-full max-w-2xl overflow-y-auto">
            <div className="hud-window-bar sticky top-0 z-10 bg-hud-canvas">
              <div className="flex min-w-0 items-center gap-2 text-hud-text">
                <FolderGit2 className="h-3.5 w-3.5 shrink-0 text-hud-crimson" aria-hidden="true" />
                <span className="truncate"><TerminalType text={`DOSSIER // ${inspectedProject.codeName}`} speed={14} /></span>
              </div>
              <button
                type="button"
                onClick={() => setInspectedProject(null)}
                aria-label="Close project dossier"
                className="inline-flex cursor-pointer items-center gap-1 border border-hud-border bg-hud-surface px-2 py-1 font-mono text-[11px] text-hud-muted uppercase hover:border-hud-crimson hover:text-hud-text"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                ESC
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="hud-label block"><TerminalType text="OPERATION_TITLE" speed={20} /></span>
                  <h3
                    id="project-dossier-modal-title"
                    className="mt-1 text-xl font-semibold tracking-tight text-hud-text"
                  >
                    <TerminalType text={inspectedProject.title} speed={24} startDelay={80} />
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="hud-badge"><TerminalType text={inspectedProject.category} speed={18} startDelay={120} /></span>
                  <span className={getStatusBadgeClass(inspectedProject.status)}>
                    <TerminalType text={inspectedProject.status} speed={22} startDelay={160} />
                  </span>
                </div>
              </div>

              <div className="hud-divider" />

              <div>
                <span className="hud-label mb-2 block"><TerminalType text="MISSION_SUMMARY" speed={18} startDelay={120} /></span>
                <p className="text-sm leading-relaxed text-hud-text/90">
                  <TerminalType text={inspectedProject.summary} speed={5} startDelay={200} />
                </p>
              </div>

              {inspectedProject.highlights.length > 0 && (
                <div>
                  <span className="hud-label mb-2.5 block"><TerminalType text="ARCHITECTURE_&_OUTCOMES" speed={16} startDelay={160} /></span>
                  <ul className="hud-grid-frame grid-cols-1">
                    {inspectedProject.highlights.map((highlight, index) => (
                      <li
                        key={highlight}
                        className="hud-grid-cell flex items-start gap-3 px-3.5 py-2.5 text-sm text-hud-text/90"
                      >
                        <span className="font-mono text-xs text-hud-crimson">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="leading-relaxed">
                          <TerminalType text={highlight} speed={4} startDelay={220 + index * 120} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {inspectedProject.techStack.length > 0 && (
                <div>
                  <span className="hud-label mb-2.5 block"><TerminalType text="TECH_STACK" speed={20} startDelay={160} /></span>
                  <div className="flex flex-wrap gap-2">
                    {inspectedProject.techStack.map((tech, i) => (
                      <span key={tech} className="hud-badge">
                        <TerminalType text={tech} speed={18} startDelay={200 + i * 40} />
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="hud-divider" />

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={inspectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 border border-hud-border bg-hud-canvas px-3 py-2 font-mono text-xs font-medium tracking-[0.1em] text-hud-text uppercase hover:border-hud-muted sm:w-auto"
                  >
                    <GitBranch className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
                    OPEN REPO
                    <ArrowUpRight className="h-3.5 w-3.5 text-hud-muted" aria-hidden="true" />
                  </a>

                  {inspectedProject.liveUrl && (
                    <a
                      href={inspectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 border border-hud-crimson bg-hud-crimson/15 px-3 py-2 font-mono text-xs font-medium tracking-[0.1em] text-hud-rose uppercase hover:bg-hud-crimson/25 sm:w-auto"
                    >
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                      OPEN LIVE
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setInspectedProject(null)}
                  className="w-full cursor-pointer border border-hud-border bg-hud-surface px-3 py-2 font-mono text-xs font-medium tracking-[0.1em] text-hud-muted uppercase hover:border-hud-muted hover:text-hud-text sm:w-auto"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
