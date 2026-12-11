import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Globe,
  Mail,
  Radio,
  Share2,
  Terminal,
} from 'lucide-react';
import { TerminalType } from './TerminalType';
import type { CommsProfile } from '../types/portfolio';

export interface CommsChannelProps {
  comms: CommsProfile;
  ownerName: string;
}

function renderPlatformIcon(platform?: string) {
  switch (platform?.toLowerCase()) {
    case 'github':
      return <Code2 className="h-4 w-4 text-hud-crimson" aria-hidden="true" />;
    case 'mail':
    case 'email':
      return <Mail className="h-4 w-4 text-hud-crimson" aria-hidden="true" />;
    case 'linkedin':
      return <Share2 className="h-4 w-4 text-hud-crimson" aria-hidden="true" />;
    default:
      return <Globe className="h-4 w-4 text-hud-crimson" aria-hidden="true" />;
  }
}

export function CommsChannel({ comms, ownerName }: CommsChannelProps) {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(comms.email);
      setCopied(true);
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        resetTimerRef.current = null;
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="comms" aria-labelledby="comms-heading" className="scroll-mt-20 py-12 sm:py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="h-4 w-0.5 bg-hud-crimson" aria-hidden="true" />
          <h2
            id="comms-heading"
            className="font-mono text-sm font-semibold tracking-[0.16em] text-hud-text uppercase sm:text-base"
          >
            <TerminalType text="04 // COMMS_CHANNEL" speed={26} />
          </h2>
        </div>
        <span className="hud-label">
          <TerminalType text={`DIRECT_UPLINK :: ${ownerName.toUpperCase()}`} speed={16} startDelay={160} />
        </span>
      </div>

      <div className="hud-window">
        <div className="hud-window-bar">
          <div className="flex items-center gap-2 text-hud-text">
            <Radio className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
            <span><TerminalType text={`COMMS://${comms.githubHandle}`} speed={18} startDelay={120} /></span>
          </div>
          <span className="hud-badge hud-badge-crimson">
            <TerminalType text="SIGNAL: ONLINE" speed={22} startDelay={220} />
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 border-b border-hud-border p-5 sm:p-6 lg:col-span-6 lg:border-r lg:border-b-0">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="hud-label"><TerminalType text="PRIMARY_DISPATCH // EMAIL" speed={18} startDelay={120} /></span>
                <span className="font-mono text-[11px] text-hud-muted"><TerminalType text="DIRECT_ONLY" speed={24} startDelay={220} /></span>
              </div>
              <p className="text-sm leading-relaxed text-hud-muted">
                <TerminalType
                  text={`Reach ${ownerName} directly via email or verified external channels. Copy the address below or launch your mail client.`}
                  speed={6}
                  startDelay={260}
                />
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex flex-col gap-3 border border-hud-border bg-hud-canvas px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-hud-crimson" aria-hidden="true" />
                  <span className="min-w-0 break-all font-mono text-xs text-hud-text sm:text-sm">
                    <TerminalType text={comms.email} speed={10} startDelay={320} />
                  </span>
                </div>
                <span className="sr-only" aria-live="polite">
                  {copied ? 'Email address copied to clipboard' : ''}
                </span>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={
                    copied
                      ? 'inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-hud-crimson bg-hud-crimson/15 px-3.5 py-2 font-mono text-xs font-medium tracking-[0.12em] text-hud-rose uppercase sm:w-auto'
                      : 'inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-hud-border bg-hud-canvas px-3.5 py-2 font-mono text-xs font-medium tracking-[0.12em] text-hud-text uppercase hover:border-hud-crimson hover:text-hud-rose sm:w-auto'
                  }
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      COPIED
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-hud-crimson" aria-hidden="true" />
                      COPY EMAIL
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${comms.email}`}
                  className="inline-flex w-full items-center justify-center gap-2 border border-hud-border bg-hud-surface px-3.5 py-2 font-mono text-xs font-medium tracking-[0.12em] text-hud-text uppercase hover:border-hud-muted sm:w-auto"
                >
                  <Terminal className="h-3.5 w-3.5 text-hud-muted" aria-hidden="true" />
                  MAILTO
                  <ArrowUpRight className="h-3.5 w-3.5 text-hud-muted" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="hud-label"><TerminalType text="EXTERNAL_NODES" speed={20} startDelay={160} /></span>
              <span className="font-mono text-[11px] text-hud-muted">
                <TerminalType text={`${String(comms.socials.length).padStart(2, '0')} CHANNELS`} speed={18} startDelay={240} />
              </span>
            </div>

            <div className="hud-grid-frame grid-cols-1">
              {comms.socials.map((social, index) => {
                const isExternal = /^https?:\/\//i.test(social.url);
                return (
                  <a
                    key={`${social.label}-${social.url}`}
                    href={social.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="hud-grid-cell group flex items-center justify-between gap-4 px-4 py-3.5 hover:bg-hud-canvas/90"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-hud-border bg-hud-canvas group-hover:border-hud-crimson">
                        {renderPlatformIcon(social.platform)}
                      </div>
                      <div className="min-w-0">
                        <div className="hud-label">
                          <TerminalType text={social.label} speed={18} startDelay={260 + index * 100} />
                        </div>
                        <div className="mt-0.5 truncate font-mono text-xs font-medium text-hud-text sm:text-sm">
                          <TerminalType text={social.handle} speed={10} startDelay={320 + index * 100} />
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] text-hud-muted uppercase group-hover:text-hud-rose">
                      <span>OPEN</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
