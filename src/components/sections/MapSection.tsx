import Reveal from "@/components/ui/Reveal";
import { contact } from "@/data/site";

const embed =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2610.2905789624283!2d-123.0185087!3d49.138107100000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5485dfaa5fa18a65%3A0x6c4eef4a77646a17!2sCarion%20Construction%20Ltd!5e0!3m2!1sen!2sin!4v1796225384414!5m2!1sen!2sin";

export default function MapSection() {
  return (
    <section aria-label="Head office map" className="mx-auto max-w-[1440px] px-5 pt-24 pb-[60px] lg:px-[37px]">
      <Reveal
        as="figure"
        className="relative aspect-square [container-type:size] sm:aspect-[1366/540]"
      >
        <iframe
          src={embed}
          title={`Map of Carion head office at ${contact.street}, ${contact.city}`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="size-full grayscale"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2 h-[34px] w-[130px] backdrop-brightness-70 backdrop-contrast-250 [@container(width>=400px)_and_(height>=300px)]:h-36 [@container(width>=400px)_and_(height>=300px)]:w-[min(252px,calc(60%-12px))] [@container(height<341px)]:max-h-32"
        />
      </Reveal>
    </section>
  );
}
