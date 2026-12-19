export function HollyCorner({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 40c10-2 16-10 18-20 8 8 18 10 28 8-6 10-6 20 0 30-12-4-22-2-30 6-2-10-8-18-16-24Z"
        fill="#2f4a32"
      />
      <path
        d="M18 28c6 2 10 8 10 14-6-2-12-2-18 2 2-6 4-12 8-16Z"
        fill="#3f6844"
      />
      <circle cx="28" cy="30" r="4.2" fill="#8d1d28" />
      <circle cx="36" cy="26" r="3.6" fill="#a32632" />
      <circle cx="32" cy="36" r="3.4" fill="#7a1822" />
    </svg>
  );
}

export function SnowflakeMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M16 3v26M4.8 9.5l22.4 13M4.8 22.5l22.4-13" />
        <path d="M16 8l-3 2M16 8l3 2M16 24l-3-2M16 24l3-2" />
        <path d="M8.2 12.2l.4 3.4M8.2 12.2l3.2-1.2M23.8 19.8l-.4-3.4M23.8 19.8l-3.2 1.2" />
        <path d="M8.2 19.8l.4-3.4M8.2 19.8l3.2 1.2M23.8 12.2l-.4 3.4M23.8 12.2l-3.2-1.2" />
      </g>
    </svg>
  );
}

export function PaperGrain() {
  return (
    <svg className="paper-grain-defs" aria-hidden="true" focusable="false">
      <filter id="paperFiber">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves="4"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
    </svg>
  );
}
