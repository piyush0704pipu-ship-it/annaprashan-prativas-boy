import './AlpanaMotifs.css'

/**
 * Corner Alpana ornament inspired by traditional Bengali rice-paste floor motifs.
 * Uses clean hairline curves, teardrop petals, and sindoor bindu accents.
 */
export function AlpanaCorner({
  position = 'tl',
  className = '',
  primaryColor = '#c79a3b',
  accentColor = '#b4261c',
}) {
  return (
    <svg
      className={`alpana-corner alpana-corner--${position} ${className}`.trim()}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      {/* Outer hairline bracket */}
      <path
        d="M8 112V28C8 17 17 8 28 8H112"
        stroke={primaryColor}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M16 96V34C16 24 24 16 34 16H96"
        stroke={accentColor}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Corner quarter-lotus fan */}
      <path
        d="M16 52C28 42 42 28 52 16"
        stroke={primaryColor}
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.78"
      />
      <path
        d="M18 18C26 20 34 26 38 38C26 34 20 26 18 18Z"
        fill={accentColor}
        fillOpacity="0.16"
        stroke={accentColor}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M17 31C23 32 28 36 30 43C23 41 19 37 17 31Z"
        fill={primaryColor}
        fillOpacity="0.2"
        stroke={primaryColor}
        strokeWidth="0.85"
      />
      <path
        d="M31 17C37 19 41 23 43 30C36 28 32 23 31 17Z"
        fill={primaryColor}
        fillOpacity="0.2"
        stroke={primaryColor}
        strokeWidth="0.85"
      />

      {/* Graceful vine scrolls along arms */}
      <path
        d="M52 16C62 12 72 16 78 21C71 24 62 23 55 19"
        stroke={primaryColor}
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.68"
      />
      <path
        d="M16 52C12 62 16 72 21 78C24 71 23 62 19 55"
        stroke={primaryColor}
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.68"
      />

      {/* Teardrop alpana dots */}
      <circle cx="24" cy="24" r="2.2" fill={accentColor} opacity="0.75" />
      <circle cx="88" cy="18" r="1.8" fill={primaryColor} opacity="0.72" />
      <circle cx="18" cy="88" r="1.8" fill={primaryColor} opacity="0.72" />
      <circle cx="48" cy="48" r="1.7" fill={accentColor} opacity="0.45" />
      <circle cx="62" cy="29" r="1.3" fill={primaryColor} opacity="0.58" />
      <circle cx="29" cy="62" r="1.3" fill={primaryColor} opacity="0.58" />
      <circle cx="102" cy="10" r="1.5" fill={accentColor} opacity="0.5" />
      <circle cx="10" cy="102" r="1.5" fill={accentColor} opacity="0.5" />
    </svg>
  )
}

/**
 * Symmetrical Bengali Lotus (Padma) emblem.
 * Supports "seal" (8-petal medallion for the envelope) and "divider" (open lotus crest).
 */
export function LotusCrest({
  variant = 'divider',
  className = '',
  primaryColor = '#c79a3b',
  accentColor = '#b4261c',
  fillColor = '#fcf4e6',
}) {
  if (variant === 'seal') {
    return (
      <svg
        className={`lotus-crest lotus-crest--seal ${className}`.trim()}
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden="true"
      >
        {/* Inner dotted alpana ring */}
        <circle
          cx="40"
          cy="40"
          r="30"
          stroke={primaryColor}
          strokeWidth="1.2"
          strokeDasharray="1.8 3.6"
          opacity="0.9"
        />
        <circle
          cx="40"
          cy="40"
          r="25"
          stroke={primaryColor}
          strokeWidth="0.9"
          opacity="0.65"
        />

        {/* 8-petal traditional lotus rosette */}
        <g transform="translate(40 40)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <path
              key={angle}
              d="M0 -21C4.6 -14.5 5.2 -7.2 0 -3.2C-5.2 -7.2 -4.6 -14.5 0 -21Z"
              transform={`rotate(${angle})`}
              fill={angle % 90 === 0 ? fillColor : primaryColor}
              fillOpacity={angle % 90 === 0 ? '0.96' : '0.32'}
              stroke={primaryColor}
              strokeWidth="1.05"
              strokeLinejoin="round"
            />
          ))}
          <circle r="7.5" fill={accentColor} stroke={primaryColor} strokeWidth="1.35" />
          <circle r="3.4" fill={fillColor} opacity="0.92" />
          <circle r="1.4" fill={accentColor} />
        </g>
      </svg>
    )
  }

  return (
    <svg
      className={`lotus-crest lotus-crest--divider ${className}`.trim()}
      viewBox="0 0 100 54"
      fill="none"
      aria-hidden="true"
    >
      {/* Flanking leaf tendrils */}
      <path
        d="M12 42C24 44 33 38 38 32"
        stroke={primaryColor}
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M88 42C76 44 67 38 62 32"
        stroke={primaryColor}
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M21 39C25 34 31 33 35 36C31 40 25 41 21 39Z"
        fill={primaryColor}
        fillOpacity="0.22"
        stroke={primaryColor}
        strokeWidth="0.9"
      />
      <path
        d="M79 39C75 34 69 33 65 36C69 40 75 41 79 39Z"
        fill={primaryColor}
        fillOpacity="0.22"
        stroke={primaryColor}
        strokeWidth="0.9"
      />

      {/* Lotus petals */}
      <path
        d="M50 40C36 39 27 31 25 22C34 22 43 28 50 40Z"
        fill={accentColor}
        fillOpacity="0.14"
        stroke={primaryColor}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M50 40C64 39 73 31 75 22C66 22 57 28 50 40Z"
        fill={accentColor}
        fillOpacity="0.14"
        stroke={primaryColor}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M50 39C38 33 33 21 36 12C43 16 48 26 50 39Z"
        fill={accentColor}
        fillOpacity="0.2"
        stroke={accentColor}
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
      <path
        d="M50 39C62 33 67 21 64 12C57 16 52 26 50 39Z"
        fill={accentColor}
        fillOpacity="0.2"
        stroke={accentColor}
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
      {/* Central hero petal */}
      <path
        d="M50 40C42 29 42 15 50 6C58 15 58 29 50 40Z"
        fill={fillColor}
        stroke={accentColor}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M50 34V14"
        stroke={primaryColor}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Base bindu dots */}
      <circle cx="50" cy="46" r="2.2" fill={accentColor} opacity="0.82" />
      <circle cx="41" cy="45" r="1.4" fill={primaryColor} opacity="0.75" />
      <circle cx="59" cy="45" r="1.4" fill={primaryColor} opacity="0.75" />
    </svg>
  )
}

