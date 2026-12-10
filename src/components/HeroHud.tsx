import {
  ArrowUpRight,
  Building2,
  Calendar,
  ChevronRight,
  GitBranch,
  Terminal,
} from 'lucide-react';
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
            <span className="hud-label text-hud-rose">// OPERATOR TELEMETRY</span>
            <span className="hud-badge">
              <span className="h-1.5 w-1.5 bg-hud-crimson" aria-hidden="true" />
              <span>{identity.status}</span>
            </span>
          </div>

          <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight text-hud-text sm:text-5xl">
            {identity.name}
          </h1>

          <p className="mt-2 font-mono text-sm font-medium tracking-wide text-hud-rose sm:text-base">
            {identity.role}
          </p>

          {/* Institution & year telemetry strip */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="hud-panel px-4 py-3">
              <div className="hud-label flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
                <span>INSTITUTION</span>
              </div>
              <p className="mt-1 font-mono text-xs font-medium text-hud-text sm:text-sm">
                {identity.university}
              </p>
            </div>

            <div className="hud-panel px-4 py-3">
              <div className="hud-label flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
                <span>COHORT / YEAR</span>
              </div>
              <p className="mt-1 font-mono text-xs font-medium text-hud-text sm:text-sm">
                {identity.year}
              </p>
            </div>
          </div>

          {/* Concise focus-area pills */}
          {identity.focusAreas.length > 0 && (
            <div className="mt-6">
              <div className="hud-label mb-2.5">FOCUS VECTORS</div>
              <div className="flex flex-wrap gap-2">
                {identity.focusAreas.map((area) => (
                  <span key={area} className="hud-badge">
                    <span className="h-1 w-1 bg-hud-crimson" aria-hidden="true" />
                    <span>{area}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="hud-divider my-7" />

          {/* Primary CTA buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 border border-hud-crimson bg-hud-crimson px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-hud-text transition-colors hover:border-hud-rose hover:bg-hud-rose focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-hud-rose"
            >
              <span>VIEW PROJECTS</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="#comms"
              className="inline-flex items-center gap-2 border border-hud-border bg-hud-canvas px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-hud-text transition-colors hover:border-hud-crimson hover:text-hud-rose focus-visible:border-hud-crimson focus-visible:outline-none"
            >
              <span>OPEN COMMS</span>
            </a>

            <a
              href={comms.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-hud-border bg-hud-canvas px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-hud-muted transition-colors hover:border-hud-crimson hover:text-hud-text focus-visible:border-hud-crimson focus-visible:outline-none"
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
