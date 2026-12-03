import Cross from "./Cross";

type Props = {
  children: React.ReactNode;
  as?: "p" | "h2";
  id?: string;
  className?: string;
  centered?: boolean;
};

export default function Eyebrow({ children, as: Tag = "p", id, className = "", centered }: Props) {
  return (
    <Tag id={id} className={`flex h-fit items-center gap-3 text-body uppercase ${centered ? "justify-center" : ""} ${className}`}>
      <Cross className="rotate-45" />
      {children}
      {centered && <Cross className="rotate-45" />}
    </Tag>
  );
}
