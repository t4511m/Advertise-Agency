import { NetCanvas } from './NetCanvas';
import { HeroContent } from './HeroContent';

export function Hero() {
  return (
    <section className="hero" aria-label="Hero">
      {/* z:1 — particle network */}
      <NetCanvas />

      {/* z:2 — gradient blobs */}
      <div className="hero-blobs" aria-hidden="true">
        <div className="blob blob-red" />
        <div className="blob blob-gold" />
      </div>

      {/* z:3 — grid overlay (background image set in CSS) */}
      <div className="hero-grid" aria-hidden="true" />

      {/* z:4 — scan lines */}
      <div className="hero-scan" aria-hidden="true">
        <div className="scan-h" />
        <div className="scan-v" />
      </div>

      {/* z:5 — vignette */}
      <div className="hero-vignette" aria-hidden="true" />

      {/* z:6 — film grain noise (SVG turbulence) */}
      <svg
        className="hero-noise"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <filter id="hero-noise-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-noise-filter)" />
      </svg>

      {/* z:7 — ghost OOH text */}
      <div className="hero-ghost" aria-hidden="true">
        OOH
      </div>

      {/* z:10 — top-left badge */}
      <div
        className="f-mono hero-corner-tl"
        style={{
          position: 'absolute',
          top: 32,
          left: 56,
          zIndex: 10,
          fontSize: 9,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'var(--w60)',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          animation: 'KfadeIn 1s 1.8s both',
        }}
      >
        <span>PT. Warna Warni Media</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <i
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#2cd068',
              animation: 'Kblink 1.4s ease-in-out infinite',
              display: 'inline-block',
            }}
          />
          Aktif · 6 Kota
        </span>
      </div>

      {/* z:10 — top-right EST badge */}
      <div
        className="hero-corner-tr"
        style={{
          position: 'absolute',
          top: 32,
          right: 56,
          zIndex: 10,
          border: '1px solid var(--w10)',
          padding: '12px 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: 4,
          animation: 'KfadeIn 1s 1.6s both',
        }}
      >
        <span
          className="f-mono"
          style={{
            fontSize: 9,
            letterSpacing: '0.28em',
            color: 'var(--w30)',
          }}
        >
          EST.
        </span>
        <span
          className="f-bebas"
          style={{
            fontSize: 44,
            lineHeight: 1,
            letterSpacing: '0.04em',
            color: 'rgba(255,255,255,0.62)',
          }}
        >
          1975
        </span>
      </div>

      {/* z:10 — main content */}
      <HeroContent />

      {/* z:10 — scroll hint bottom-right */}
      <div
        className="f-mono hero-scroll-hint"
        style={{
          position: 'absolute',
          right: 56,
          bottom: 32,
          zIndex: 10,
          fontSize: 9,
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: 'var(--w60)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          animation: 'Kfloat 3s ease-in-out infinite',
        }}
      >
        <span
          style={{
            display: 'block',
            width: 1,
            height: 36,
            background: 'var(--w30)',
          }}
        />
        Scroll
      </div>
    </section>
  );
}
