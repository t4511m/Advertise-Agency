import { Reveal } from './ui/Reveal';

const CAPS = [
  {
    icon: '📍',
    title: 'Lokasi Premium',
    desc: 'Titik strategis di persimpangan utama, jalan tol, dan pusat kota dengan trafik tertinggi.',
  },
  {
    icon: '📊',
    title: 'STAR Analytics',
    desc: 'Smart Traffic Analytic Reporting — laporan impresi dan reach yang transparan dan terukur.',
  },
  {
    icon: '⚡',
    title: 'LED Optimization',
    desc: 'Eco-friendly lighting dengan monitoring CCTV 24/7 dan efisiensi daya teroptimasi.',
  },
  {
    icon: '🤖',
    title: 'AI Recommendation',
    desc: 'AI-powered location matching — saran lokasi terbaik berdasarkan target audience kampanye Anda.',
  },
];

export function Capabilities() {
  return (
    <section className="section sec-ink2" id="solusi" aria-label="Keunggulan">
      <div style={{ marginBottom: 64 }}>
        <Reveal>
          <span className="eyebrow">Keunggulan Kami</span>
        </Reveal>
        <Reveal delay={120}>
          <h2
            className="f-fraunces"
            style={{
              fontSize: 'clamp(40px, 5.5vw, 76px)',
              lineHeight: 1.05,
              marginTop: 24,
              fontWeight: 900,
              letterSpacing: '-0.02em',
              maxWidth: 900,
            }}
          >
            Lebih dari Sekedar
            <br />
            <em style={{ color: 'var(--red)', fontStyle: 'italic' }}>Papan Iklan.</em>
          </h2>
        </Reveal>
      </div>

      <div className="cap-grid">
        {CAPS.map((c) => (
          <div key={c.title} className="cap-card">
            <div className="cap-top" aria-hidden="true" />
            <div className="cap-icon" aria-hidden="true">
              {c.icon}
            </div>
            <h3 className="cap-title">{c.title}</h3>
            <p className="cap-desc">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
