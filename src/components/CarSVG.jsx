const spokeAngles = [0, 60, 120, 180, 240, 300];

export default function CarSVG() {
  return (
    <svg
      viewBox="0 0 820 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <defs>
        {/* Glow filter for premium look */}
        <filter id="glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Horizontal gradient so edges fade */}
        <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="30%"  stopColor="#ffffff" stopOpacity="1"    />
          <stop offset="70%"  stopColor="#ffffff" stopOpacity="1"    />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.55" />
        </linearGradient>

        {/* Accent colour gradient for FIZZ letters echo */}
        <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#8c78ff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#c084fc" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* Ground shadow ellipse */}
      <ellipse cx="410" cy="200" rx="335" ry="7"
        fill="rgba(255,255,255,0.04)" />

      {/* ── Car body ─────────────────────────────────────────── */}
      <path
        d="M 85  160
           L 85  132
           Q 88  116  112 106
           L 195  70
           Q 228  57  282  53
           L 528  53
           Q 590  55  628  77
           L 708  118
           Q 728  132  729  148
           L 729  160 Z"
        stroke="url(#bodyGrad)"
        strokeWidth="2.5"
        fill="rgba(255,255,255,0.035)"
        filter="url(#glow)"
      />

      {/* ── Cabin / glass area ────────────────────────────────── */}
      <path
        d="M 205  72
           L 238  58
           Q 268  52  320  51
           L 510  51
           Q 558  53  587  70
           L 615  104
           L 205  104 Z"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="1.5"
        fill="rgba(130,160,255,0.07)"
      />
      {/* Window centre pillar */}
      <line x1="405" y1="51" x2="405" y2="104"
        stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />

      {/* ── Door panel lines ──────────────────────────────────── */}
      <line x1="315" y1="104" x2="304" y2="160"
        stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      <line x1="510" y1="104" x2="521" y2="160"
        stroke="rgba(255,255,255,0.25)" strokeWidth="1" />

      {/* ── Accent underline / side skirt ─────────────────────── */}
      <path d="M 88 157 L 728 157"
        stroke="url(#accentGrad)" strokeWidth="1" opacity="0.5" />

      {/* ── Front bumper detail ───────────────────────────────── */}
      <path d="M 715 130 L 742 133 L 742 150 L 710 150"
        stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" fill="none" />
      {/* Headlight main */}
      <rect x="730" y="128" width="24" height="8" rx="4"
        fill="white" opacity="0.95" filter="url(#glow)" />
      {/* DRL */}
      <rect x="730" y="140" width="17" height="5" rx="2.5"
        fill="rgba(255,220,80,0.85)" filter="url(#glow)" />

      {/* ── Rear bumper detail ────────────────────────────────── */}
      <path d="M 100 130 L 72 133 L 72 150 L 104 150"
        stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" fill="none" />
      {/* Tail light */}
      <rect x="66" y="128" width="20" height="8" rx="4"
        fill="#ff3030" opacity="0.9" filter="url(#glow)" />
      {/* Brake strip */}
      <rect x="66" y="140" width="14" height="5" rx="2.5"
        fill="rgba(255,80,80,0.65)" />

      {/* ── Front wheel ──────────────────────────────────────── */}
      <circle cx="602" cy="168" r="44"
        stroke="white" strokeWidth="2.5"
        fill="rgba(0,0,0,0.45)" filter="url(#glow)" />
      <circle cx="602" cy="168" r="29"
        stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" />
      <circle cx="602" cy="168" r="10"
        fill="white" opacity="0.88" />
      {spokeAngles.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <line key={`fs-${angle}`}
            x1={602 + 10 * Math.cos(rad)} y1={168 + 10 * Math.sin(rad)}
            x2={602 + 29 * Math.cos(rad)} y2={168 + 29 * Math.sin(rad)}
            stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        );
      })}

      {/* ── Rear wheel ───────────────────────────────────────── */}
      <circle cx="212" cy="168" r="44"
        stroke="white" strokeWidth="2.5"
        fill="rgba(0,0,0,0.45)" filter="url(#glow)" />
      <circle cx="212" cy="168" r="29"
        stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" />
      <circle cx="212" cy="168" r="10"
        fill="white" opacity="0.88" />
      {spokeAngles.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <line key={`rs-${angle}`}
            x1={212 + 10 * Math.cos(rad)} y1={168 + 10 * Math.sin(rad)}
            x2={212 + 29 * Math.cos(rad)} y2={168 + 29 * Math.sin(rad)}
            stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        );
      })}
    </svg>
  );
}
