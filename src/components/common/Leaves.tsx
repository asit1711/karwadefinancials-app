const palettes = {
  soft: ["#A3D0A9", "#8AC294", "#6BAD7C", "#97CA9F"],
  forest: ["#1D4732", "#214D37", "#1A4330"],
  panel: ["#1F4B35", "#255740", "#1C4631"],
};

type LeavesProps = {
  /** Number of leaves in each column, from left to right. */
  columns: number[];
  palette: keyof typeof palettes;
  /** Mirror the pattern, for the left-hand side of a panel. */
  flip?: boolean;
  /** Fill the parent and crop, anchored to the bottom right. */
  fill?: boolean;
  className?: string;
};

/** The leaf pattern used behind panels. Decorative only. */
export function Leaves({ columns, palette, flip = false, fill = false, className = "" }: LeavesProps) {
  const size = 100;
  const tints = palettes[palette];
  const height = Math.max(...columns) * size;

  const leaves = columns.flatMap((count, column) =>
    Array.from({ length: count }, (_, row) => {
      const x = (flip ? columns.length - 1 - column : column) * size;
      const y = height - (row + 1) * size;
      const right = x + size;
      const bottom = y + size;
      const near = size * 0.45;
      const far = size * 0.55;
      const leansRight = (column + row) % 2 === (flip ? 1 : 0);
      const path = leansRight
        ? `M${x} ${bottom}C${x} ${y + near} ${x + near} ${y} ${right} ${y}C${right} ${y + far} ${x + far} ${bottom} ${x} ${bottom}Z`
        : `M${right} ${bottom}C${right} ${y + near} ${x + far} ${y} ${x} ${y}C${x} ${y + far} ${x + near} ${bottom} ${right} ${bottom}Z`;
      return <path key={`${column}-${row}`} d={path} fill={tints[(column * 2 + row * 3) % tints.length]} />;
    }),
  );

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${columns.length * size} ${height}`}
      preserveAspectRatio={fill ? "xMaxYMax slice" : undefined}
      className={`absolute ${className}`}
    >
      {leaves}
    </svg>
  );
}

/** A soft green panel with leaves growing in from the bottom right. */
export function LeafBackdrop({ columns = [1, 2, 3, 4, 5, 6] }: { columns?: number[] }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-4xl">
      <Leaves columns={columns} palette="soft" fill className="inset-0 size-full" />
    </div>
  );
}
