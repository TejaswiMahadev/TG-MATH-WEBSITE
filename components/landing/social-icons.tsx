// Vector (SVG) social icons: they stay sharp at any size or zoom level.
type IconProps = { className?: string };

const svgProps = {
  viewBox: "0 0 48 48",
  "aria-hidden": true,
  focusable: false,
} as const;

export function LinkedInIcon({ className }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <rect x="4" y="4" width="40" height="40" rx="9" fill="#0A66C2" />
      <path
        transform="translate(8 8) scale(1.333)"
        fill="#fff"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"
      />
    </svg>
  );
}

export function XIcon({ className }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <rect x="4" y="4" width="40" height="40" rx="9" fill="#111" />
      <path
        transform="translate(15 15) scale(0.75)"
        fill="#fff"
        d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
      />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <defs>
        <radialGradient id="ig-warm" cx="0.3" cy="1.05" r="1.2">
          <stop offset="0" stopColor="#FFDD55" />
          <stop offset="0.45" stopColor="#FF543E" />
          <stop offset="1" stopColor="#C837AB" />
        </radialGradient>
        <linearGradient id="ig-cool" x1="0" y1="0" x2="0.7" y2="0.7">
          <stop offset="0" stopColor="#3771C8" />
          <stop offset="1" stopColor="#3771C8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="11" fill="url(#ig-warm)" />
      <rect x="4" y="4" width="40" height="40" rx="11" fill="url(#ig-cool)" />
      <rect x="13" y="13" width="22" height="22" rx="6.5" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="24" cy="24" r="5.5" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="31" cy="17" r="1.9" fill="#fff" />
    </svg>
  );
}

export function YouTubeIcon({ className }: IconProps) {
  return (
    <svg {...svgProps} className={className}>
      <defs>
        <linearGradient id="yt-red" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F24955" />
          <stop offset="1" stopColor="#E92D3C" />
        </linearGradient>
      </defs>
      <rect x="2" y="8" width="44" height="32" rx="9" fill="url(#yt-red)" />
      <path d="M19 16.5 32 24l-13 7.5Z" fill="#fff" />
    </svg>
  );
}
