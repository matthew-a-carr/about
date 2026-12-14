const ROUTE = 'M -60 60 C 400 -20, 700 30, 900 200 S 1350 380, 1500 300';

/**
 * Decorative dashed flight route behind the hero (large screens only, where
 * it can arc over the text and behind the boarding pass), with a little plane
 * flying it. Pure SVG (SMIL) so it needs no client JS; the dashes stop and the plane
 * is hidden for reduced-motion users (see globals.css).
 */
export default function FlightPath() {
  return (
    <svg
      aria-hidden="true"
      className="flight-path pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      viewBox="0 0 1440 600"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        className="route"
        d={ROUTE}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <g className="plane">
        <animateMotion
          dur="22s"
          repeatCount="indefinite"
          rotate="auto"
          path={ROUTE}
        />
        <path
          transform="rotate(90) scale(1.4) translate(-12 -12)"
          fill="currentColor"
          d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
        />
      </g>
    </svg>
  );
}
