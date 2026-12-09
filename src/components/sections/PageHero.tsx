import Cross from "@/components/ui/Cross";
import ParallaxImage from "@/components/ui/ParallaxImage";
import Reveal from "@/components/ui/Reveal";

type Props = {
  title: string;
  image: string;
  mobileImage?: string;
  alt: string;
  meta?: string[];
};

export default function PageHero({ title, image, mobileImage, alt, meta }: Props) {
  return (
    <section className="relative h-svh min-h-[600px] overflow-hidden bg-ink text-paper/80">
      <ParallaxImage src={image} mobileSrc={mobileImage} alt={alt} strength={8} priority />
      <div className="absolute inset-0 bg-black/40" />

      {meta && (
        <Reveal
          as="ul"
          delay={0.4}
          y={16}
          className="absolute inset-x-5 top-1/2 flex -translate-y-1/2 flex-wrap justify-between gap-x-6 gap-y-2 text-body uppercase lg:inset-x-[max(30px,calc((100%_-_1440px)/2_+_30px))] lg:flex-nowrap"
        >
          <li className="italic">{meta[0]}</li>
          <li aria-hidden className="hidden items-center lg:flex">
            <Cross />
          </li>
          {meta.slice(1).map((text, i) => (
            <li key={text} className={i ? "italic" : ""}>
              {text}
            </li>
          ))}
        </Reveal>
      )}

      <Reveal
        as="h1"
        delay={0.2}
        y={40}
        // Always above the fold: play on load, not on scroll (one-line mobile titles never fired)
        whileInView={undefined}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-[50px] left-5 max-w-[710px] pr-5 text-hero whitespace-pre-line text-paper lg:left-[max(30px,calc((100%_-_1440px)/2_+_30px))]"
      >
        {title}
      </Reveal>
    </section>
  );
}
