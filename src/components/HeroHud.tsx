import {
  ArrowUpRight,
  Building2,
  Calendar,
  ChevronRight,
  GitBranch,
  Terminal,
} from 'lucide-react';
import { TerminalType } from './TerminalType';
import type { CommsProfile, IdentityProfile } from '../types/portfolio';

export interface HeroHudProps {
  identity: IdentityProfile;
  comms: CommsProfile;
}

export function HeroHud({ identity, comms }: HeroHudProps) {
  return (
    <section id="hero" className="scroll-mt-20">
      <div className="hud-window">
        {/* Terminal window header */}
        <div className="hud-window-bar">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 bg-hud-crimson" aria-hidden="true" />
            <Terminal className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
            <span className="text-hud-text">SYS://OPERATOR_IDENTITY</span>
          </div>
          <span className="hud-badge hud-badge-crimson">@{identity.handle}</span>
        </div>

        {/* Hero telemetry body */}
        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="hud-label text-hud-rose">
              <TerminalType text="// OPERATOR TELEMETRY" speed={22} startDelay={80} />
            </span>
            <span className="hud-badge max-w-full">
              <span className="h-1.5 w-1.5 shrink-0 bg-hud-crimson" aria-hidden="true" />
              <span className="min-w-0 whitespace-normal break-words">
                <TerminalType text={identity.status} speed={12} startDelay={220} />
              </span>
            </span>
          </div>

          <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight text-hud-text break-words sm:text-5xl">
            <TerminalType text={identity.name} speed={55} startDelay={260} />
          </h1>

          <p className="mt-2 font-mono text-sm font-medium tracking-wide text-hud-rose break-words sm:text-base">
            <TerminalType text={identity.role} speed={20} startDelay={520} />
          </p>

          {/* Institution & year telemetry strip */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="hud-panel min-w-0 px-4 py-3">
              <div className="hud-label flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
                <span><TerminalType text="INSTITUTION" speed={26} startDelay={700} /></span>
              </div>
              <p className="mt-1 font-mono text-xs font-medium text-hud-text break-words sm:text-sm">
                <TerminalType text={identity.university} speed={14} startDelay={860} />
              </p>
            </div>

            <div className="hud-panel min-w-0 px-4 py-3">
              <div className="hud-label flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
                <span><TerminalType text="COHORT / YEAR" speed={26} startDelay={760} /></span>
              </div>
              <p className="mt-1 font-mono text-xs font-medium text-hud-text break-words sm:text-sm">
                <TerminalType text={identity.year} speed={20} startDelay={940} />
              </p>
            </div>
          </div>

          {/* Concise focus-area pills */}
          {identity.focusAreas.length > 0 && (
            <div className="mt-6">
              <div className="hud-label mb-2.5">
                <TerminalType text="FOCUS VECTORS" speed={24} startDelay={1000} />
              </div>
              <div className="flex flex-wrap gap-2">
                {identity.focusAreas.map((area, i) => (
                  <span key={area} className="hud-badge">
                    <span className="h-1 w-1 bg-hud-crimson" aria-hidden="true" />
                    <span><TerminalType text={area} speed={14} startDelay={1100 + i * 120} /></span>
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="hud-divider my-7" />

          {/* Primary CTA buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center gap-2 border border-hud-crimson bg-hud-crimson px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-hud-text transition-colors hover:border-hud-rose hover:bg-hud-rose focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-hud-rose sm:w-auto"
            >
              <span>VIEW PROJECTS</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="#comms"
              className="inline-flex w-full items-center justify-center gap-2 border border-hud-border bg-hud-canvas px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-hud-text transition-colors hover:border-hud-crimson hover:text-hud-rose focus-visible:border-hud-crimson focus-visible:outline-none sm:w-auto"
            >
              <span>OPEN COMMS</span>
            </a>

            <a
              href={comms.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 border border-hud-border bg-hud-canvas px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-hud-muted transition-colors hover:border-hud-crimson hover:text-hud-text focus-visible:border-hud-crimson focus-visible:outline-none sm:w-auto"
            >
              <GitBranch className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
              <span>GITHUB</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
