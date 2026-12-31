import { memo } from 'react';

const STARS = [
  { left: '5%', top: '12%', size: 2.5, delay: '0.2s', dur: '3.2s' },
  { left: '14%', top: '26%', size: 2, delay: '1.1s', dur: '4.1s' },
  { left: '22%', top: '9%', size: 3, delay: '0.6s', dur: '2.9s' },
  { left: '31%', top: '18%', size: 2, delay: '2.0s', dur: '3.8s' },
  { left: '41%', top: '7%', size: 2.5, delay: '1.5s', dur: '3.4s' },
  { left: '52%', top: '16%', size: 2, delay: '0.4s', dur: '4.5s' },
  { left: '63%', top: '10%', size: 3, delay: '1.8s', dur: '3.1s' },
  { left: '74%', top: '24%', size: 2, delay: '0.9s', dur: '3.9s' },
  { left: '84%', top: '14%', size: 2.5, delay: '2.4s', dur: '2.8s' },
  { left: '92%', top: '28%', size: 2, delay: '0.7s', dur: '4.2s' },
  { left: '9%', top: '48%', size: 2, delay: '1.6s', dur: '3.6s' },
  { left: '19%', top: '62%', size: 2.5, delay: '0.3s', dur: '4.0s' },
  { left: '81%', top: '52%', size: 2.5, delay: '1.9s', dur: '3.3s' },
  { left: '90%', top: '68%', size: 2, delay: '0.5s', dur: '4.4s' },
  { left: '36%', top: '42%', size: 1.8, delay: '2.2s', dur: '3.7s' },
  { left: '68%', top: '39%', size: 2, delay: '1.3s', dur: '3.5s' },
  { left: '12%', top: '78%', size: 2.2, delay: '0.8s', dur: '4.2s' },
  { left: '87%', top: '82%', size: 2.4, delay: '2.1s', dur: '3.6s' },
];

const FIREWORKS = [
  { left: '16%', top: '22%', size: 140, color: '#F5D693', delay: '0s', dur: '5.6s' },
  { left: '82%', top: '28%', size: 160, color: '#EFA1A8', delay: '2.2s', dur: '6.2s' },
  { left: '28%', top: '68%', size: 120, color: '#FCE7B8', delay: '3.8s', dur: '5.8s' },
  { left: '72%', top: '72%', size: 130, color: '#F3C784', delay: '1.2s', dur: '6.0s' },
];

const BOKEH_ORBS = [
  { left: '10%', top: '35%', size: 90, color: 'rgba(243, 207, 138, 0.14)', delay: '0s', dur: '9s' },
  { left: '85%', top: '45%', size: 110, color: 'rgba(239, 161, 168, 0.12)', delay: '2s', dur: '11s' },
  { left: '22%', top: '80%', size: 130, color: 'rgba(215, 161, 73, 0.12)', delay: '4s', dur: '10s' },
  { left: '76%', top: '84%', size: 95, color: 'rgba(239, 161, 168, 0.11)', delay: '1s', dur: '12s' },
];

const FLOATING_HEARTS = [
  { left: '7%', size: 16, delay: '0s', duration: '15s', color: '#F3CF8A', outline: true },
  { left: '18%', size: 13, delay: '4s', duration: '17s', color: '#EFA1A8', outline: false },
  { left: '31%', size: 18, delay: '7.5s', duration: '19s', color: '#F5DEA8', outline: true },
  { left: '49%', size: 11, delay: '2s', duration: '14s', color: '#EFA1A8', outline: true },
  { left: '66%', size: 15, delay: '5.5s', duration: '16s', color: '#F3CF8A', outline: false },
  { left: '79%', size: 17, delay: '9.5s', duration: '18s', color: '#F7DFB4', outline: true },
  { left: '91%', size: 14, delay: '3s', duration: '15.5s', color: '#EFA1A8', outline: false },
];

