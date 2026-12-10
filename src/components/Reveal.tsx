import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

type RevealVariant = 'rise' | 'mask';

export interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  once?: boolean;
  /** Percentage of element visibility required to trigger (0-1). */
  threshold?: number;
  style?: CSSProperties;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'rise',
  once = true,
  threshold = 0.15,
  style,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Respect reduced-motion preference by showing content immediately.
    const reduceMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, threshold]);

  const mergedStyle: CSSProperties = {
    ...style,
    ['--reveal-delay' as string]: `${delay}ms`,
  };

  const variantClass = variant === 'mask' ? 'reveal-mask' : 'reveal-rise';

  return (
    <div
      ref={ref}
      className={`${variantClass} ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={mergedStyle}
    >
      {variant === 'mask' ? <span className="reveal-mask-inner">{children}</span> : children}
    </div>
  );
}
