const leaves = [
  { turn: 0, colour: "#8AC294" },
  { turn: 90, colour: "#6BAD7C" },
  { turn: 180, colour: "#A3D0A9" },
  { turn: 270, colour: "#2F7450" },
];

/** Four leaves around a centre. A site motif, separate from the logo. */
export function LeafMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 200" className={className}>
      {leaves.map((leaf) => (
        <path
          key={leaf.turn}
          transform={`rotate(${leaf.turn} 100 100)`}
          d="M100 100C100 55 60 14 14 14C14 60 55 100 100 100Z"
          fill={leaf.colour}
        />
      ))}
    </svg>
  );
}
