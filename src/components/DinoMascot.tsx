export type DinoPose =
  | 'group'
  | 'peek'
  | 'shy'
  | 'pout'
  | 'bath'
  | 'kiss'
  | 'hearts'
  | 'blush';

interface DinoMascotProps {
  pose: DinoPose;
  className?: string;
}

/**
 * Shared warm 3D-shaded SVG definitions for the adorable chubby yellow baby dino.
 */
function DinoDefs({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-body`} cx="38%" cy="30%" r="72%">
        <stop offset="0%" stopColor="#FFF07C" />
        <stop offset="55%" stopColor="#FFD43B" />
        <stop offset="100%" stopColor="#E6A10E" />
      </radialGradient>
      <radialGradient id={`${id}-head`} cx="36%" cy="28%" r="70%">
        <stop offset="0%" stopColor="#FFF494" />
        <stop offset="58%" stopColor="#FFD744" />
        <stop offset="100%" stopColor="#E49F0F" />
      </radialGradient>
      <radialGradient id={`${id}-belly`} cx="50%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FFFCE0" />
        <stop offset="100%" stopColor="#FBE68B" />
      </radialGradient>
      <radialGradient id={`${id}-blush`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FF9797" stopOpacity="0.82" />
        <stop offset="100%" stopColor="#FF9797" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-door`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#A68262" />
        <stop offset="50%" stopColor="#8E6A4C" />
        <stop offset="100%" stopColor="#6D4E35" />
      </linearGradient>
      <linearGradient id={`${id}-tub`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#CBE5F6" />
        <stop offset="60%" stopColor="#9BC4E2" />
        <stop offset="100%" stopColor="#7BA8CB" />
      </linearGradient>
      <radialGradient id={`${id}-shadow`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F5D590" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#F5D590" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/**
 * Tiny simplified mini yellow dino used in the Lock Screen cheering group.
 */
function MiniDino({
  x,
  y,
  scale = 1,
  delay = '0s',
  flip = false,
  id,
}: {
  x: number;
  y: number;
  scale?: number;
  delay?: string;
  flip?: boolean;
  id: string;
}) {
  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}
    >
      <g
        style={{
          animation: `dinoBob 1.9s ease-in-out ${delay} infinite`,
          transformOrigin: '0px 26px',
        }}
      >
        {/* Tiny arms cheering */}
        <ellipse cx="-16" cy="4" rx="5.5" ry="4" transform="rotate(-35 -16 4)" fill="#F7C229" />
        <ellipse cx="16" cy="4" rx="5.5" ry="4" transform="rotate(35 16 4)" fill="#F7C229" />
        {/* Feet */}
        <ellipse cx="-8" cy="24" rx="6" ry="4" fill="#E8A616" />
        <ellipse cx="8" cy="24" rx="6" ry="4" fill="#E8A616" />
        {/* Chubby body */}
        <ellipse cx="0" cy="10" rx="16" ry="15" fill={`url(#${id}-body)`} />
        <ellipse cx="0" cy="13" rx="9.5" ry="9" fill={`url(#${id}-belly)`} />
        {/* Head */}
        <ellipse cx="0" cy="-9" rx="17" ry="15" fill={`url(#${id}-head)`} />
        {/* Gloss */}
        <ellipse cx="-6" cy="-18" rx="5.5" ry="2.6" transform="rotate(-22 -6 -18)" fill="#FFFFFF" opacity="0.52" />
        {/* Blush */}
        <ellipse cx="-9.5" cy="-5" rx="4.2" ry="2.5" fill={`url(#${id}-blush)`} />
        <ellipse cx="9.5" cy="-5" rx="4.2" ry="2.5" fill={`url(#${id}-blush)`} />
        {/* Eyes */}
        <g className="animate-blink" style={{ transformOrigin: '0px -9px' }}>
          <ellipse cx="-6" cy="-9" rx="2.4" ry="3.1" fill="#3B2614" />
          <circle cx="-6.8" cy="-10.1" r="0.9" fill="#FFFFFF" />
          <ellipse cx="6" cy="-9" rx="2.4" ry="3.1" fill="#3B2614" />
          <circle cx="5.2" cy="-10.1" r="0.9" fill="#FFFFFF" />
        </g>
        {/* Happy smile */}
        <path
          d="M-3.2 -4.2 Q0 -1 3.2 -4.2"
          fill="none"
          stroke="#5A3918"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

export function DinoMascot({ pose, className = '' }: DinoMascotProps) {
  const uid = `dino-${pose}`;

  if (pose === 'group') {
    return (
      <svg
        viewBox="0 0 220 120"
        className={`mx-auto select-none ${className}`}
        role="img"
        aria-label="Sekelompok karakter kuning lucu yang sedang melambai ceria"
      >
        <DinoDefs id={uid} />
        <ellipse cx="110" cy="108" rx="82" ry="9" fill={`url(#${uid}-shadow)`} />
        {/* Back row */}
        <MiniDino id={uid} x={68} y={46} scale={0.78} delay="0.3s" />
        <MiniDino id={uid} x={152} y={46} scale={0.78} delay="0.6s" flip />
        <MiniDino id={uid} x={110} y={34} scale={0.85} delay="0.1s" />
        {/* Front row */}
        <MiniDino id={uid} x={48} y={76} scale={0.84} delay="0.45s" />
        <MiniDino id={uid} x={172} y={76} scale={0.84} delay="0.15s" flip />
        <MiniDino id={uid} x={85} y={79} scale={0.94} delay="0.2s" />
        <MiniDino id={uid} x={135} y={79} scale={0.94} delay="0.5s" flip />
        {/* Tiny sparkles above */}
        <path
          d="M110 4 L112 10 L118 12 L112 14 L110 20 L108 14 L102 12 L108 10 Z"
          fill="#F5C438"
          className="animate-float-gentle"
        />
        <circle cx="44" cy="28" r="3" fill="#F9DA6B" opacity="0.8" />
        <circle cx="176" cy="26" r="2.6" fill="#F9DA6B" opacity="0.8" />
      </svg>
    );
  }

  if (pose === 'peek') {
    return (
      <svg
        viewBox="0 0 180 155"
        className={`mx-auto select-none ${className}`}
        role="img"
        aria-label="Karakter kuning lucu mengintip dari balik pintu kayu"
      >
        <DinoDefs id={uid} />
        <ellipse cx="86" cy="144" rx="56" ry="8" fill={`url(#${uid}-shadow)`} />

        {/* Cute dino peeking from right behind the wooden door */}
        <g className="animate-dino-peek">
          {/* Body */}
          <ellipse cx="96" cy="108" rx="33" ry="30" fill={`url(#${uid}-body)`} />
          {/* Head */}
          <ellipse cx="98" cy="64" rx="35" ry="32" fill={`url(#${uid}-head)`} />
          {/* Specular gloss */}
          <ellipse cx="109" cy="43" rx="11" ry="5" transform="rotate(18 109 43)" fill="#FFFFFF" opacity="0.5" />
          {/* Big curious eye */}
          <g className="animate-blink" style={{ transformOrigin: '108px 66px' }}>
            <ellipse cx="108" cy="66" rx="5.5" ry="7" fill="#3B2614" />
            <circle cx="106" cy="63.5" r="2" fill="#FFFFFF" />
            <circle cx="110" cy="68.5" r="1" fill="#FFFFFF" opacity="0.7" />
          </g>
          {/* Second partial eye */}
          <ellipse cx="86" cy="66" rx="5.2" ry="6.8" fill="#3B2614" />
          <circle cx="84" cy="63.5" r="1.9" fill="#FFFFFF" />
          {/* Rosy cheek */}
          <ellipse cx="115" cy="77" rx="8" ry="4.8" fill={`url(#${uid}-blush)`} />
          {/* Tiny shy smile */}
          <path d="M92 78 Q99 83 105 78" fill="none" stroke="#6E461C" strokeWidth="2.2" strokeLinecap="round" />
          {/* Hand gripping the door edge */}
          <ellipse cx="77" cy="96" rx="9" ry="7.5" fill="#F8C62D" />
          <ellipse cx="77" cy="96" rx="9" ry="7.5" fill="none" stroke="#D99B16" strokeWidth="1" opacity="0.4" />
        </g>

        {/* Wooden door panel on the left */}
        <g>
          <rect x="30" y="14" width="46" height="128" rx="4" fill={`url(#${uid}-door)`} />
          {/* Wood grain lines */}
          <line x1="40" y1="18" x2="40" y2="138" stroke="#6B4C32" strokeWidth="1.2" opacity="0.45" />
          <line x1="54" y1="22" x2="54" y2="140" stroke="#B79270" strokeWidth="1" opacity="0.35" />
          <line x1="66" y1="18" x2="66" y2="138" stroke="#5A3E26" strokeWidth="1.2" opacity="0.4" />
          <rect x="30" y="14" width="46" height="128" rx="4" fill="none" stroke="#75553A" strokeWidth="1.5" />
          {/* Little door hand peeking right on top of edge */}
          <ellipse cx="76" cy="94" rx="8" ry="6.5" fill="#FFD343" className="animate-dino-bob" />
        </g>

        {/* Small floating heart */}
        <path
          d="M138 30 c-4 -5 -12 -1 -12 5 c0 6.5 12 13 12 13 s12 -6.5 12 -13 c0 -6 -8 -10 -12 -5 z"
          fill="#F5A623"
          opacity="0.88"
          className="animate-float-gentle"
        />
      </svg>
    );
  }

  if (pose === 'shy') {
    return (
      <svg
        viewBox="0 0 180 160"
        className={`mx-auto select-none ${className}`}
        role="img"
        aria-label="Karakter kuning lucu sedang tersenyum malu dengan tangan terlipat"
      >
        <DinoDefs id={uid} />
        <ellipse cx="90" cy="147" rx="48" ry="8" fill={`url(#${uid}-shadow)`} />

        <g className="animate-dino-wiggle">
          {/* Tiny tail */}
          <path d="M122 128 Q144 126 142 112 Q132 114 120 118 Z" fill="#F2B91E" />
          {/* Feet */}
          <ellipse cx="72" cy="138" rx="13" ry="8" fill="#E6A315" />
          <ellipse cx="108" cy="138" rx="13" ry="8" fill="#E6A315" />
          {/* Chubby torso */}
          <ellipse cx="90" cy="108" rx="38" ry="34" fill={`url(#${uid}-body)`} />
          <ellipse cx="90" cy="113" rx="23" ry="22" fill={`url(#${uid}-belly)`} />
          {/* Head */}
          <ellipse cx="90" cy="60" rx="40" ry="37" fill={`url(#${uid}-head)`} />
          <ellipse cx="75" cy="36" rx="13" ry="6" transform="rotate(-22 75 36)" fill="#FFFFFF" opacity="0.52" />
          {/* Blush */}
          <ellipse cx="64" cy="68" rx="10" ry="5.5" fill={`url(#${uid}-blush)`} />
          <ellipse cx="116" cy="68" rx="10" ry="5.5" fill={`url(#${uid}-blush)`} />
          {/* Big hopeful eyes */}
          <g className="animate-blink" style={{ transformOrigin: '90px 58px' }}>
            <ellipse cx="75" cy="58" rx="6.2" ry="7.8" fill="#3B2614" />
            <circle cx="72.8" cy="55.2" r="2.3" fill="#FFFFFF" />
            <circle cx="76.8" cy="60.8" r="1.1" fill="#FFFFFF" opacity="0.8" />
            <ellipse cx="105" cy="58" rx="6.2" ry="7.8" fill="#3B2614" />
            <circle cx="102.8" cy="55.2" r="2.3" fill="#FFFFFF" />
            <circle cx="106.8" cy="60.8" r="1.1" fill="#FFFFFF" opacity="0.8" />
          </g>
          {/* Cute tiny eyebrows */}
          <path d="M68 46 Q75 43 81 46" fill="none" stroke="#B87F12" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          <path d="M99 46 Q105 43 112 46" fill="none" stroke="#B87F12" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          {/* Sweet smile */}
          <path d="M83 70 Q90 76 97 70" fill="none" stroke="#6E461C" strokeWidth="2.4" strokeLinecap="round" />
          {/* Clasped arms resting shyly */}
          <ellipse cx="74" cy="106" rx="13" ry="9" transform="rotate(24 74 106)" fill="#F9C62A" />
          <ellipse cx="106" cy="106" rx="13" ry="9" transform="rotate(-24 106 106)" fill="#F9C62A" />
          <ellipse cx="90" cy="110" rx="10" ry="7.5" fill="#FFDC52" />
        </g>
      </svg>
    );
  }

  if (pose === 'pout') {
    return (
      <svg
        viewBox="0 0 180 160"
        className={`mx-auto select-none ${className}`}
        role="img"
        aria-label="Karakter kuning lucu sedang cemberut menggemaskan"
      >
        <DinoDefs id={uid} />
        <ellipse cx="90" cy="147" rx="48" ry="8" fill={`url(#${uid}-shadow)`} />

        <g className="animate-dino-bob">
          {/* Feet */}
          <ellipse cx="72" cy="138" rx="13" ry="8" fill="#E6A315" />
          <ellipse cx="108" cy="138" rx="13" ry="8" fill="#E6A315" />
          {/* Torso */}
          <ellipse cx="90" cy="109" rx="38" ry="33" fill={`url(#${uid}-body)`} />
          <ellipse cx="90" cy="114" rx="22" ry="21" fill={`url(#${uid}-belly)`} />
          {/* Head slightly drooped */}
          <ellipse cx="90" cy="63" rx="41" ry="36" fill={`url(#${uid}-head)`} />
          <ellipse cx="74" cy="39" rx="12" ry="5.5" transform="rotate(-22 74 39)" fill="#FFFFFF" opacity="0.45" />
          {/* Intense rosy cheeks */}
          <ellipse cx="62" cy="72" rx="11" ry="6.2" fill={`url(#${uid}-blush)`} />
          <ellipse cx="118" cy="72" rx="11" ry="6.2" fill={`url(#${uid}-blush)`} />
          {/* Sad cute teary eyes */}
          <ellipse cx="75" cy="62" rx="6.6" ry="7.6" fill="#3B2614" />
          <circle cx="72.5" cy="59.5" r="2.6" fill="#FFFFFF" />
          <circle cx="77.5" cy="65" r="1.5" fill="#FFFFFF" opacity="0.9" />
          <ellipse cx="105" cy="62" rx="6.6" ry="7.6" fill="#3B2614" />
          <circle cx="102.5" cy="59.5" r="2.6" fill="#FFFFFF" />
          <circle cx="107.5" cy="65" r="1.5" fill="#FFFFFF" opacity="0.9" />
          {/* Teardrop glistening */}
          <path d="M68 68 C65 73 65 77 68 78 C71 77 71 73 68 68 Z" fill="#9BD7FA" opacity="0.9" />
          {/* Droopy sad eyebrows */}
          <path d="M65 51 L81 47" stroke="#9E650C" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M115 51 L99 47" stroke="#9E650C" strokeWidth="2.4" strokeLinecap="round" />
          {/* Pouting mouth */}
          <path d="M84 78 Q90 72 96 78" fill="none" stroke="#6E461C" strokeWidth="2.6" strokeLinecap="round" />
          {/* Little crossed sulky arms */}
          <ellipse cx="72" cy="108" rx="13" ry="8.5" transform="rotate(14 72 108)" fill="#F9C62A" />
          <ellipse cx="108" cy="108" rx="13" ry="8.5" transform="rotate(-14 108 108)" fill="#F9C62A" />
        </g>
      </svg>
    );
  }

  if (pose === 'bath') {
    return (
      <svg
        viewBox="0 0 210 155"
        className={`mx-auto select-none ${className}`}
        role="img"
        aria-label="Karakter kuning lucu melambai gembira di dalam bak mandi berbusa"
      >
        <DinoDefs id={uid} />
        <ellipse cx="105" cy="144" rx="74" ry="9" fill={`url(#${uid}-shadow)`} />

        {/* Back rim of tub */}
        <ellipse cx="105" cy="96" rx="68" ry="18" fill="#B6D6EC" />
        <ellipse cx="105" cy="96" rx="61" ry="13" fill="#E6F4FD" />

        {/* Dino inside tub */}
        <g className="animate-dino-bob" style={{ transformOrigin: '98px 98px' }}>
          {/* Waving left arm */}
          <g className="animate-wave-arm" style={{ transformOrigin: '66px 86px' }}>
            <ellipse cx="52" cy="70" rx="11" ry="15" transform="rotate(-38 52 70)" fill="#FFD136" />
          </g>
          {/* Right arm */}
          <ellipse cx="128" cy="86" rx="10" ry="12" transform="rotate(28 128 86)" fill="#F5BC20" />
          {/* Torso */}
          <ellipse cx="96" cy="88" rx="31" ry="26" fill={`url(#${uid}-body)`} />
          {/* Head */}
          <ellipse cx="96" cy="54" rx="33" ry="30" fill={`url(#${uid}-head)`} />
          <ellipse cx="83" cy="34" rx="11" ry="4.8" transform="rotate(-22 83 34)" fill="#FFFFFF" opacity="0.54" />
          {/* Blush */}
          <ellipse cx="75" cy="61" rx="8" ry="4.6" fill={`url(#${uid}-blush)`} />
          <ellipse cx="117" cy="61" rx="8" ry="4.6" fill={`url(#${uid}-blush)`} />
          {/* Happy eyes */}
          <g className="animate-blink" style={{ transformOrigin: '96px 52px' }}>
            <ellipse cx="83" cy="52" rx="4.8" ry="6" fill="#3B2614" />
            <circle cx="81.2" cy="49.8" r="1.9" fill="#FFFFFF" />
            <ellipse cx="109" cy="52" rx="4.8" ry="6" fill="#3B2614" />
            <circle cx="107.2" cy="49.8" r="1.9" fill="#FFFFFF" />
          </g>
          {/* Joyful open mouth */}
          <path d="M89 62 Q96 74 103 62 Z" fill="#C94F5A" />
          <path d="M91.5 66.5 Q96 71.5 100.5 66.5" fill="#F2949B" />
        </g>

        {/* Soap foam bubbles */}
        <circle cx="62" cy="96" r="12" fill="#FFFFFF" opacity="0.94" />
        <circle cx="76" cy="92" r="9.5" fill="#FFFFFF" opacity="0.96" />
        <circle cx="122" cy="94" r="11" fill="#FFFFFF" opacity="0.95" />
        <circle cx="138" cy="98" r="9" fill="#FFFFFF" opacity="0.92" />
        <circle cx="104" cy="96" r="8" fill="#FFFFFF" opacity="0.92" />

        {/* Front body of cozy blue tub */}
        <path
          d="M37 96 Q38 140 105 140 Q172 140 173 96 Z"
          fill={`url(#${uid}-tub)`}
        />
        <ellipse cx="105" cy="96" rx="68" ry="12" fill="none" stroke="#FFFFFF" strokeWidth="4.5" opacity="0.7" />
        {/* Tub shine */}
        <path d="M52 108 Q54 128 76 132" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.45" />

        {/* Tiny rubber duck perched on right rim */}
        <g transform="translate(148, 79)">
          <ellipse cx="0" cy="8" rx="11" ry="7" fill="#FFE047" />
          <circle cx="-5" cy="-1" r="6.5" fill="#FFE65C" />
          <path d="M-11 -1 L-16 1 L-11 3 Z" fill="#F58F29" />
          <circle cx="-7" cy="-2.5" r="1.2" fill="#3B2614" />
        </g>

        {/* Rising floating soap bubbles */}
        <circle cx="48" cy="48" r="6" fill="#FFFFFF" stroke="#B6DFF7" strokeWidth="1.4" opacity="0.85" className="animate-bubble-rise" />
        <circle cx="156" cy="42" r="4.5" fill="#FFFFFF" stroke="#B6DFF7" strokeWidth="1.2" opacity="0.8" className="animate-bubble-rise" style={{ animationDelay: '0.8s' }} />
        <circle cx="136" cy="24" r="3.5" fill="#FFFFFF" stroke="#B6DFF7" strokeWidth="1.1" opacity="0.75" className="animate-bubble-rise" style={{ animationDelay: '1.5s' }} />
      </svg>
    );
  }

  if (pose === 'kiss') {
    return (
      <svg
        viewBox="0 0 180 155"
        className={`mx-auto select-none ${className}`}
        role="img"
        aria-label="Karakter kuning lucu sedang meniup ciuman dengan hati melayang"
      >
        <DinoDefs id={uid} />
        <ellipse cx="86" cy="144" rx="46" ry="8" fill={`url(#${uid}-shadow)`} />

        <g className="animate-dino-wiggle">
          {/* Body */}
          <ellipse cx="86" cy="112" rx="35" ry="30" fill={`url(#${uid}-body)`} />
          <ellipse cx="86" cy="117" rx="20" ry="19" fill={`url(#${uid}-belly)`} />
          {/* Head */}
          <ellipse cx="86" cy="64" rx="42" ry="38" fill={`url(#${uid}-head)`} />
          <ellipse cx="70" cy="39" rx="13" ry="6" transform="rotate(-22 70 39)" fill="#FFFFFF" opacity="0.52" />
          {/* Blush */}
          <ellipse cx="59" cy="72" rx="10" ry="5.5" fill={`url(#${uid}-blush)`} />
          <ellipse cx="114" cy="72" rx="10" ry="5.5" fill={`url(#${uid}-blush)`} />
          {/* Left happy eye winking */}
          <path d="M64 62 Q72 55 80 62" fill="none" stroke="#3B2614" strokeWidth="3.2" strokeLinecap="round" />
          {/* Right shiny open eye */}
          <ellipse cx="102" cy="62" rx="6" ry="7.4" fill="#3B2614" />
          <circle cx="100" cy="59.5" r="2.3" fill="#FFFFFF" />
          {/* Cute kiss lips '3' */}
          <path d="M89 72 Q95 72 93 76 Q97 79 89 80" fill="none" stroke="#6E461C" strokeWidth="2.4" strokeLinecap="round" />
          {/* Little hand near mouth blowing kiss */}
          <ellipse cx="104" cy="84" rx="13" ry="9" transform="rotate(-28 104 84)" fill="#FFD343" />
          <ellipse cx="64" cy="108" rx="11" ry="8" transform="rotate(24 64 108)" fill="#F5BE22" />
        </g>

        {/* Flying kiss heart */}
        <g className="animate-kiss-float">
          <path
            d="M118 68 c-4 -5 -12 -1 -12 5 c0 6.5 12 13 12 13 s12 -6.5 12 -13 c0 -6 -8 -10 -12 -5 z"
            fill="#F472B6"
          />
        </g>
        <g className="animate-kiss-float" style={{ animationDelay: '1.05s' }}>
          <path
            d="M126 56 c-2.5 -3.2 -7.5 -0.8 -7.5 3.2 c0 4 7.5 8 7.5 8 s7.5 -4 7.5 -8 c0 -4 -5 -6.4 -7.5 -3.2 z"
            fill="#F5C039"
          />
        </g>
      </svg>
    );
  }

  if (pose === 'hearts') {
    return (
      <svg
        viewBox="0 0 210 158"
        className={`mx-auto select-none ${className}`}
        role="img"
        aria-label="Karakter kuning lucu memegang ponsel dikelilingi banyak hati merah muda"
      >
        <DinoDefs id={uid} />
        <ellipse cx="96" cy="146" rx="52" ry="8" fill={`url(#${uid}-shadow)`} />

        {/* Back burst hearts */}
        <path d="M46 42 c-6 -7 -16 -2 -16 6 c0 8 16 17 16 17 s16 -9 16 -17 c0 -8 -10 -13 -16 -6 z" fill="#F9A8D4" opacity="0.88" className="animate-float-gentle" />
        <path d="M148 34 c-5 -6 -14 -1 -14 5 c0 7 14 14 14 14 s14 -7 14 -14 c0 -6 -9 -11 -14 -5 z" fill="#F472B6" opacity="0.84" className="animate-float-gentle" style={{ animationDelay: '0.7s' }} />

        <g className="animate-dino-bob">
          {/* Body */}
          <ellipse cx="92" cy="112" rx="35" ry="30" fill={`url(#${uid}-body)`} />
          <ellipse cx="92" cy="118" rx="20" ry="19" fill={`url(#${uid}-belly)`} />
          {/* Head */}
          <ellipse cx="90" cy="68" rx="36" ry="34" fill={`url(#${uid}-head)`} />
          <ellipse cx="75" cy="44" rx="11" ry="5" transform="rotate(-22 75 44)" fill="#FFFFFF" opacity="0.5" />
          {/* Blush */}
          <ellipse cx="70" cy="76" rx="9" ry="5" fill={`url(#${uid}-blush)`} />
          <ellipse cx="110" cy="76" rx="9" ry="5" fill={`url(#${uid}-blush)`} />
          {/* Sparkling heart eyes */}
          <path d="M75 62 c-2.5 -3 -7 -0.6 -7 3 c0 3.8 7 7.5 7 7.5 s7 -3.7 7 -7.5 c0 -3.6 -4.5 -6 -7 -3 z" fill="#E84F8D" />
          <path d="M105 62 c-2.5 -3 -7 -0.6 -7 3 c0 3.8 7 7.5 7 7.5 s7 -3.7 7 -7.5 c0 -3.6 -4.5 -6 -7 -3 z" fill="#E84F8D" />
          {/* Big happy mouth */}
          <path d="M84 78 Q91 88 98 78 Z" fill="#C94F5A" />
          {/* Cute phone in right hand */}
          <g transform="translate(120, 78) rotate(12)">
            <rect x="0" y="0" width="32" height="52" rx="6" fill="#64748B" />
            <rect x="3" y="4" width="26" height="44" rx="4" fill="#94A3B8" />
            <path d="M16 20 c-2.2 -2.6 -6 -0.5 -6 2.6 c0 3.3 6 6.5 6 6.5 s6 -3.2 6 -6.5 c0 -3.1 -3.8 -5.2 -6 -2.6 z" fill="#FFE4EE" />
          </g>
          {/* Hands holding phone */}
          <ellipse cx="118" cy="108" rx="10" ry="7.5" fill="#F9C62A" />
          <ellipse cx="64" cy="110" rx="10" ry="7.5" transform="rotate(18 64 110)" fill="#F5BE22" />
        </g>

        {/* Cascading foreground pink hearts */}
        <path d="M72 30 c-4.5 -5.2 -12 -1.2 -12 4.8 c0 6.5 12 13 12 13 s12 -6.5 12 -13 c0 -6 -7.5 -10 -12 -4.8 z" fill="#FBB6CE" stroke="#E86FA2" strokeWidth="1.2" className="animate-float-slow" />
        <path d="M122 52 c-3.8 -4.5 -10.5 -1 -10.5 4.2 c0 5.5 10.5 11.2 10.5 11.2 s10.5 -5.7 10.5 -11.2 c0 -5.2 -6.7 -8.7 -10.5 -4.2 z" fill="#F9A8D4" stroke="#E86FA2" strokeWidth="1.1" className="animate-float-gentle" style={{ animationDelay: '0.4s' }} />
        <path d="M166 76 c-3.5 -4 -9.5 -0.8 -9.5 3.8 c0 5 9.5 10 9.5 10 s9.5 -5 9.5 -10 c0 -4.6 -6 -7.8 -9.5 -3.8 z" fill="#F472B6" className="animate-float-gentle" style={{ animationDelay: '1.1s' }} />
        <path d="M48 92 c-3 -3.5 -8.5 -0.8 -8.5 3.4 c0 4.5 8.5 9 8.5 9 s8.5 -4.5 8.5 -9 c0 -4.2 -5.5 -6.9 -8.5 -3.4 z" fill="#FDE047" className="animate-float-gentle" style={{ animationDelay: '0.9s' }} />
      </svg>
    );
  }

  // Default / 'blush' finale pose
  return (
    <svg
      viewBox="0 0 180 158"
      className={`mx-auto select-none ${className}`}
      role="img"
      aria-label="Karakter kuning lucu sedang tersipu malu menutupi pipi dengan penuh cinta"
    >
      <DinoDefs id={uid} />
      <ellipse cx="90" cy="145" rx="48" ry="8" fill={`url(#${uid}-shadow)`} />

      <g className="animate-dino-wiggle">
        {/* Body */}
        <ellipse cx="90" cy="112" rx="37" ry="31" fill={`url(#${uid}-body)`} />
        <ellipse cx="90" cy="118" rx="21" ry="20" fill={`url(#${uid}-belly)`} />
        {/* Head */}
        <ellipse cx="90" cy="64" rx="42" ry="38" fill={`url(#${uid}-head)`} />
        <ellipse cx="74" cy="39" rx="13" ry="6" transform="rotate(-22 74 39)" fill="#FFFFFF" opacity="0.54" />
        {/* Big glowing rosy blush */}
        <ellipse cx="62" cy="70" rx="12" ry="7" fill={`url(#${uid}-blush)`} />
        <ellipse cx="118" cy="70" rx="12" ry="7" fill={`url(#${uid}-blush)`} />
        {/* Closed shy happy eyes */}
        <path d="M68 62 Q75 56 82 62" fill="none" stroke="#3B2614" strokeWidth="3" strokeLinecap="round" />
        <path d="M98 62 Q105 56 112 62" fill="none" stroke="#3B2614" strokeWidth="3" strokeLinecap="round" />
        {/* Sweet shy smile */}
        <path d="M84 74 Q90 80 96 74" fill="none" stroke="#6E461C" strokeWidth="2.4" strokeLinecap="round" />
        {/* Both chubby hands covering cheeks shyly */}
        <ellipse cx="52" cy="74" rx="12" ry="15" transform="rotate(24 52 74)" fill="#FFD343" />
        <ellipse cx="128" cy="74" rx="12" ry="15" transform="rotate(-24 128 74)" fill="#FFD343" />
        {/* Subtle shading lines on palms */}
        <ellipse cx="52" cy="74" rx="12" ry="15" transform="rotate(24 52 74)" fill="none" stroke="#E0A116" strokeWidth="1" opacity="0.35" />
        <ellipse cx="128" cy="74" rx="12" ry="15" transform="rotate(-24 128 74)" fill="none" stroke="#E0A116" strokeWidth="1" opacity="0.35" />
      </g>

      {/* Surrounding tiny hearts & sparkles */}
      <path d="M36 38 c-3 -3.5 -8.5 -0.8 -8.5 3.4 c0 4.5 8.5 9 8.5 9 s8.5 -4.5 8.5 -9 c0 -4.2 -5.5 -6.9 -8.5 -3.4 z" fill="#F4A2B8" className="animate-float-gentle" />
      <path d="M148 36 c-3.2 -3.8 -9 -0.8 -9 3.6 c0 4.8 9 9.5 9 9.5 s9 -4.7 9 -9.5 c0 -4.4 -5.8 -7.4 -9 -3.6 z" fill="#F5C039" className="animate-float-gentle" style={{ animationDelay: '0.6s' }} />
      <path d="M90 12 L92 17.5 L97.5 19.5 L92 21.5 L90 27 L88 21.5 L82.5 19.5 L88 17.5 Z" fill="#F4C53B" className="animate-float-slow" />
    </svg>
  );
}
