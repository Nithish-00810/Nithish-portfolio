import { Cpu, Layers } from 'lucide-react';
import { Reveal } from './Reveal';
import type { SkillGroup } from '../types/portfolio';

export interface SkillsMatrixProps {
  skills: SkillGroup[];
}

export function SkillsMatrix({ skills }: SkillsMatrixProps) {
  const totalSkills = skills.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-20 py-12 sm:py-16">
      <Reveal variant="rise" className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="h-4 w-0.5 bg-hud-crimson" aria-hidden="true" />
            <h2
              id="skills-heading"
              className="font-mono text-sm font-semibold tracking-[0.16em] text-hud-text uppercase sm:text-base"
            >
              02 // ARSENAL_&amp;_TECH_MATRIX
            </h2>
          </div>
          <span className="hud-label">
            {skills.length} MODULES // {totalSkills} CAPABILITIES
          </span>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {skills.map((group, groupIndex) => (
          <Reveal key={group.id} variant="rise" delay={groupIndex * 90} className="h-full">
            <article className="hud-window flex h-full flex-col">
              <div className="hud-window-bar">
                <div className="flex min-w-0 items-center gap-2 text-hud-text">
                  <Cpu className="h-3.5 w-3.5 shrink-0 text-hud-crimson" aria-hidden="true" />
                  <span className="truncate">{group.code ?? group.id.toUpperCase()}</span>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-hud-muted">
                  [{String(group.items.length).padStart(2, '0')}]
                </span>
              </div>

              <div className="border-b border-hud-border bg-hud-surface px-4 py-3">
                <div className="flex items-center gap-2">
                  <Layers className="h-3.5 w-3.5 text-hud-muted" aria-hidden="true" />
                  <h3 className="font-mono text-xs font-semibold tracking-[0.12em] text-hud-text uppercase">
                    {group.category}
                  </h3>
                </div>
              </div>

              <div className="flex-1 p-4">
                <ul className="hud-grid-frame grid-cols-1">
                  {group.items.map((item) => {
                    const isCore = item.status.trim().toUpperCase() === 'CORE';

                    return (
                      <li
                        key={`${group.id}-${item.name}`}
                        className="hud-grid-cell flex items-center justify-between gap-3 px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-hud-text">
                            {item.name}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] tracking-[0.08em] text-hud-muted uppercase">
                            {item.tag}
                          </div>
                        </div>

                        <span
                          className={
                            isCore
                              ? 'hud-badge hud-badge-crimson shrink-0'
                              : 'hud-badge shrink-0'
                          }
                        >
                          {item.status}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
