import { Analytics } from '@vercel/analytics/react';
import { ArrowUp, Terminal } from 'lucide-react';
import { CommsChannel } from './components/CommsChannel';
import { HeroHud } from './components/HeroHud';
import { HudNavbar } from './components/HudNavbar';
import { MissionDossier } from './components/MissionDossier';
import { ProjectsGrid } from './components/ProjectsGrid';
import { SkillsMatrix } from './components/SkillsMatrix';
import { portfolioData } from './data/portfolio';

export function App() {
  const { identity, skills, projects, comms } = portfolioData;

  return (
    <div className="hud-grid-bg flex min-h-screen flex-col text-hud-text font-sans antialiased">
      <Analytics />
      <HudNavbar handle={identity.handle} status={identity.status} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 pb-8 sm:px-6 sm:pt-12 sm:pb-12 lg:px-8">
        <div className="pb-12 sm:pb-16">
          <HeroHud identity={identity} comms={comms} />
        </div>

        <div className="hud-divider" aria-hidden="true" />
        <MissionDossier identity={identity} />

        <div className="hud-divider" aria-hidden="true" />
        <SkillsMatrix skills={skills} />

        <div className="hud-divider" aria-hidden="true" />
        <ProjectsGrid projects={projects} />

        <div className="hud-divider" aria-hidden="true" />
        <CommsChannel comms={comms} ownerName={identity.name} />
      </main>

      <footer className="border-t border-hud-border bg-hud-canvas/95">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-hud-muted">
            <span className="h-2 w-2 bg-hud-crimson" aria-hidden="true" />
            <Terminal className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
            <span className="text-hud-text">{identity.name}</span>
            <span className="text-hud-border">//</span>
            <span>@{comms.githubHandle}</span>
            <span className="text-hud-border">//</span>
            <span className="uppercase tracking-[0.12em]">
              {identity.university}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <span className="hud-label">EOF // TELEMETRY_STATIC_HUD</span>
            <a
              href="#hero"
              className="hud-badge transition-colors hover:border-hud-crimson hover:text-hud-rose focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-hud-crimson"
            >
              <span>TOP</span>
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
