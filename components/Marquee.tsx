const ROW1 = [
  'Hyundai',
  'Unilever',
  'Shopee',
  'Telkomsel',
  'BCA',
  'Garuda',
  'Indomie',
];
const ROW2 = ['Tokopedia', 'GoJek', 'Pertamina', 'Samsung', 'Nestle', 'Aqua', 'Indofood'];

function Row({ items, doubled = true }: { items: string[]; doubled?: boolean }) {
  const list = doubled ? [...items, ...items] : items;
  return (
    <>
      {list.map((b, i) => (
        <span className="marquee-item" key={`${b}-${i}`}>
          {b}
          <i className="marquee-dot" aria-hidden="true" />
        </span>
      ))}
    </>
  );
}

export function Marquee() {
  return (
    <section className="marquee" aria-label="Brand kami">
      <div className="marquee-row row1">
        <Row items={ROW1} />
      </div>
      <div className="marquee-row row2">
        <Row items={ROW2} />
      </div>
    </section>
  );
}
