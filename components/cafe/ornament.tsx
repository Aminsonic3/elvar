export function CupMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10 19h22v9.5C32 34 27.9 38 22.5 38h-3C14.1 38 10 34 10 28.5V19Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M32 21.5h2.8a4.7 4.7 0 0 1 0 9.4H32"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M5.5 42h33"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M18.5 14.5c-2.2-2.1-2.2-4.2 0-6.3M24.5 14.5c-2.2-2.1-2.2-4.2 0-6.3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity=".75"
      />
    </svg>
  );
}

/** The large gold arc from the reference, drawn rather than baked in. */
export function HeroOrnament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 900 620"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-40 40C250 40 620 120 862 392"
        stroke="url(#arcGold)"
        strokeWidth="1"
      />
      <path
        d="M-20 118C250 118 590 190 818 438"
        stroke="url(#arcGold)"
        strokeWidth=".7"
        opacity=".55"
      />
      <path
        d="M0 196C240 196 560 262 774 484"
        stroke="url(#arcGold)"
        strokeWidth=".55"
        opacity=".35"
      />
      <defs>
        <linearGradient id="arcGold" x1="0" y1="0" x2="900" y2="420">
          <stop stopColor="#C9A46A" stopOpacity="0" />
          <stop offset=".45" stopColor="#E4C794" stopOpacity=".75" />
          <stop offset="1" stopColor="#C9A46A" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CornerFrame({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 90 90"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M1 89V1h88"
        stroke="currentColor"
        strokeWidth=".8"
        opacity=".55"
      />
      <path
        d="M14 89V14h75"
        stroke="currentColor"
        strokeWidth=".5"
        opacity=".3"
      />
    </svg>
  );
}

/** Brand glyph kept inline — lucide no longer ships brand icons. */
export function InstagramMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="3.2"
        y="3.2"
        width="17.6"
        height="17.6"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="17.1" cy="6.9" r="1" fill="currentColor" />
    </svg>
  );
}
