import type { Metadata } from "next";
import ContactForm from "@/components/sections/ContactForm";
import IntroSection from "@/components/sections/IntroSection";
import MapSection from "@/components/sections/MapSection";
import PageHero from "@/components/sections/PageHero";
import FactList from "@/components/ui/FactList";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us about your concrete formwork project. Carion works with developers and general contractors across the Lower Mainland.",
};

const link = "transition-colors hover:text-ink";

const facts: [string, React.ReactNode][] = [
  ["Head Office", `${contact.street} ${contact.city}`],
  [
    "Phone",
    <a
      key="phone"
      href={`tel:+1${contact.phone.replaceAll(".", "")}`}
      className={link}
    >
      1.{contact.phone}
    </a>,
  ],
  ["Fax", `1.${contact.fax}`],
  [
    "Email",
    <a key="email" href={`mailto:${contact.email}`} className={link}>
      {contact.email}
    </a>,
  ],
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get In Touch?"
        image="/images/contact/contact-us.webp"
        mobileImage="/images/contact/contact-us.webp"
        alt="Curved concrete stair in a gallery hall"
      />
      <IntroSection
        label="Contact us"
        text="We work with developers and general contractors on concrete formwork projects across the Lower Mainland. Whether you’re in early planning or have drawings ready, tell us about your project. We can talk through the scope, schedule and site requirements."
      >
        <FactList
          facts={facts}
          spread
          className="mt-[70px] lg:ml-[50%] lg:w-full [&>div]:py-2.5"
        />
      </IntroSection>
      <ContactForm />
      <MapSection />
    </>
  );
}
