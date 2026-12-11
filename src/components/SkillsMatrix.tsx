import { Cpu, Layers } from 'lucide-react';
import { TerminalType } from './TerminalType';
import type { SkillGroup } from '../types/portfolio';

export interface SkillsMatrixProps {
  skills: SkillGroup[];
}

export function SkillsMatrix({ skills }: SkillsMatrixProps) {
  const totalSkills = skills.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-20 py-12 sm:py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="h-4 w-0.5 bg-hud-crimson" aria-hidden="true" />
          <h2
            id="skills-heading"
            className="font-mono text-sm font-semibold tracking-[0.16em] text-hud-text uppercase sm:text-base"
          >
            <TerminalType text="02 // ARSENAL_&_TECH_MATRIX" speed={24} />
          </h2>
        </div>
        <span className="hud-label">
          <TerminalType text={`${skills.length} MODULES // ${totalSkills} CAPABILITIES`} speed={18} startDelay={180} />
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {skills.map((group, groupIndex) => (
          <article key={group.id} className="hud-window flex h-full flex-col">
            <div className="hud-window-bar">
              <div className="flex min-w-0 items-center gap-2 text-hud-text">
                <Cpu className="h-3.5 w-3.5 shrink-0 text-hud-crimson" aria-hidden="true" />
                <span className="truncate">
                  <TerminalType text={group.code ?? group.id.toUpperCase()} speed={18} startDelay={100 + groupIndex * 80} />
                </span>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-hud-muted">
                <TerminalType text={`[${String(group.items.length).padStart(2, '0')}]`} speed={30} startDelay={160 + groupIndex * 80} />
              </span>
            </div>

            <div className="border-b border-hud-border bg-hud-surface px-4 py-3">
              <div className="flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-hud-muted" aria-hidden="true" />
                <h3 className="font-mono text-xs font-semibold tracking-[0.12em] text-hud-text uppercase">
                  <TerminalType text={group.category} speed={16} startDelay={180 + groupIndex * 80} />
                </h3>
              </div>
            </div>

            <div className="flex-1 p-4">
              <ul className="hud-grid-frame grid-cols-1">
                {group.items.map((item, itemIndex) => {
                  const isCore = item.status.trim().toUpperCase() === 'CORE';
                  const base = 220 + groupIndex * 80 + itemIndex * 45;
                  return (
                    <li
                      key={`${group.id}-${item.name}`}
                      className="hud-grid-cell flex items-center justify-between gap-3 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-hud-text">
                          <TerminalType text={item.name} speed={18} startDelay={base} />
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] tracking-[0.08em] text-hud-muted uppercase">
                          <TerminalType text={item.tag} speed={16} startDelay={base + 60} />
                        </div>
                      </div>

                      <span className={isCore ? 'hud-badge hud-badge-crimson shrink-0' : 'hud-badge shrink-0'}>
                        <TerminalType text={item.status} speed={20} startDelay={base + 100} />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
