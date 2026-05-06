'use client';

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

type RevealTag = 'div' | 'span' | 'section' | 'h1' | 'h2' | 'h3' | 'p';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: RevealTag;
  style?: CSSProperties;
}

export function Reveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
  style,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setOn(true);
      return;
    }

    let timeout: number | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            timeout = window.setTimeout(() => setOn(true), delay);
            io.disconnect();
            return;
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timeout !== undefined) window.clearTimeout(timeout);
    };
  }, [delay]);

  return createElement(
    as,
    {
      ref,
      className: `rv ${on ? 'on' : ''} ${className}`.trim(),
      style,
    },
    children,
  );
}
