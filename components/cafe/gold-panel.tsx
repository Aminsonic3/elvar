import { cn } from "@/lib/utils";

/**
 * Decorative espresso + liquid-gold panel background for the menu dialog.
 * Everything is vector/CSS: no raster background. The layer sits behind the
 * dialog content and is masked away from the text and controls.
 */
export function GoldPanel({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden rounded-b-[1.5rem]",
        className,
      )}
    >
      {/* Base espresso gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(130%_120%_at_0%_100%,#1d130b_0%,#120c08_36%,#080504_78%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(65%_70%_at_10%_100%,rgba(224,169,91,0.18),transparent_72%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_88%_0%,rgba(0,0,0,0.55),transparent_62%)]" />

      {/* Left liquid-gold ribbons */}
      <div className="cafe-gold-mask-left absolute inset-0 opacity-60 transition-opacity duration-500 sm:opacity-85 lg:opacity-100">
        <svg
          viewBox="0 0 760 600"
          preserveAspectRatio="xMinYMax slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient
              id="goldPanelLeftGold"
              x1="0"
              y1="0"
              x2="280"
              y2="600"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#3a2414" />
              <stop offset="0.24" stopColor="#8a5a2b" />
              <stop offset="0.44" stopColor="#e4c186" />
              <stop offset="0.54" stopColor="#fff0cf" />
              <stop offset="0.68" stopColor="#c79a58" />
              <stop offset="1" stopColor="#4a3018" />
            </linearGradient>
            <linearGradient
              id="goldPanelLeftIvory"
              x1="0"
              y1="0"
              x2="240"
              y2="600"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#fff3dc" stopOpacity="0" />
              <stop offset="0.35" stopColor="#fff3dc" stopOpacity="0.85" />
              <stop offset="0.6" stopColor="#f3ddb4" stopOpacity="0.65" />
              <stop offset="1" stopColor="#fff3dc" stopOpacity="0" />
            </linearGradient>
            <filter
              id="goldPanelLeftBlur"
              x="-40%"
              y="-20%"
              width="180%"
              height="140%"
            >
              <feGaussianBlur stdDeviation="11" />
            </filter>
          </defs>

          <g fill="none" strokeLinecap="round">
            {/* soft under-glow */}
            <path
              d="M 8 170 C 78 200 88 282 40 342 C 2 392 40 462 110 502 C 182 542 252 520 324 550"
              stroke="url(#goldPanelLeftGold)"
              strokeWidth="46"
              opacity="0.24"
              filter="url(#goldPanelLeftBlur)"
            />

            {/* broad bronze ribbon */}
            <path
              d="M 8 170 C 78 200 88 282 40 342 C 2 392 40 462 110 502 C 182 542 252 520 324 550"
              stroke="url(#goldPanelLeftGold)"
              strokeWidth="22"
              opacity="0.9"
            />

            {/* cream specular along its upper edge */}
            <path
              d="M 2 158 C 70 190 80 272 32 332 C -6 384 32 452 102 492 C 174 532 244 510 316 540"
              stroke="url(#goldPanelLeftIvory)"
              strokeWidth="2.4"
              opacity="0.75"
            />

            {/* outer edge ribbon */}
            <path
              d="M 26 -30 C -18 90 44 150 20 230 C 0 300 42 360 20 430 C 2 500 60 560 132 596"
              stroke="url(#goldPanelLeftGold)"
              strokeWidth="12"
              opacity="0.6"
            />

            {/* fine ivory arcs */}
            <path
              d="M 88 120 C 142 172 142 244 96 302 C 58 352 82 402 152 432"
              stroke="url(#goldPanelLeftIvory)"
              strokeWidth="1.2"
              opacity="0.4"
            />
            <path
              d="M 140 210 C 186 262 182 330 132 378"
              stroke="url(#goldPanelLeftIvory)"
              strokeWidth="0.9"
              opacity="0.28"
            />

            <circle cx="57" cy="474" r="1.7" fill="#fff3dc" opacity="0.8" />
            <circle cx="100" cy="392" r="1.2" fill="#fff3dc" opacity="0.55" />
            <circle cx="46" cy="318" r="1.1" fill="#f3ddb4" opacity="0.5" />
          </g>
        </svg>
      </div>

      {/* Bottom liquid-gold ribbon */}
      <div className="cafe-gold-mask-bottom absolute inset-0 opacity-55 transition-opacity duration-500 sm:opacity-80 lg:opacity-100">
        <div className="cafe-gold-mask-right absolute inset-0">
          <svg
            viewBox="0 0 760 600"
            preserveAspectRatio="xMinYMax slice"
            className="h-full w-full"
          >
          <defs>
            <linearGradient
              id="goldPanelBottomGold"
              x1="0"
              y1="600"
              x2="760"
              y2="470"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4a3018" />
              <stop offset="0.22" stopColor="#a9743c" />
              <stop offset="0.42" stopColor="#f0d6a2" />
              <stop offset="0.52" stopColor="#fff3dc" />
              <stop offset="0.68" stopColor="#c79a58" />
              <stop offset="0.86" stopColor="#6b4623" />
              <stop offset="1" stopColor="#3a2414" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="goldPanelBottomIvory"
              x1="0"
              y1="540"
              x2="760"
              y2="500"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#fff3dc" stopOpacity="0" />
              <stop offset="0.2" stopColor="#fff3dc" stopOpacity="0.8" />
              <stop offset="0.55" stopColor="#f3ddb4" stopOpacity="0.65" />
              <stop offset="1" stopColor="#fff3dc" stopOpacity="0" />
            </linearGradient>
            <filter
              id="goldPanelBottomBlur"
              x="-20%"
              y="-60%"
              width="140%"
              height="220%"
            >
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>

          <g fill="none" strokeLinecap="round">
            <path
              d="M -40 540 C 80 470 170 545 260 530 C 360 512 440 565 540 540 C 650 512 720 500 800 520"
              stroke="url(#goldPanelBottomGold)"
              strokeWidth="60"
              opacity="0.2"
              filter="url(#goldPanelBottomBlur)"
            />

            <path
              d="M -40 540 C 80 470 170 545 260 530 C 360 512 440 565 540 540 C 650 512 720 500 800 520"
              stroke="url(#goldPanelBottomGold)"
              strokeWidth="28"
              opacity="0.9"
            />

            <path
              d="M -40 526 C 80 456 170 531 260 516 C 360 498 440 551 540 526 C 650 498 720 486 800 506"
              stroke="url(#goldPanelBottomIvory)"
              strokeWidth="3"
              opacity="0.75"
            />

            <path
              d="M -20 570 C 100 520 190 575 280 560 C 380 545 460 590 570 565 C 660 545 720 540 790 552"
              stroke="url(#goldPanelBottomIvory)"
              strokeWidth="1.1"
              opacity="0.4"
            />

            <circle cx="188" cy="526" r="1.6" fill="#fff3dc" opacity="0.7" />
            <circle cx="375" cy="548" r="1.2" fill="#fff3dc" opacity="0.6" />
          </g>
        </svg>
        </div>
      </div>

      {/* Procedural grain */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.05] mix-blend-soft-light">
        <filter id="goldPanelGrain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#goldPanelGrain)" />
      </svg>

      {/* Readability scrims — keep the ribbon visible at the very edge only */}
      <div className="absolute inset-y-0 left-3 w-28 bg-gradient-to-r from-[#0b0705]/95 via-[#0b0705]/65 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b0705] via-[#0b0705]/55 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#0d0a07] via-[#0d0a07]/35 to-transparent" />

      {/* Finish: inner highlight + bottom gold rim */}
      <div className="absolute inset-x-0 top-0 h-px bg-white/5" />
      <div className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--cafe-gold)]/55 to-transparent" />
      <div className="absolute inset-x-10 bottom-0 h-10 bg-[radial-gradient(60%_100%_at_50%_100%,rgba(201,164,106,0.16),transparent_75%)]" />
    </div>
  );
}
