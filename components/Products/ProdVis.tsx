import type { ProdTheme } from './data';

interface Props {
  theme: ProdTheme;
}

export function ProdVis({ theme }: Props) {
  return (
    <div className="prod-vis" style={{ color: theme.ring, background: theme.bg }}>
      <div
        className="glow-blob"
        style={{
          background: `radial-gradient(circle, ${theme.glow} 0%, transparent 70%)`,
          right: '-20%',
          top: '-20%',
        }}
      />
      <div className="dot-grid" />
      <div
        className="orbit-ring"
        style={{
          width: '160%',
          height: '160%',
          top: '-30%',
          left: '-30%',
        }}
      />
      <div
        className="orbit-ring r2"
        style={{
          width: '110%',
          height: '110%',
          top: '-5%',
          left: '-5%',
        }}
      />
      <div className="diamond" />
    </div>
  );
}
