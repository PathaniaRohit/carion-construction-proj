type Props = {
  count?: number;
  className?: string;
  /** Per-line px drop from the top, for staggered starts */
  starts?: number[];
};

// Faint vertical guides of the 200px column grid
export default function GridLines({ count = 6, className = "", starts = [] }: Props) {
  return (
    <div aria-hidden className={`pointer-events-none absolute hidden justify-between lg:flex ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          style={{ marginTop: starts[i] }}
          className="w-px bg-ink/10 mask-[linear-gradient(transparent,#000_8%,#000_92%,transparent)]"
        />
      ))}
    </div>
  );
}
