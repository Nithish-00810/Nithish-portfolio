import { useState } from 'react';
import { Menu, Shield, X } from 'lucide-react';

export interface HudNavbarProps {
  handle: string;
  status: string;
}

const NAV_ITEMS = [
  { code: '01', label: 'DOSSIER', href: '#dossier' },
  { code: '02', label: 'SKILLS', href: '#skills' },
  { code: '03', label: 'PROJECTS', href: '#projects' },
  { code: '04', label: 'COMMS', href: '#comms' },
] as const;

export function HudNavbar({ handle, status }: HudNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hud-border bg-hud-canvas/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between gap-4">
          {/* Operator callsign and static status indicator */}
          <div className="flex min-w-0 items-center gap-3">
            <a
              href="#hero"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-w-0 shrink-0 items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-hud-text transition-colors hover:text-hud-rose focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-hud-crimson"
            >
              <Shield className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
              <span>{handle}</span>
            </a>

            <span className="hidden h-4 w-px bg-hud-border sm:inline-block" aria-hidden="true" />

            <div
              className="hidden min-w-0 items-center gap-2 sm:inline-flex"
              title={status}
            >
              <span
                className="h-1.5 w-1.5 shrink-0 bg-hud-crimson"
                aria-hidden="true"
              />
              <span className="max-w-[220px] truncate font-mono text-[11px] uppercase tracking-[0.12em] text-hud-muted lg:max-w-[340px]">
                {status}
              </span>
            </div>
          </div>

          {/* Desktop jump links */}
          <nav
            aria-label="Primary HUD navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 border border-transparent px-2.5 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-hud-muted transition-colors hover:border-hud-border hover:bg-hud-surface hover:text-hud-text focus-visible:border-hud-crimson focus-visible:text-hud-text focus-visible:outline-none"
              >
                <span className="text-hud-crimson">[{item.code}]</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Mobile collapse toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="hud-mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center gap-1.5 border border-hud-border bg-hud-surface px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-hud-text transition-colors hover:border-hud-crimson focus-visible:border-hud-crimson focus-visible:outline-none md:hidden"
          >
            {mobileOpen ? (
              <X className="h-3.5 w-3.5 text-hud-rose" aria-hidden="true" />
            ) : (
              <Menu className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
            )}
            <span>MENU</span>
          </button>
        </div>

        {/* Collapsible mobile navigation */}
        {mobileOpen && (
          <nav
            id="hud-mobile-nav"
            aria-label="Mobile HUD navigation"
            className="border-t border-hud-border py-3 md:hidden"
          >
            <div className="hud-panel mb-2.5 flex items-center gap-2 px-3 py-2 sm:hidden">
              <span className="h-1.5 w-1.5 shrink-0 bg-hud-crimson" aria-hidden="true" />
              <span className="truncate font-mono text-[11px] uppercase tracking-[0.1em] text-hud-muted">
                {status}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="hud-panel flex items-center gap-1.5 px-3 py-2 font-mono text-xs uppercase tracking-[0.1em] text-hud-text transition-colors hover:border-hud-crimson hover:text-hud-rose focus-visible:border-hud-crimson focus-visible:outline-none"
                >
                  <span className="text-hud-crimson">[{item.code}]</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