/**
 * Subtle traditional Shankha (conch shell) silhouette motif.
 */
export function ShankhaMotif({
  flipped = false,
  className = '',
  strokeColor = '#c79a3b',
  fillColor = 'transparent',
}) {
  return (
    <svg
      className={`shankha-motif ${flipped ? 'shankha-motif--flipped' : ''} ${className}`.trim()}
      viewBox="0 0 64 38"
      fill="none"
      aria-hidden="true"
    >
      {/* Conch body tapering to spiral tip */}
      <path
        d="M6 21C11 11 22 6 34 8C42 9.4 48 13.5 52 17C54.6 19.3 58 20.5 60 21C57.5 22.8 54 25.5 49 27.6C41.5 30.8 31 31.8 21.5 29.4C14 27.6 9.2 24.4 6 21Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Delicate lip opening */}
      <path
        d="M15 24.2C21.5 20.6 29.8 20.2 38.2 22.8C33.8 26.2 26.5 27.5 19.5 26.2"
        stroke={strokeColor}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.78"
      />
      {/* Inner spiral whorl arcs */}
      <path
        d="M36 9.5C33 13 33.2 17.4 36.2 20.2"
        stroke={strokeColor}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M43.5 12.2C41.2 15 41.4 18.2 44 20.4"
        stroke={strokeColor}
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.68"
      />
      <path
        d="M50 15.8C48.6 17.6 48.8 19.6 50.6 21"
        stroke={strokeColor}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.65"
      />
      {/* Subtle soundwave dot accents near mouth */}
      <circle cx="9.5" cy="14" r="1.15" fill={strokeColor} opacity="0.58" />
      <circle cx="4.5" cy="17.5" r="1" fill={strokeColor} opacity="0.45" />
    </svg>
  )
}

/**
 * Circular Alpana halo watermark placed softly behind the Ayush title reveal.
 */
export function AlpanaHalo({ className = '' }) {
  const petals = Array.from({ length: 16 }, (_, index) => index * 22.5)
  const dots = Array.from({ length: 24 }, (_, index) => index * 15)

  return (
    <svg
      className={`alpana-halo ${className}`.trim()}
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="180" cy="180" r="168" stroke="#c79a3b" strokeWidth="1" opacity="0.52" />
      <circle
        cx="180"
        cy="180"
        r="156"
        stroke="#b4261c"
        strokeWidth="0.8"
        strokeDasharray="2 7"
        opacity="0.42"
      />
      <circle cx="180" cy="180" r="126" stroke="#c79a3b" strokeWidth="0.9" opacity="0.45" />

      <g transform="translate(180 180)">
        {petals.map((angle) => (
          <path
            key={angle}
            d="M0 -150C8 -139 8 -130 0 -126C-8 -130 -8 -139 0 -150Z"
            transform={`rotate(${angle})`}
            stroke="#c79a3b"
            strokeWidth="0.9"
            fill="#e8b08a"
            fillOpacity="0.1"
          />
        ))}
        {dots.map((angle) => (
          <circle
            key={angle}
            cx="0"
            cy="-162"
            r="1.6"
            transform={`rotate(${angle})`}
            fill="#b4261c"
            opacity="0.34"
          />
        ))}
      </g>
    </svg>
  )
}
