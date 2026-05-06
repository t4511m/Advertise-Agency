'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ProdVis } from './ProdVis';
import type { Product } from './data';

interface Props {
  product: Product;
  index: number;
}

export function ProdCard({ product, index }: Props) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const t = window.setTimeout(() => setVisible(true), index * 100);
            io.disconnect();
            return () => window.clearTimeout(t);
          }
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [index]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rx = ((e.clientY - cy) / rect.height) * -10;
    const ry = ((e.clientX - cx) / rect.width) * 10;
    card.style.transform = `perspective(900px) rotateY(${ry}deg) rotateX(${rx}deg) scale3d(1.02,1.02,1.02)`;
  };

  const handleLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform =
      'perspective(900px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)';
  };

  return (
    <article
      ref={cardRef}
      className={`prod-card ${product.span2 ? 'span2' : ''}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        opacity: visible ? 1 : 0,
        transitionProperty: 'opacity, transform',
        transitionDuration: '0.9s, 0.4s',
        transitionTimingFunction: 'cubic-bezier(0.2,0.8,0.2,1), ease',
      }}
    >
      <ProdVis theme={product.theme} />
      <div className="prod-shimmer" />

      <div className="prod-num f-mono">{product.num}</div>

      <div className="prod-card-inner">
        <div style={{ marginTop: 'auto' }}>
          <h3 className="prod-title">{product.name}</h3>
          <div className="prod-tag">{product.tag}</div>
          <p className="prod-desc">{product.desc}</p>
          <div className="prod-cta">Pelajari Lebih →</div>
        </div>
      </div>
    </article>
  );
}
