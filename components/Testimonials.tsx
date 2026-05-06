import { Reveal } from './ui/Reveal';

const TESTS = [
  {
    quote:
      'Warna Warni adalah mitra OOH terpercaya kami selama 10 tahun. Eksekusi yang konsisten dan jangkauan jaringan mereka tidak tertandingi.',
    name: 'Budi Santoso',
    role: 'CMO Retail Group Indonesia',
  },
  {
    quote:
      'Coverage mereka di Jakarta luar biasa. Kampanye kami mencapai jutaan impresi setiap bulan dengan dampak brand yang nyata.',
    name: 'Sari Dewi',
    role: 'Brand Manager FMCG',
  },
  {
    quote:
      'Tim profesional dan responsif. Lokasi premium yang direkomendasikan sangat tepat dengan target audience kami.',
    name: 'Ahmad Fauzi',
    role: 'Marketing Director Telco',
  },
];

export function Testimonials() {
  return (
    <section className="section" id="tentang" aria-label="Testimoni">
      <div style={{ marginBottom: 64 }}>
        <Reveal>
          <span className="eyebrow">Kata Klien</span>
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
            Apa Kata
            <br />
            Mereka Tentang
            <br />
            <em style={{ color: 'var(--red)', fontStyle: 'italic' }}>Kami.</em>
          </h2>
        </Reveal>
      </div>

      <div className="test-grid">
        {TESTS.map((t) => (
          <article key={t.name} className="test-card">
            <div className="test-quote f-bebas" aria-hidden="true">
              &ldquo;
            </div>
            <p className="test-text">&ldquo;{t.quote}&rdquo;</p>
            <div className="test-sep" aria-hidden="true" />
            <div className="test-name">{t.name}</div>
            <div className="test-role">{t.role}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
