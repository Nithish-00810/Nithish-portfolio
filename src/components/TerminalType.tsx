import { useEffect, useRef, useState } from 'react';

export interface TerminalTypeProps {
  text: string;
  className?: string;
  /** ms per character when typing */
  speed?: number;
  /** delay before typing starts (ms) */
  startDelay?: number;
  /** show block cursor */
  cursor?: boolean;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'div' | 'dt' | 'dd' | 'li';
}

export function TerminalType({
  text,
  className = '',
  speed = 28,
  startDelay = 0,
  cursor = true,
  as: Tag = 'span',
}: TerminalTypeProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  const countRef = useRef(0);
  const dirRef = useRef<1 | -1>(1);
  const timerRef = useRef<number | null>(null);
  const delayRef = useRef<number | null>(null);
  const startedRef = useRef(false);
  const hasCompletedOnceRef = useRef(false);
  const lastScrollYRef = useRef(typeof window !== 'undefined' ? window.scrollY : 0);
  const scrollDirRef = useRef<'up' | 'down'>('down');

  useEffect(() => {
    countRef.current = count;
  }, [count]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      setCount(text.length);
      setStarted(true);
      startedRef.current = true;
      return;
    }

    const clearTimers = () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (delayRef.current) {
        window.clearTimeout(delayRef.current);
        delayRef.current = null;
      }
    };

    const run = (direction: 1 | -1) => {
      clearTimers();
      dirRef.current = direction;

      const tick = () => {
        timerRef.current = window.setInterval(() => {
          const next = countRef.current + dirRef.current;

          if (dirRef.current === 1 && next >= text.length) {
            clearTimers();
            countRef.current = text.length;
            setCount(text.length);
            hasCompletedOnceRef.current = true;
            return;
          }

          if (dirRef.current === -1 && next <= 0) {
            clearTimers();
            countRef.current = 0;
            setCount(0);
            return;
          }

          countRef.current = next;
          setCount(next);
        }, speed);
      };

      // Only delay the very first type-in from empty.
      if (direction === 1 && countRef.current === 0 && !hasCompletedOnceRef.current && startDelay > 0) {
        delayRef.current = window.setTimeout(tick, startDelay);
      } else {
        tick();
      }
    };

    const onScroll = () => {
      const y = window.scrollY;
      if (y < lastScrollYRef.current) scrollDirRef.current = 'up';
      else if (y > lastScrollYRef.current) scrollDirRef.current = 'down';
      lastScrollYRef.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!startedRef.current) {
              startedRef.current = true;
              setStarted(true);
            }
            // Type in when entering viewport.
            if (countRef.current < text.length) {
              if (scrollDirRef.current === 'up') {
                // Scrolling up: reveal instantly (no animation).
                if (timerRef.current) {
                  window.clearInterval(timerRef.current);
                  timerRef.current = null;
                }
                if (delayRef.current) {
                  window.clearTimeout(delayRef.current);
                  delayRef.current = null;
                }
                countRef.current = text.length;
                setCount(text.length);
                hasCompletedOnceRef.current = true;
              } else {
                // Scrolling down / initial load: terminal typing animation.
                run(1);
              }
            }
          } else if (startedRef.current) {
            // Untype only when scrolling down; keep text visible when scrolling up.
            if (scrollDirRef.current !== 'up' && countRef.current > 0) {
              run(-1);
            }
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    );

    observer.observe(node);
    return () => {
      clearTimers();
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [text, speed, startDelay]);

  // Keep displayed count in sync when text changes.
  useEffect(() => {
    if (countRef.current > text.length) {
      countRef.current = text.length;
      setCount(text.length);
    }
  }, [text]);

  const typed = text.slice(0, Math.max(0, Math.min(count, text.length)));
  const cursorVisible = cursor && started && count < text.length;

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      <span className="terminal-type-grid" aria-hidden="true">
        <span className="terminal-type-sizer">{text}</span>
        <span className="terminal-type-text">
          {typed}
          {cursorVisible && <span className="terminal-cursor" />}
        </span>
      </span>
    </Tag>
  );
}
