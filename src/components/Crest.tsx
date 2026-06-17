/**
 * Crest blocks for the matchday hero. The Swansea side uses a swan glyph
 * (placeholder for the official crest asset, which the club must supply for
 * production — [CREST ASSET — to supply]). The opponent uses a neutral shield
 * placeholder since opponents change each fixture.
 */

export function SwanCrest({
  className = "",
  title = "Swansea City",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={title}
      className={className}
    >
      <title>{title}</title>
      {/* Stylised swan — placeholder glyph for the official crest. */}
      <path
        fill="currentColor"
        d="M71 22c-7-6-17-7-25-3-9 4-15 13-15 23 0 4 1 8 3 11-6 2-11 7-13 14-1 3 1 6 4 6h45c12 0 22-9 23-21 1-9-3-17-10-22 2-3 3-7 2-10-1-4-5-6-9-5l-2 1c-1-3-3-6-6-7 3 4 4 8 3 12l-2 2c-3-3-7-5-11-5 6 1 11 5 13 11l1 3c-4 1-8 0-11-3l-2-2c1-5 6-9 12-9 4 0 8 2 11 4l1-1c-4-3-9-5-14-5 2-1 5-2 7-1 4 0 8 2 11 5 0-3-2-6-5-8z"
      />
      {/* Eye accent */}
      <circle cx="62" cy="30" r="2.2" fill="var(--color-swans-white)" />
    </svg>
  );
}

export function OpponentCrest({
  abbr,
  className = "",
}: {
  abbr: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={`Opponent crest ${abbr}`}
      className={className}
    >
      <title>{`Opponent — ${abbr}`}</title>
      <path
        d="M50 8 86 20v30c0 24-16 37-36 44C30 87 14 74 14 50V20z"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <text
        x="50"
        y="58"
        textAnchor="middle"
        fontSize="20"
        fontFamily="var(--font-mono)"
        fill="currentColor"
        opacity="0.85"
      >
        {abbr.replace(/[[\]]/g, "")}
      </text>
    </svg>
  );
}
