import { Crosshair, FileText, Shield } from 'lucide-react';
import { TerminalType } from './TerminalType';
import type { IdentityProfile } from '../types/portfolio';

export interface MissionDossierProps {
  identity: IdentityProfile;
}

export function MissionDossier({ identity }: MissionDossierProps) {
  const telemetryFields = [
    { label: 'INSTITUTION', value: identity.university },
    { label: 'COHORT', value: identity.year },
    { label: 'DISCIPLINE', value: identity.role },
    { label: 'CALLSIGN', value: identity.handle },
    { label: 'STATUS', value: identity.status, isAccent: true },
  ];

  return (
    <section id="dossier" aria-labelledby="dossier-heading" className="scroll-mt-20 py-12 sm:py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="h-4 w-0.5 bg-hud-crimson" aria-hidden="true" />
          <h2
            id="dossier-heading"
            className="font-mono text-sm font-semibold tracking-[0.16em] text-hud-text uppercase sm:text-base"
          >
            <TerminalType text="01 // MISSION_DOSSIER" speed={28} />
          </h2>
        </div>
        <span className="hud-label"><TerminalType text="OPERATOR_RECORD :: VERIFIED" speed={18} startDelay={200} /></span>
      </div>

      <div className="hud-window">
        <div className="hud-window-bar">
          <div className="flex items-center gap-2 text-hud-text">
            <FileText className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
            <span><TerminalType text={`DOSSIER://${identity.handle}`} speed={20} startDelay={120} /></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hud-badge hud-badge-crimson">
              <Shield className="h-3 w-3" aria-hidden="true" />
              <TerminalType text="CLEARANCE: ACTIVE" speed={20} startDelay={260} />
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left column: Operator Brief & Focus Areas */}
          <div className="flex flex-col justify-between gap-6 border-b border-hud-border p-5 sm:p-6 lg:col-span-7 lg:border-r lg:border-b-0">
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="hud-label"><TerminalType text="OPERATOR_BRIEF" speed={22} startDelay={120} /></span>
                <span className="font-mono text-[11px] text-hud-muted break-words">
                  <TerminalType text={`SUBJECT: ${identity.name}`} speed={16} startDelay={220} />
                </span>
              </div>
              <p className="text-sm leading-relaxed text-hud-text/90 sm:text-base">
                <TerminalType text={identity.bio} speed={6} startDelay={320} />
              </p>
            </div>

            <div className="space-y-3">
              <div className="hud-divider" />
              <div className="flex items-center gap-2 pt-1">
                <Crosshair className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
                <span className="hud-label"><TerminalType text="ACTIVE_FOCUS_AREAS" speed={20} startDelay={200} /></span>
              </div>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {identity.focusAreas.map((area, index) => (
                  <li
                    key={area}
                    className="flex items-start gap-2.5 border border-hud-border bg-hud-canvas/80 px-3 py-2.5 font-mono text-xs text-hud-text"
                  >
                    <span className="shrink-0 text-hud-crimson">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-snug">
                      <TerminalType text={area} speed={14} startDelay={260 + index * 100} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: Structured Key-Value Telemetry Grid */}
          <div className="p-5 sm:p-6 lg:col-span-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="hud-label"><TerminalType text="TELEMETRY_SPEC" speed={22} startDelay={160} /></span>
              <span className="font-mono text-[11px] text-hud-muted">
                <TerminalType text={`${telemetryFields.length} FIELDS`} speed={24} startDelay={260} />
              </span>
            </div>

            <dl className="hud-grid-frame grid-cols-1">
              {telemetryFields.map((field, index) => (
                <div
                  key={field.label}
                  className="hud-grid-cell flex flex-col gap-1 px-3.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="hud-label shrink-0">
                    <TerminalType text={field.label} speed={20} startDelay={220 + index * 80} />
                  </dt>
                  <dd
                    className={
                      field.isAccent
                        ? 'min-w-0 break-words font-mono text-xs font-medium text-hud-rose sm:text-right'
                        : 'min-w-0 break-words text-sm font-medium text-hud-text sm:text-right'
                    }
                  >
                    <TerminalType text={field.value} speed={12} startDelay={280 + index * 80} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
