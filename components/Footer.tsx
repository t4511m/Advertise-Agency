const PRODUK = [
  'Billboard',
  'Videotron',
  'Neonbox',
  'Megatron',
  'Pedestrian Bridge',
  'Alternative Media',
];
const KOTA = ['Jakarta', 'Surabaya', 'Bandung', 'Denpasar', 'Medan', 'Makassar'];
const PERUSAHAAN = ['Tentang Kami', 'Sejarah', 'Lokasi', 'News', 'Karir', 'Kontak'];
const SOCIALS = ['IG', 'FB', 'YT', 'LI', 'TW'];

export function Footer() {
  return (
    <footer className="footer" aria-label="Footer">
      <div className="footer-grid">
        <div>
          <a href="#" className="footer-logo">
            WarnaWarni <span>Media</span>
          </a>
          <p className="footer-desc">
            PT. Warna Warni Media — Indonesia&apos;s premier Out-of-Home advertising
            company. Mendominasi jalanan Indonesia sejak 1975 dengan jaringan billboard,
            videotron, dan neonbox di lokasi paling strategis.
          </p>
          <div className="footer-socials">
            {SOCIALS.map((s) => (
              <a key={s} href="#" className="footer-soc" aria-label={`Social ${s}`}>
                {s}
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="footer-h">Produk</div>
          <div className="footer-list">
            {PRODUK.map((p) => (
              <a key={p} href="#produk">
                {p}
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="footer-h">Kota</div>
          <div className="footer-list">
            {KOTA.map((k) => (
              <a key={k} href="#lokasi">
                {k}
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="footer-h">Perusahaan</div>
          <div className="footer-list">
            {PERUSAHAAN.map((p) => (
              <a key={p} href="#tentang">
                {p}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 PT. Warna Warni Media · All Rights Reserved</span>
        <span className="ops">
          <i aria-hidden="true" />
          All systems operational
        </span>
      </div>
    </footer>
  );
}
