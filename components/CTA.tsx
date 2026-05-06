import { Reveal } from './ui/Reveal';
import { Button } from './ui/Button';

export function CTA() {
  return (
    <section className="cta-section" id="news" aria-label="Mulai kampanye">
      <div className="cta-orbit o1" aria-hidden="true" />
      <div className="cta-orbit o2" aria-hidden="true" />
      <div className="cta-orbit o3" aria-hidden="true" />

      <div className="cta-ghost" aria-hidden="true">
        MEDIA
      </div>

      <div className="cta-content">
        <Reveal>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Mulai Kampanye Anda
          </span>
        </Reveal>
        <Reveal delay={120}>
          <h2
            className="f-bebas"
            style={{
              fontSize: 'clamp(72px, 12vw, 138px)',
              lineHeight: 0.92,
              letterSpacing: '0.02em',
              marginTop: 28,
              textTransform: 'uppercase',
            }}
          >
            Siap Mendominasi
            <br />
            <span style={{ color: 'var(--red)' }}>Jalanan?</span>
          </h2>
        </Reveal>
        <Reveal delay={220}>
          <p
            className="f-dm"
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: 'var(--w30)',
              maxWidth: 480,
              margin: '32px auto 0',
            }}
          >
            Konsultasikan kebutuhan kampanye Anda dengan tim ahli kami. Dapatkan
            rekomendasi lokasi terbaik dan strategi OOH yang terukur.
          </p>
        </Reveal>
        <Reveal delay={320}>
          <div
            style={{
              display: 'flex',
              gap: 16,
              flexWrap: 'wrap',
              justifyContent: 'center',
              marginTop: 40,
            }}
          >
            <Button variant="fire" ripple>
              Konsultasi Gratis
            </Button>
            <Button variant="ghost-w">💬 WhatsApp Kami</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
