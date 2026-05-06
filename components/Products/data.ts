export interface ProdTheme {
  bg: string;
  ring: string;
  glow: string;
}

export interface Product {
  num: string;
  name: string;
  tag: string;
  desc: string;
  theme: ProdTheme;
  span2?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    num: '01',
    name: 'Billboard',
    tag: 'Static · Premium · Strategis',
    desc: 'Papan iklan berukuran besar di lokasi paling strategis — persimpangan, jalan tol, dan pusat kota dengan trafik tertinggi.',
    theme: {
      bg: '#0F0302',
      ring: '#E8320A',
      glow: 'rgba(232,50,10,0.45)',
    },
    span2: true,
  },
  {
    num: '02',
    name: 'Videotron',
    tag: 'Dynamic · LED · 4K',
    desc: 'LED display dinamis dengan resolusi tinggi, ideal untuk kampanye motion graphics dan kreatif video.',
    theme: {
      bg: '#010614',
      ring: '#3D7BFF',
      glow: 'rgba(61,123,255,0.4)',
    },
  },
  {
    num: '03',
    name: 'Neonbox',
    tag: 'Lightbox · Backlit · 24/7',
    desc: 'Media iklan menyala backlit untuk visibilitas malam hari, cocok untuk area pertokoan dan kawasan komersial.',
    theme: {
      bg: '#070212',
      ring: '#C9A84C',
      glow: 'rgba(201,168,76,0.4)',
    },
  },
  {
    num: '04',
    name: 'Megatron',
    tag: 'XL Format · Landmark',
    desc: 'Format raksasa di lokasi landmark — dampak visual maksimum dengan dimensi extra-large.',
    theme: {
      bg: '#010B04',
      ring: '#2EBF6A',
      glow: 'rgba(46,191,106,0.35)',
    },
  },
  {
    num: '05',
    name: 'Pedestrian',
    tag: 'Bridge · Urban · Pejalan Kaki',
    desc: 'Jembatan penyeberangan ber-iklan dengan visibilitas dua arah, area perkotaan padat lalu lintas.',
    theme: {
      bg: '#0B0600',
      ring: '#FFB347',
      glow: 'rgba(255,179,71,0.35)',
    },
  },
];
