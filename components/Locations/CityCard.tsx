interface Props {
  index: number;
  total: number;
  name: string;
  count: string;
  services: string[];
}

export function CityCard({ index, total, name, count, services }: Props) {
  const num = String(index + 1).padStart(2, '0');
  const tot = String(total).padStart(2, '0');

  return (
    <article className="city-card">
      <div className="city-bar-l" aria-hidden="true" />
      <div className="city-counter">
        {num} / {tot}
      </div>
      <h3 className="city-name f-bebas">{name}</h3>
      <div className="city-count">{count}</div>
      <div className="city-services">{services.join(' · ')}</div>
      <div className="city-bar-w" aria-hidden="true" />
    </article>
  );
}
