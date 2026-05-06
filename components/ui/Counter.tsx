'use client';

import { useEffect, useRef, useState } from 'react';

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

export function Counter({ end, suffix = '', duration = 1820 }: CounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [val, setVal] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            const totalSteps = 70;
            const interval = duration / totalSteps;
            let step = 0;
            const id = window.setInterval(() => {
              step++;
              const t = step / totalSteps;
              const eased = 1 - Math.pow(1 - t, 3);
              setVal(Math.floor(end * eased));
              if (step >= totalSteps) {
                window.clearInterval(id);
                setVal(end);
              }
            }, interval);
            io.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref} className="stat-num">
      {val}
      <span style={{ color: 'var(--red)' }}>{suffix}</span>
    </span>
  );
}
