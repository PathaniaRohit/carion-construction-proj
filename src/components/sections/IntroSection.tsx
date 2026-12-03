import Eyebrow from "@/components/ui/Eyebrow";
import ScrollRevealText from "@/components/ui/ScrollRevealText";

type Props = {
  label: string;
  text: string;
  children?: React.ReactNode;
};

export default function IntroSection({ label, text, children }: Props) {
  return (
    <section aria-label={label} className="mx-auto grid max-w-[1440px] gap-8 px-5 pt-[100px] lg:grid-cols-[200fr_680fr_500fr] lg:gap-0 lg:px-[30px]">
      <Eyebrow>{label}</Eyebrow>
      <div>
        <ScrollRevealText className="text-title text-ink/80">{text}</ScrollRevealText>
        {children}
      </div>
    </section>
  );
}
