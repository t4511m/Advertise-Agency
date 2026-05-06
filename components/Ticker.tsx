const ITEMS = [
  'Billboard',
  'Videotron',
  'Neonbox',
  'Megatron',
  'Pedestrian Bridge',
  'LED Display',
  'Neon Sign',
  '50 Tahun Pengalaman',
  '1,000+ Lokasi Aktif',
  '6 Kota Besar',
];

export function Ticker() {
  // Clone 4x for seamless infinite loop
  const cloned = Array.from({ length: 4 }, () => ITEMS).flat();

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {cloned.map((item, i) => (
          <span key={`${item}-${i}`}>
            {item}
            <span style={{ marginLeft: 40, color: 'rgba(255,255,255,0.6)' }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
