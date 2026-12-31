import type { CSSProperties } from 'react';

export interface BurstParticle {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  rot: number;
  size: number;
  color: string;
  shape: 'heart' | 'sparkle';
}

export interface ShowerHeart {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: number;
  color: string;
  sway: string;
  rot: string;
  outline: boolean;
}

interface TapHeartsProps {
  bursts: BurstParticle[];
  shower: ShowerHeart[];
}

export function TapHearts({ bursts, shower }: TapHeartsProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {/* Tap burst particles */}
      {bursts.map((p) => {
        const style = {
          left: `${p.x}px`,
          top: `${p.y}px`,
          '--tx': `${p.tx}px`,
          '--ty': `${p.ty}px`,
          '--rot': `${p.rot}deg`,
          animation: 'tapBurst 0.72s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        } as CSSProperties;

        return (
          <div key={p.id} className="absolute will-change-transform" style={style}>
            {p.shape === 'heart' ? (
              <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
                <path d="M12 21s-7.4-4.7-9.6-9.1C.8 8.7 2.8 5 6.6 5c2.2 0 3.9 1.2 5.4 3 1.5-1.8 3.2-3 5.4-3 3.8 0 5.8 3.7 4.2 6.9C19.4 16.3 12 21 12 21z" />
              </svg>
            ) : (
              <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
                <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
              </svg>
            )}
          </div>
        );
      })}

      {/* Celebratory heart shower */}
      {shower.map((h) => {
        const style = {
          left: h.left,
          top: '-24px',
          '--sway': h.sway,
          '--rot': h.rot,
          animation: `heartShower ${h.duration} ease-in ${h.delay} forwards`,
        } as CSSProperties;

        return (
          <div key={h.id} className="absolute will-change-transform" style={style}>
            <svg
              width={h.size}
              height={h.size}
              viewBox="0 0 24 24"
              fill={h.outline ? 'none' : h.color}
              stroke={h.color}
              strokeWidth={h.outline ? '2' : '0'}
            >
              <path d="M12 21s-7.4-4.7-9.6-9.1C.8 8.7 2.8 5 6.6 5c2.2 0 3.9 1.2 5.4 3 1.5-1.8 3.2-3 5.4-3 3.8 0 5.8 3.7 4.2 6.9C19.4 16.3 12 21 12 21z" />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
