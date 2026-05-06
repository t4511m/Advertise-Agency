'use client';

import { Button } from '../ui/Button';

export function HeroContent() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 10,
        padding: '0 56px 88px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}
    >
      <div className="hero-eyebrow" style={{ animation: 'KfadeUp 0.9s 0.5s both' }}>
        <span className="eyebrow">Out-of-Home Advertising · Sejak 1975</span>
      </div>

      <h1
        className="f-bebas hero-h1"
        style={{
          fontSize: 'clamp(76px, 13vw, 168px)',
          lineHeight: 0.88,
          letterSpacing: '2px',
          margin: '32px 0 0',
          textTransform: 'uppercase',
        }}
      >
        <span
          className="hero-line"
          style={{ display: 'block', animation: 'KfadeUp 0.9s 0.7s both' }}
        >
          Make Your
        </span>
        <span
          className="hero-line"
          style={{ display: 'block', animation: 'KfadeUp 0.9s 0.84s both' }}
        >
          <span className="glitch" data-text="Brand">
            Brand
          </span>{' '}
          <span className="outline-text">Impossible</span>
        </span>
        <span
          className="hero-line"
          style={{ display: 'block', animation: 'KfadeUp 0.9s 0.92s both' }}
        >
          to Ignore.
        </span>
      </h1>

      <p
        className="f-dm"
        style={{
          fontSize: 16,
          lineHeight: 1.6,
          color: 'var(--w60)',
          maxWidth: 540,
          marginTop: 32,
          animation: 'KfadeUp 0.9s 1s both',
        }}
      >
        Indonesia&apos;s premier Out-of-Home advertising network. Billboard, Videotron, dan
        Neonbox di lokasi paling strategis — menjangkau jutaan mata setiap hari di 6 kota
        besar.
      </p>

      <div
        style={{
          display: 'flex',
          gap: 16,
          marginTop: 36,
          flexWrap: 'wrap',
          animation: 'KfadeUp 0.9s 1.2s both',
        }}
      >
        <Button variant="fire" ripple>
          Konsultasi Gratis
        </Button>
        <Button variant="wire">Lihat Lokasi →</Button>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          div {
            padding-left: 24px !important;
            padding-right: 24px !important;
          }
          .hero-h1 {
            font-size: clamp(56px, 14vw, 96px) !important;
          }
        }
      `}</style>
    </div>
  );
}
