type Props = {
  count?: number;
  className?: string;
};

// Faint vertical guides of the 200px column grid
export default function GridLines({ count = 6, className = "" }: Props) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute hidden justify-between mask-[linear-gradient(transparent,#000_8%,#000_92%,transparent)] lg:flex ${className}`}
    >
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="w-px bg-ink/10" />
      ))}
    </div>
  );
}
