import { Counter } from './ui/Counter';

const STATS: Array<{ end: number; suffix: string; label: string; sub: string }> = [
  { end: 50, suffix: '+', label: 'Tahun Pengalaman', sub: 'Years' },
  { end: 6, suffix: '', label: 'Kota Besar', sub: 'Cities' },
  { end: 1000, suffix: '+', label: 'Titik Strategis', sub: 'Locations' },
  { end: 500, suffix: '+', label: 'Brand Dipercaya', sub: 'Brands' },
];

export function Stats() {
  return (
    <section className="stats" aria-label="Stats">
      {STATS.map((s) => (
        <div key={s.label} className="stat">
          <Counter end={s.end} suffix={s.suffix} />
          <div className="stat-label">{s.label}</div>
          <div className="stat-bar" aria-hidden="true" />
        </div>
      ))}
    </section>
  );
}
