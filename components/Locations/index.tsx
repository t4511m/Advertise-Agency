import { Reveal } from '../ui/Reveal';
import { CityCard } from './CityCard';
import { MapSVG } from './MapSVG';

const CITIES = [
  { name: 'Jakarta', count: '200+ lokasi', services: ['Billboard', 'Videotron', 'Megatron'] },
  { name: 'Surabaya', count: '180+ lokasi', services: ['Billboard', 'Neonbox', 'Neon Sign'] },
  { name: 'Bandung', count: '80+ lokasi', services: ['Billboard', 'Pedestrian'] },
  { name: 'Denpasar', count: '60+ lokasi', services: ['Billboard', 'Videotron'] },
  { name: 'Medan', count: '70+ lokasi', services: ['Billboard', 'Neonbox'] },
  { name: 'Makassar', count: '50+ lokasi', services: ['Billboard', 'LED'] },
];

export function Locations() {
  return (
    <section className="section sec-paper" id="lokasi" aria-label="Lokasi">
      <div style={{ marginBottom: 64 }}>
        <Reveal>
          <span className="eyebrow">Jangkauan Kami</span>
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
              maxWidth: 880,
              color: 'var(--ink)',
            }}
          >
            Kami Ada Di
            <br />
            Mana Pun Anda
            <br />
            <em style={{ color: 'var(--red)', fontStyle: 'italic' }}>Butuhkan.</em>
          </h2>
        </Reveal>
      </div>

      <div className="cities-grid">
        {CITIES.map((c, i) => (
          <CityCard
            key={c.name}
            index={i}
            total={CITIES.length}
            name={c.name}
            count={c.count}
            services={c.services}
          />
        ))}
      </div>

      <Reveal delay={200}>
        <MapSVG />
      </Reveal>
    </section>
  );
}
