/**
 * "AI CENTRE OF EXCELLENCE" tagline that always spans exactly the width of the
 * logo above it. It is drawn as SVG text with a fixed textLength, so the letters
 * spread out to fill the width at every screen size and in any fallback font.
 *
 * Use it inside a container that is as wide as the logo (e.g. inline-flex flex-col),
 * and set its colour with a text-* class: <CentreTagline className="text-muted-foreground" />
 */
export function CentreTagline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1138 54"
      aria-hidden="true"
      // w-0 + min-w-full: take the logo's width without making the container wider
      className={`block h-auto w-0 min-w-full ${className}`}
      style={{ aspectRatio: "1138 / 54" }}
    >
      <text
        x="4"
        y="52"
        textLength="1127"
        lengthAdjust="spacing"
        fill="currentColor"
        fontFamily="Helvetica, Arial, sans-serif"
        fontSize="70"
      >
        AI CENTRE OF EXCELLENCE
      </text>
    </svg>
  );
}