function FireworkBurst({
  left,
  top,
  size,
  color,
  delay,
  dur,
}: {
  left: string;
  top: string;
  size: number;
  color: string;
  delay: string;
  dur: string;
}) {
  const rays = 12;
  return (
    <div
      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 will-change-transform"
      style={{
        left,
        top,
        width: size,
        height: size,
        animation: `fireworkBloom ${dur} ease-out ${delay} infinite`,
      }}
    >
      <svg viewBox="-60 -60 120 120" className="h-full w-full">
        {Array.from({ length: rays }).map((_, i) => {
          const angle = (i * 360) / rays;
          return (
            <g key={i} transform={`rotate(${angle})`}>
              <line
                x1="0"
                y1="-14"
                x2="0"
                y2="-46"
                stroke={color}
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.7"
              />
              <circle cx="0" cy="-50" r="1.9" fill="#FFF7E4" opacity="0.9" />
              <circle cx="0" cy="-30" r="1.1" fill={color} opacity="0.6" />
            </g>
          );
        })}
        <circle cx="0" cy="0" r="2.2" fill="#FFF9EA" opacity="0.85" />
      </svg>
    </div>
  );
}

export const BackgroundWallpaper = memo(function BackgroundWallpaper() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden romantic-night-sky"
      aria-hidden="true"
    >
      {/* Subtle crescent moon glow in upper-right sky */}
      <div className="absolute top-[7%] right-[10%] opacity-80 sm:top-[8%] sm:right-[13%]">
        <div className="relative h-16 w-16 sm:h-20 sm:w-20">
          <div className="absolute inset-0 rounded-full bg-[#FCE6B0]/20 blur-xl" />
          <svg viewBox="0 0 80 80" className="relative h-full w-full drop-shadow-[0_0_18px_rgba(252,230,176,0.45)]">
            <path
              d="M52 14 A26 26 0 1 0 66 56 A21 21 0 1 1 52 14 Z"
              fill="#FCEBC4"
            />
          </svg>
        </div>
      </div>

      {/* Twinkling stars */}
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="absolute rounded-full bg-[#FFF6DF] will-change-transform"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            boxShadow: '0 0 6px rgba(255, 238, 196, 0.85)',
            animation: `twinkle ${star.dur} ease-in-out ${star.delay} infinite`,
          }}
        />
      ))}

      {/* Soft distant bokeh fairy lights */}
      {BOKEH_ORBS.map((orb, idx) => (
        <div
          key={idx}
          className="absolute rounded-full blur-2xl will-change-transform"
          style={{
            left: orb.left,
            top: orb.top,
            width: orb.size,
            height: orb.size,
            backgroundColor: orb.color,
            animation: `bokehDrift ${orb.dur} ease-in-out ${orb.delay} infinite`,
          }}
        />
      ))}

      {/* Gentle animated New Year's Eve fireworks */}
      {FIREWORKS.map((fw, idx) => (
        <FireworkBurst key={idx} {...fw} />
      ))}

      {/* Delicate drifting champagne & rose-gold hearts */}
      {FLOATING_HEARTS.map((heart, idx) => (
        <div
          key={idx}
          className="absolute bottom-0 will-change-transform"
          style={{
            left: heart.left,
            animation: `driftUp ${heart.duration} linear ${heart.delay} infinite`,
          }}
        >
          <svg
            width={heart.size}
            height={heart.size}
            viewBox="0 0 24 24"
            fill={heart.outline ? 'none' : heart.color}
            stroke={heart.color}
            strokeWidth={heart.outline ? '1.6' : '0'}
            opacity="0.72"
          >
            <path d="M12 21s-7.4-4.7-9.6-9.1C.8 8.7 2.8 5 6.6 5c2.2 0 3.9 1.2 5.4 3 1.5-1.8 3.2-3 5.4-3 3.8 0 5.8 3.7 4.2 6.9C19.4 16.3 12 21 12 21z" />
          </svg>
        </div>
      ))}

      {/* Warm horizon glow at bottom */}
      <div className="absolute right-0 bottom-0 left-0 h-32 bg-gradient-to-t from-[#361C34]/55 via-[#221428]/25 to-transparent" />
    </div>
  );
});
