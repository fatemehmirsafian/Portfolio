"use client";

export function BlueprintBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle architectural ambient warmth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 0%, rgba(200, 169, 126, 0.06), transparent 70%), radial-gradient(ellipse 65% 45% at 15% 85%, rgba(200, 169, 126, 0.035), transparent 65%), #0A0A0C",
        }}
      />

      {/* Precision CAD millimeter grid + authentic architectural floor-plan vector sheet */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.06]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Minor CAD drafting grid */}
          <pattern
            id="cad-grid-minor"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="#C8A97E"
              strokeWidth="0.45"
              strokeOpacity="0.42"
            />
          </pattern>

          {/* Major structural module grid */}
          <pattern
            id="cad-grid-major"
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
          >
            <rect width="160" height="160" fill="url(#cad-grid-minor)" />
            <path
              d="M 160 0 L 0 0 0 160"
              fill="none"
              stroke="#F5F5F7"
              strokeWidth="0.7"
              strokeOpacity="0.55"
            />
            {/* Structural crosshair registration marks */}
            <path
              d="M -5 0 L 5 0 M 0 -5 L 0 5"
              stroke="#C8A97E"
              strokeWidth="0.8"
              strokeOpacity="0.9"
            />
          </pattern>

          {/* Repeating architectural floor-plan tile */}
          <pattern
            id="floor-plan-layer"
            width="640"
            height="480"
            patternUnits="userSpaceOnUse"
          >
            {/* Outer villa footprint walls (double-line wall thickness) */}
            <rect
              x="70"
              y="60"
              width="360"
              height="260"
              fill="none"
              stroke="#F5F5F7"
              strokeWidth="1.6"
            />
            <rect
              x="76"
              y="66"
              width="348"
              height="248"
              fill="none"
              stroke="#F5F5F7"
              strokeWidth="0.6"
              strokeOpacity="0.7"
            />

            {/* Interior structural partitions */}
            <line x1="210" y1="60" x2="210" y2="210" stroke="#F5F5F7" strokeWidth="1.2" />
            <line x1="210" y1="245" x2="210" y2="320" stroke="#F5F5F7" strokeWidth="1.2" />
            <line x1="70" y1="190" x2="155" y2="190" stroke="#F5F5F7" strokeWidth="1.1" />
            <line x1="190" y1="190" x2="210" y2="190" stroke="#F5F5F7" strokeWidth="1.1" />
            <line x1="210" y1="175" x2="315" y2="175" stroke="#F5F5F7" strokeWidth="1.1" />
            <line x1="348" y1="175" x2="430" y2="175" stroke="#F5F5F7" strokeWidth="1.1" />
            <line x1="320" y1="60" x2="320" y2="175" stroke="#F5F5F7" strokeWidth="0.9" />

            {/* Door swing arcs */}
            <path
              d="M 210 210 L 245 210 A 35 35 0 0 1 210 245"
              fill="none"
              stroke="#C8A97E"
              strokeWidth="0.75"
            />
            <path
              d="M 155 190 L 155 155 A 35 35 0 0 1 190 190"
              fill="none"
              stroke="#C8A97E"
              strokeWidth="0.75"
            />
            <path
              d="M 315 175 L 315 142 A 33 33 0 0 1 348 175"
              fill="none"
              stroke="#C8A97E"
              strokeWidth="0.75"
            />

            {/* Staircase treads */}
            <g stroke="#F5F5F7" strokeWidth="0.65" strokeOpacity="0.8">
              <rect x="332" y="78" width="82" height="72" fill="none" />
              <line x1="346" y1="78" x2="346" y2="150" />
              <line x1="360" y1="78" x2="360" y2="150" />
              <line x1="374" y1="78" x2="374" y2="150" />
              <line x1="388" y1="78" x2="388" y2="150" />
              <line x1="402" y1="78" x2="402" y2="150" />
              {/* Stair directional arrow */}
              <line x1="336" y1="114" x2="408" y2="114" stroke="#C8A97E" />
              <polyline points="401,109 408,114 401,119" fill="none" stroke="#C8A97E" />
            </g>

            {/* Sliding glazing ticks on terrace edge */}
            <g stroke="#C8A97E" strokeWidth="0.7">
              <line x1="120" y1="316" x2="290" y2="316" />
              <line x1="120" y1="324" x2="290" y2="324" />
              <line x1="205" y1="312" x2="205" y2="328" />
            </g>

            {/* Infinity courtyard terrace / pool outline */}
            <rect
              x="70"
              y="320"
              width="360"
              height="95"
              fill="none"
              stroke="#C8A97E"
              strokeWidth="0.7"
              strokeDasharray="6 4"
            />
            <rect
              x="120"
              y="345"
              width="240"
              height="48"
              fill="none"
              stroke="#C8A97E"
              strokeWidth="0.9"
            />

            {/* Column markers */}
            <g fill="#C8A97E">
              <rect x="67" y="57" width="6" height="6" />
              <rect x="207" y="57" width="6" height="6" />
              <rect x="317" y="57" width="6" height="6" />
              <rect x="427" y="57" width="6" height="6" />
              <rect x="67" y="317" width="6" height="6" />
              <rect x="427" y="317" width="6" height="6" />
            </g>

            {/* Architectural dimension lines & ticks */}
            <g stroke="#C8A97E" strokeWidth="0.6" strokeOpacity="0.8">
              <line x1="70" y1="32" x2="430" y2="32" />
              <line x1="70" y1="24" x2="70" y2="48" />
              <line x1="210" y1="24" x2="210" y2="48" />
              <line x1="430" y1="24" x2="430" y2="48" />
              {/* Tick slashes */}
              <line x1="66" y1="36" x2="74" y2="28" />
              <line x1="206" y1="36" x2="214" y2="28" />
              <line x1="426" y1="36" x2="434" y2="28" />

              {/* Vertical dimension line */}
              <line x1="468" y1="60" x2="468" y2="320" />
              <line x1="452" y1="60" x2="478" y2="60" />
              <line x1="452" y1="175" x2="478" y2="175" />
              <line x1="452" y1="320" x2="478" y2="320" />
            </g>

            {/* Drafting section cut line A-A */}
            <g stroke="#F5F5F7" strokeWidth="0.6" strokeOpacity="0.55">
              <line x1="28" y1="238" x2="510" y2="238" strokeDasharray="18 6 3 6" />
              <circle cx="28" cy="238" r="10" fill="none" stroke="#C8A97E" />
              <circle cx="510" cy="238" r="10" fill="none" stroke="#C8A97E" />
            </g>

            {/* North arrow compass detail */}
            <g transform="translate(555, 110)" stroke="#C8A97E" strokeWidth="0.75" fill="none">
              <circle cx="0" cy="0" r="24" strokeDasharray="3 3" />
              <line x1="0" y1="-34" x2="0" y2="34" />
              <line x1="-30" y1="0" x2="30" y2="0" />
              <polygon points="0,-24 -6,4 0,0 6,4" fill="#C8A97E" fillOpacity="0.35" />
            </g>

            {/* Secondary elevation study lines */}
            <g transform="translate(505, 290)" stroke="#F5F5F7" strokeWidth="0.6" strokeOpacity="0.65" fill="none">
              <rect x="0" y="0" width="98" height="122" />
              <line x1="0" y1="32" x2="98" y2="32" />
              <line x1="0" y1="64" x2="98" y2="64" />
              <line x1="0" y1="96" x2="98" y2="96" />
              <line x1="24" y1="0" x2="24" y2="122" stroke="#C8A97E" />
              <line x1="49" y1="0" x2="49" y2="122" />
              <line x1="74" y1="0" x2="74" y2="122" stroke="#C8A97E" />
            </g>

            {/* Subtle drafting arc */}
            <path
              d="M 480 430 A 90 90 0 0 1 605 340"
              fill="none"
              stroke="#C8A97E"
              strokeWidth="0.55"
              strokeDasharray="4 6"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#cad-grid-major)" />
        <rect width="100%" height="100%" fill="url(#floor-plan-layer)" />
      </svg>

      {/* Soft radial vignette fade for impeccable readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, transparent 25%, rgba(10, 10, 12, 0.58) 72%, rgba(10, 10, 12, 0.94) 100%)",
        }}
      />

      {/* Top/bottom edge grounding fades */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-obsidian to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian to-transparent" />
    </div>
  );
}
