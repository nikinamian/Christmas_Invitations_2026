type CookieArtProps = {
  className?: string;
  icing?: string;
  sprinkle?: string;
  bite?: boolean;
};

export function CookieArt({
  className,
  icing = "#f7d7e8",
  sprinkle = "#e85d75",
  bite = false,
}: CookieArtProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="60" cy="66" rx="46" ry="42" fill="#c9843a" />
      <ellipse cx="60" cy="60" rx="46" ry="42" fill="#e2a85a" />
      <ellipse cx="60" cy="58" rx="38" ry="34" fill={icing} />
      <circle cx="42" cy="50" r="4.2" fill={sprinkle} />
      <circle cx="70" cy="46" r="3.4" fill="#7ec8a3" />
      <circle cx="58" cy="68" r="3.8" fill="#f2c14e" />
      <circle cx="78" cy="64" r="3.2" fill="#7aa2e3" />
      <circle cx="48" cy="70" r="3" fill="#fff6ea" />
      <circle cx="36" cy="62" r="2.6" fill="#e85d75" />
      <circle cx="66" cy="56" r="2.4" fill="#fff6ea" />
      {bite ? (
        <circle cx="96" cy="40" r="16" fill="#0b1d3a" />
      ) : (
        <circle cx="86" cy="40" r="7" fill="#d4924a" opacity="0.55" />
      )}
    </svg>
  );
}

export function GameArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="18" y="28" width="52" height="70" rx="8" fill="#f4e4c4" stroke="#8a4a28" strokeWidth="3" />
      <rect x="50" y="22" width="52" height="70" rx="8" fill="#fff6e8" stroke="#8a4a28" strokeWidth="3" />
      <circle cx="76" cy="48" r="7" fill="#9b1d2e" />
      <circle cx="76" cy="68" r="7" fill="#9b1d2e" />
      <path d="M68 86h16" stroke="#9b1d2e" strokeWidth="3" strokeLinecap="round" />
      <circle cx="44" cy="52" r="6" fill="#2f7d4a" />
      <circle cx="44" cy="74" r="6" fill="#2f7d4a" />
    </svg>
  );
}

export function BtcArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="60" cy="60" r="42" fill="#f2a93b" stroke="#8a4a28" strokeWidth="3" />
      <path
        d="M48 34h8v-8h8v8h6c8 0 14 5 14 12 0 5-3 9-8 11 6 2 10 6 10 12 0 8-7 13-16 13h-6v8h-8v-8h-8v-8h6V42h-6v-8Zm16 16v10h6c4 0 6-2 6-5s-2-5-6-5h-6Zm0 18v12h7c4 0 7-2 7-6s-3-6-7-6h-7Z"
        fill="#fff6e4"
      />
    </svg>
  );
}

export function EggnogArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="58" cy="104" rx="26" ry="6" fill="#3a2414" opacity="0.18" />
      <path
        d="M30 42h52c2 0 4 2 4 5v28c0 16-12 28-28 28S30 91 30 75V47c0-3 2-5 4-5Z"
        fill="#efe0c4"
        stroke="#6b3d24"
        strokeWidth="3"
      />
      <path
        d="M86 52h10c8 0 12 6 12 14s-5 14-14 14H86"
        fill="none"
        stroke="#6b3d24"
        strokeWidth="3"
      />
      <path d="M36 50h40v18c0 10-8 18-20 18s-20-8-20-18V50Z" fill="#f6edd8" />
      <ellipse cx="56" cy="50" rx="20" ry="6" fill="#fff8ea" />
      <circle cx="50" cy="48" r="2" fill="#c4a06a" />
      <circle cx="60" cy="47" r="1.6" fill="#8d1d28" />
      <path d="M48 36c4-8 12-8 16 0" fill="none" stroke="#8d1d28" strokeWidth="2" />
    </svg>
  );
}

export function SquishyArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="60" cy="108" rx="28" ry="6" fill="#000" opacity="0.18" />
      <path
        d="M28 70c0-24 14-42 32-42s32 18 32 42c0 18-12 30-32 30S28 88 28 70Z"
        fill="#ff8fb8"
      />
      <path
        d="M36 66c2-16 12-28 24-28 4 10-2 22-10 30-6 6-12 6-14-2Z"
        fill="#ffd0e2"
        opacity="0.8"
      />
      <circle cx="48" cy="68" r="5" fill="#3b2430" />
      <circle cx="72" cy="68" r="5" fill="#3b2430" />
      <circle cx="50" cy="66" r="1.6" fill="#fff" />
      <circle cx="74" cy="66" r="1.6" fill="#fff" />
      <path
        d="M52 80c4 5 12 5 16 0"
        fill="none"
        stroke="#3b2430"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="40" cy="76" r="5" fill="#ff6f9d" opacity="0.55" />
      <circle cx="80" cy="76" r="5" fill="#ff6f9d" opacity="0.55" />
    </svg>
  );
}
