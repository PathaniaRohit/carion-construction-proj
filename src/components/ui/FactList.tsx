type Props = {
  facts: [label: string, value: React.ReactNode][];
  /** Value pushed to the right edge instead of a fixed column */
  spread?: boolean;
  className?: string;
};

export default function FactList({ facts, spread, className = "" }: Props) {
  return (
    <dl className={`divide-y divide-ink/10 ${className}`}>
      {facts.map(([label, value]) => (
        <div
          key={label}
          className={`flex items-baseline gap-5 py-[5px] first:pt-0 last:pb-0 ${spread ? "justify-between" : ""}`}
        >
          <dt className="w-[180px] shrink-0 text-label font-semibold text-stone uppercase">{label}</dt>
          <dd className={`text-body text-ink/80 ${spread ? "text-right" : ""}`}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
