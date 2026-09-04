export function LocomotiveMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="8" y="18" width="26" height="12" rx="2" fill="currentColor" />
      <path d="M34 20h6l4 6v4h-10V20Z" fill="currentColor" />
      <rect x="12" y="10" width="6" height="8" rx="1" fill="currentColor" />
      <rect x="14" y="6" width="2" height="4" fill="currentColor" />
      <circle cx="16" cy="34" r="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="30" cy="34" r="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="16" cy="34" r="1.6" fill="currentColor" />
      <circle cx="30" cy="34" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function LocomotiveHero({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 640 280" className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="boiler" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a2118" />
            <stop offset="40%" stopColor="#161310" />
            <stop offset="100%" stopColor="#0b0a09" />
          </linearGradient>
          <linearGradient id="ember" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#ff6a00" />
            <stop offset="100%" stopColor="#ffb347" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse className="steam-puff" cx="118" cy="46" rx="22" ry="12" fill="#f4e8d4" opacity="0.25" />
        <ellipse className="steam-puff steam-puff-delay" cx="138" cy="28" rx="28" ry="14" fill="#f4e8d4" opacity="0.2" />
        <ellipse className="steam-puff steam-puff-delay-2" cx="160" cy="16" rx="20" ry="10" fill="#f4e8d4" opacity="0.16" />

        <path
          d="M40 188h560"
          stroke="#ff6a00"
          strokeWidth="3"
          strokeDasharray="18 10"
          opacity="0.7"
        />
        <path d="M40 196h560" stroke="#2a2118" strokeWidth="8" />

        <path d="M92 168 58 196h28l18-28Z" fill="#ff6a00" />
        <rect x="108" y="118" width="250" height="70" rx="8" fill="url(#boiler)" stroke="#ff6a00" strokeWidth="3" />
        <rect x="128" y="72" width="28" height="46" rx="3" fill="#1a1512" stroke="#d4a24a" strokeWidth="2" />
        <rect x="136" y="48" width="12" height="24" fill="#ff6a00" />
        <circle cx="142" cy="44" r="7" fill="#ffb347" filter="url(#glow)" />

        <rect x="358" y="96" width="110" height="92" rx="4" fill="#14110e" stroke="#ff6a00" strokeWidth="3" />
        <rect x="372" y="110" width="34" height="28" fill="#ff8a1a" opacity="0.85" />
        <rect x="416" y="110" width="34" height="28" fill="#ff8a1a" opacity="0.55" />
        <rect x="372" y="148" width="78" height="8" fill="#d4a24a" />

        <rect x="468" y="128" width="78" height="60" rx="3" fill="#1b1612" stroke="#d4a24a" strokeWidth="2" />
        <rect x="478" y="138" width="24" height="16" fill="#ff6a00" />
        <rect x="510" y="138" width="24" height="16" fill="#2a2118" />

        <g className="drive-wheel">
          <circle cx="168" cy="204" r="28" fill="#0d0c0b" stroke="#ff6a00" strokeWidth="4" />
          <circle cx="168" cy="204" r="8" fill="#d4a24a" />
          <path d="M168 176v16M168 216v16M140 204h16M180 204h16" stroke="#ff6a00" strokeWidth="3" />
        </g>
        <g className="drive-wheel" style={{ animationDelay: "-1.2s" }}>
          <circle cx="248" cy="204" r="28" fill="#0d0c0b" stroke="#ff6a00" strokeWidth="4" />
          <circle cx="248" cy="204" r="8" fill="#d4a24a" />
          <path d="M248 176v16M248 216v16M220 204h16M260 204h16" stroke="#ff6a00" strokeWidth="3" />
        </g>
        <circle cx="330" cy="210" r="18" fill="#0d0c0b" stroke="#d4a24a" strokeWidth="3" />
        <circle cx="410" cy="210" r="18" fill="#0d0c0b" stroke="#d4a24a" strokeWidth="3" />
        <circle cx="500" cy="210" r="16" fill="#0d0c0b" stroke="#ff6a00" strokeWidth="3" />

        <path d="M196 204h52" stroke="#d4a24a" strokeWidth="4" />
        <rect x="150" y="154" width="70" height="8" fill="url(#ember)" opacity="0.9" />
      </svg>
    </div>
  );
}
