import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { ProdCard } from './ProdCard';
import { PRODUCTS } from './data';

export function Products() {
  return (
    <section className="section sec-ink2" id="produk" aria-label="Produk">
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 32,
          marginBottom: 64,
        }}
      >
        <div>
          <Reveal>
            <span className="eyebrow">Media Kami</span>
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
                maxWidth: 800,
              }}
            >
              Setiap Format.
              <br />
              Setiap{' '}
              <em
                style={{
                  color: 'var(--red)',
                  fontStyle: 'italic',
                }}
              >
                Dampak.
              </em>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={220}>
          <Button variant="wire">Lihat Semua →</Button>
        </Reveal>
      </div>

      <div className="products-grid">
        {PRODUCTS.map((p, i) => (
          <ProdCard key={p.name} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}
