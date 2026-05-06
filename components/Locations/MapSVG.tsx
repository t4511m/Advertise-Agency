'use client';

import { useState } from 'react';

interface Dot {
  id: string;
  name: string;
  x: number;
  y: number;
}

const DOTS: Dot[] = [
  { id: 'medan', name: 'Medan', x: 120, y: 120 },
  { id: 'pekanbaru', name: 'Pekanbaru', x: 200, y: 175 },
  { id: 'palembang', name: 'Palembang', x: 320, y: 240 },
  { id: 'jakarta', name: 'Jakarta', x: 405, y: 305 },
  { id: 'bandung', name: 'Bandung', x: 460, y: 320 },
  { id: 'surabaya', name: 'Surabaya', x: 595, y: 320 },
  { id: 'denpasar', name: 'Denpasar', x: 700, y: 360 },
  { id: 'makassar', name: 'Makassar', x: 800, y: 320 },
];

const LINKS: Array<[string, string]> = [
  ['medan', 'pekanbaru'],
  ['pekanbaru', 'palembang'],
  ['palembang', 'jakarta'],
  ['jakarta', 'bandung'],
  ['bandung', 'surabaya'],
  ['surabaya', 'denpasar'],
  ['surabaya', 'makassar'],
  ['denpasar', 'makassar'],
];

export function MapSVG() {
  const [active, setActive] = useState<string | null>('jakarta');

  const findDot = (id: string) => DOTS.find((d) => d.id === id);

  return (
    <div className="map-wrap" style={{ aspectRatio: '16 / 7' }}>
      <div className="map-grid" />

      <svg
        viewBox="0 0 960 420"
        preserveAspectRatio="xMidYMid meet"
        width="100%"
        height="100%"
        style={{ display: 'block' }}
        aria-label="Peta jaringan Indonesia"
      >
        {/* Indonesia silhouette as 4 ellipses (low opacity) */}
        <g
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        >
          <ellipse cx="220" cy="190" rx="200" ry="70" transform="rotate(-12 220 190)" />
          <ellipse cx="500" cy="320" rx="220" ry="38" />
          <ellipse cx="730" cy="350" rx="120" ry="34" />
          <ellipse cx="820" cy="290" rx="80" ry="42" />
        </g>

        {/* Animated dashed connection lines */}
        <g
          stroke="rgba(232,50,10,0.55)"
          strokeWidth="1"
          fill="none"
          strokeDasharray="4 4"
        >
          {LINKS.map(([a, b], i) => {
            const da = findDot(a);
            const db = findDot(b);
            if (!da || !db) return null;
            return (
              <line
                key={`${a}-${b}`}
                x1={da.x}
                y1={da.y}
                x2={db.x}
                y2={db.y}
                style={{
                  strokeDashoffset: 400,
                  animation: `Kdash 3.4s ${i * 0.18}s ease-out forwards`,
                }}
              />
            );
          })}
        </g>

        {/* City dots */}
        {DOTS.map((d) => {
          const isActive = active === d.id;
          return (
            <g
              key={d.id}
              style={{ cursor: 'pointer' }}
              onClick={() => setActive((cur) => (cur === d.id ? null : d.id))}
            >
              {/* outer expanding ring */}
              <circle
                cx={d.x}
                cy={d.y}
                r={isActive ? 16 : 8}
                fill="none"
                stroke="rgba(232,50,10,0.55)"
                strokeWidth="1"
                style={{ transition: 'r 0.5s ease' }}
              />
              {/* core dot */}
              <circle
                cx={d.x}
                cy={d.y}
                r="3.2"
                fill={isActive ? '#FF5A35' : '#E8320A'}
              />
              {/* pulsing inner */}
              <circle
                cx={d.x}
                cy={d.y}
                r="3.2"
                fill="rgba(232,50,10,0.6)"
                style={{
                  transformOrigin: `${d.x}px ${d.y}px`,
                  animation: `Kpulse 2.4s ${(d.x / 80) % 2}s ease-out infinite`,
                }}
              />
              <text
                x={d.x + 14}
                y={d.y + 4}
                fontFamily="var(--font-mono), monospace"
                fontSize="10"
                letterSpacing="0.2em"
                fill={isActive ? '#FF5A35' : 'rgba(255,255,255,0.7)'}
                style={{ transition: 'fill 0.3s ease' }}
              >
                {d.name.toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="map-watermark">INDONESIA</div>
      <div className="map-status">
        <i className="blink" />
        Live Network · 1,000+ Sites
      </div>
    </div>
  );
}
