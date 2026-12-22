/**
 * The Karwade Financial mark: a K made from an upright and two leaves.
 * The same shapes are in public/images/logo.svg and src/app/icon.svg.
 */
export function LogoMark({
  height,
  className,
  colours = ["#173D2B", "#2F7450", "#8AC294"],
}: {
  height: number;
  className?: string;
  /** Upright, upper leaf, lower leaf. */
  colours?: [string, string, string];
}) {
  const [upright, upperLeaf, lowerLeaf] = colours;
  return (
    <svg aria-hidden width={(height * 68) / 88} height={height} viewBox="0 0 68 88" className={className}>
      <path d="M0 16C0 7 7 0 16 0H19V72C19 81 12 88 3 88H0Z" fill={upright} />
      <path d="M26 42C26 18.9 44.9 0 68 0C68 23.1 49.1 42 26 42Z" fill={upperLeaf} />
      <path d="M26 46C26 69.1 44.9 88 68 88C68 64.9 49.1 46 26 46Z" fill={lowerLeaf} />
    </svg>
  );
}
