"use client";

export function BlueprintBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle architectural CAD & floor-plan watermark tuned for Struxora warm light palette */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.045]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="cad-grid-warm"
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 160 0 L 0 0 0 160"
              fill="none"
              stroke="#7A736A"
              strokeWidth="0.6"
              strokeOpacity="0.45"
            />
            <path
              d="M -4 0 L 4 0 M 0 -4 L 0 4"
              stroke="#C27A4E"
              strokeWidth="0.8"
              strokeOpacity="0.7"
            />
          </pattern>

          <pattern
            id="floor-plan-warm"
            width="640"
            height="480"
            patternUnits="userSpaceOnUse"
          >
            <rect
              x="70"
              y="60"
              width="360"
              height="260"
              fill="none"
              stroke="#1F1D1A"
              strokeWidth="1.2"
            />
            <rect
              x="76"
              y="66"
              width="348"
              height="248"
              fill="none"
              stroke="#1F1D1A"
              strokeWidth="0.5"
              strokeOpacity="0.6"
            />
            <line x1="210" y1="60" x2="210" y2="210" stroke="#1F1D1A" strokeWidth="0.9" />
            <line x1="210" y1="245" x2="210" y2="320" stroke="#1F1D1A" strokeWidth="0.9" />
            <line x1="70" y1="190" x2="155" y2="190" stroke="#1F1D1A" strokeWidth="0.9" />
            <line x1="210" y1="175" x2="315" y2="175" stroke="#1F1D1A" strokeWidth="0.9" />
            <path
              d="M 210 210 L 245 210 A 35 35 0 0 1 210 245"
              fill="none"
              stroke="#C27A4E"
              strokeWidth="0.8"
            />
            <path
              d="M 155 190 L 155 155 A 35 35 0 0 1 190 190"
              fill="none"
              stroke="#C27A4E"
              strokeWidth="0.8"
            />
            <rect
              x="120"
              y="345"
              width="240"
              height="48"
              fill="none"
              stroke="#C27A4E"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#cad-grid-warm)" />
        <rect width="100%" height="100%" fill="url(#floor-plan-warm)" />
      </svg>

      {/* Soft radial fade so center content stays ultra-clean */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.35) 60%, rgba(255, 255, 255, 0.85) 100%)",
        }}
      />
    </div>
  );
}
