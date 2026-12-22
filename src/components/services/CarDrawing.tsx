export function CarDrawing({ road = false, className = "" }: { road?: boolean; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 260 118" className={className}>
      {road && <path d="M0 110H260" stroke="#8AC294" strokeWidth="3" strokeLinecap="round" />}
      <path
        d="M14 74C14 60 22 54 38 51L68 27C75 21 82 19 92 19H150C161 19 169 22 176 29L199 50C229 53 247 59 247 76V85C247 89 244 92 240 92H21C17 92 14 89 14 85Z"
        className="fill-action"
      />
      <path d="M57 50L79 33C83 30 86 29 91 29H117V50Z" className="fill-mint" />
      <path d="M126 29H149C156 29 160 31 165 35L181 50H126Z" className="fill-mint" />
      <path d="M121 56V84" strokeWidth="2" className="stroke-forest" />
      <path d="M130 62H142" strokeWidth="3" strokeLinecap="round" className="stroke-mint" />
      <rect x="234" y="64" width="13" height="9" rx="4" className="fill-gold" />
      {[68, 194].map((x) => (
        <g key={x}>
          <circle cx={x} cy="91" r="19" className="fill-forest" />
          <circle cx={x} cy="91" r="8" className="fill-sage" />
        </g>
      ))}
    </svg>
  );
}
