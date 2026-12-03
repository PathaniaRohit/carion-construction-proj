import Image from "next/image";
import Link from "next/link";
import Clock from "@/components/ui/Clock";
import Cross from "@/components/ui/Cross";
import Reveal from "@/components/ui/Reveal";
import { contact, footerNav, social } from "@/data/site";

const link = "inline-block transition-[color,translate] duration-300 hover:translate-x-1 hover:text-paper";

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-paper">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 pt-20 pb-[30px] lg:grid-cols-[630fr_574fr] lg:gap-x-[12.75%] lg:gap-y-0 lg:px-[30px] lg:pt-[100px]">
        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact" className="text-label font-semibold text-paper/90 uppercase">
            Discuss a Project
          </h2>
          <a
            href={`mailto:${contact.email}`}
            className="group relative mt-3.5 block w-fit text-display text-paper/90 italic"
          >
            {contact.email}
            <span className="absolute inset-x-0 -bottom-1 h-px origin-right scale-x-0 bg-current transition-transform duration-700 ease-out-expo group-hover:origin-left group-hover:scale-x-100" />
          </a>

          <div className="mt-[25px] flex max-w-[505px] items-center text-paper/80 lg:-ml-[5px]">
            <Cross />
            <span className="mx-[5px] h-px flex-1 bg-paper/50" />
            <Cross />
          </div>
        </section>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-[243fr_180fr_151fr] lg:gap-0">
          <Reveal>
            <h3 className="text-lead">Contact</h3>
            <address className="mt-2.5 space-y-[5px] text-body text-paper/80 not-italic">
              <p>
                {contact.street}
                <br />
                {contact.city}
              </p>
              <p>
                T:{" "}
                <a href={`tel:+1${contact.phone.replaceAll(".", "")}`} className={link}>
                  {contact.phone}
                </a>
              </p>
              <p>F: {contact.fax}</p>
            </address>
          </Reveal>

          <Reveal as="nav" aria-labelledby="footer-nav" delay={0.08}>
            <h3 id="footer-nav" className="text-lead">Navigation</h3>
            <ul className="mt-2.5 space-y-[5px] text-body text-paper/80">
              {footerNav.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.16}>
            <h3 className="text-lead">Social networks</h3>
            <ul className="mt-2.5 space-y-[5px] text-body text-paper/80">
              {social.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener" className={link}>
                      {item.label}
                    </a>
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="relative mt-8 self-end lg:mt-[220px]">
          <Clock className="absolute -top-[37px] left-[190px] bg-smoke/30 text-paper/80" />
          <Cross className="absolute -top-2.5 left-[180px] text-paper/80" />
          <Image
            src="/images/footer.jpg"
            alt="Curved concrete stair core"
            width={180}
            height={180}
            sizes="180px"
            className="size-[180px] object-cover"
          />
          <p className="mt-2.5 text-body text-paper/50">
            Designed &amp; Developed by{" "}
            <a
              href="https://www.nirvanacanada.com/"
              target="_blank"
              rel="noopener"
              className="font-semibold tracking-[-0.03em] text-paper underline-offset-4 transition-opacity hover:underline hover:opacity-80"
            >
              NirvanaCanada
            </a>
          </p>
        </div>

        <Reveal y={60} className="self-end lg:w-[104.7%] lg:justify-self-end">
          <Image src="/images/f-logo-big.svg" alt="Carion Construction Ltd." width={601} height={204} className="w-full" />
        </Reveal>
      </div>
    </footer>
  );
}
