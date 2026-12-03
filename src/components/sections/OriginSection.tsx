import CropMarks from "@/components/ui/CropMarks";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import RevealImage from "@/components/ui/RevealImage";

const rule = "absolute -inset-x-5 h-px bg-linear-to-r from-transparent via-ink/10 to-transparent lg:-inset-x-[235px]";
const sideLabel = "absolute top-1/2 hidden w-[230px] -translate-y-1/2 text-center text-label font-semibold uppercase min-[1400px]:block";

export default function OriginSection() {
  return (
    <section aria-labelledby="origin-title" className="mx-auto max-w-[1440px] overflow-hidden px-5 pt-[150px] lg:px-[30px]">
      <Eyebrow>Our history</Eyebrow>
      <Reveal as="h2" id="origin-title" className="mt-[22px] text-title text-ink/80">
        Before there was Carion
      </Reveal>

      <div className="mt-16 grid gap-12 lg:mt-[118px] lg:ml-[14.5%] lg:w-[71%] lg:grid-cols-[380px_216px] lg:items-end lg:justify-between">
        <Reveal className="space-y-[26px] text-body">
          <p className="text-ink/80">
            Bill Iles, Peter Vanagan, Sean Lariviere and Steve Cameron founded Carion Construction in 2012. Between them,
            they brought more than 100 years of experience in concrete formwork and professional engineering.
          </p>
          <p className="bg-linear-[120deg] from-ink to-stone to-95% bg-clip-text text-transparent opacity-80">
            Bill, Steve and Sean have worked together for more than 20 years. Several crew members have also worked with
            members of the leadership team for decades. Carion started as a new company, but many of the people behind it
            already knew how to work together.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="text-ink/80">
          <p className="text-label font-semibold uppercase">Since</p>
          <p className="-mt-1 text-[80px] leading-none tracking-[-0.05em] italic">(2012)</p>
        </Reveal>
      </div>

      <figure className="relative mx-auto mt-24 max-w-[970px] py-[5px] lg:mt-[195px]">
        <span className={`${rule} top-0`} />
        <span className={`${rule} bottom-0`} />
        <span className="relative block">
          <CropMarks />
          <RevealImage
            src="/images/about/About2.jpg"
            alt="Carion crew in high-visibility vests on a rebar deck"
            sizes="(min-width: 1024px) 970px, 100vw"
            className="aspect-[970/410]"
          />
        </span>
        <figcaption className={`${sideLabel} right-[calc(100%+5px)]`}>(Carion)</figcaption>
        <p className={`${sideLabel} left-[calc(100%+5px)]`}>(14 years in)</p>
      </figure>
    </section>
  );
}
