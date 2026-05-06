'use client';

import { useEffect, useState } from 'react';
import { Button } from './ui/Button';

const links = [
  { label: 'Produk', href: '#produk' },
  { label: 'Lokasi', href: '#lokasi' },
  { label: 'Solusi', href: '#solusi' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'News', href: '#news' },
];

export function Navbar() {
  const [glass, setGlass] = useState(false);

  useEffect(() => {
    const onScroll = () => setGlass(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      aria-label="Primary"
      style={{
        position: 'fixed',
        inset: '0 0 auto 0',
        height: 'var(--nav-h)',
        padding: '0 56px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 800,
        background: glass ? 'rgba(5,5,5,0.92)' : 'transparent',
        backdropFilter: glass ? 'blur(28px)' : 'none',
        WebkitBackdropFilter: glass ? 'blur(28px)' : 'none',
        borderBottom: glass ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
        transition: 'background 0.5s ease, border-color 0.5s ease, backdrop-filter 0.5s ease',
      }}
    >
      <a
        href="#"
        className="f-bebas"
        aria-label="Warna Warni Media Home"
        style={{ fontSize: 26, letterSpacing: '0.04em', color: 'var(--white)' }}
      >
        Warna<span style={{ color: 'var(--red)' }}>Warni</span>
      </a>

      <ul
        className="nav-links f-mono"
        style={{
          display: 'flex',
          listStyle: 'none',
          gap: 36,
          margin: 0,
          padding: 0,
        }}
      >
        {links.map((link) => (
          <li key={link.label} style={{ position: 'relative' }}>
            <a
              href={link.href}
              className="nav-link"
              style={{
                fontSize: 11,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--w60)',
                padding: '8px 0',
                position: 'relative',
              }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="nav-cta">
        <Button variant="wire" aria-label="Get a Quote">
          Get a Quote
        </Button>
      </div>

      <style jsx>{`
        .nav-link::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 1px;
          background: var(--red);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .nav-link:hover {
          color: var(--white);
        }
        .nav-link:hover::after {
          transform: scaleX(1);
        }
        @media (max-width: 768px) {
          nav {
            padding: 0 24px !important;
          }
          .nav-links,
          .nav-cta {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
}
