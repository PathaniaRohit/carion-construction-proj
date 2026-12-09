import type { Metadata } from "next";
import ApproachGrid from "@/components/sections/ApproachGrid";
import CallToAction from "@/components/sections/CallToAction";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import IntroSection from "@/components/sections/IntroSection";
import OriginSection from "@/components/sections/OriginSection";
import PageHero from "@/components/sections/PageHero";
import FactList from "@/components/ui/FactList";
import { projectDetails } from "@/data/projectDetails";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "About",
  description:
    "Based in Delta, BC, Carion specializes in concrete formwork for residential, mixed-use and commercial projects across the Lower Mainland.",
};

const facts: [string, string][] = [
  ["Head Office", "Delta, BC"],
  ["Founded", "(2012)"],
  ["Office Address", "7441 Vantage Way"],
  ["Recognition", "2019 VRCA Silver Award · Vancouver House"],
];

// All 15 in list order; richer caption data where the index has it
const featured = projectDetails.map((detail) => {
  const listed = projects.find((p) => p.slug === detail.slug);
  return {
    ...detail,
    category: listed?.category ?? detail.type,
    year: listed?.year ?? detail.year,
  };
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={"What We\nBuild On"}
        image="/images/about/About1.jpg"
        mobileImage="/images/about/About1.jpg"
        alt="People meeting in a glass-roofed heritage atrium"
      />
      <IntroSection
        label="About Carion"
        text="Based in Delta, BC, Carion specializes in concrete formwork for residential, mixed-use and commercial projects across the Lower Mainland. We work with developers and general contractors from early planning through construction."
      >
        <FactList facts={facts} spread className="mt-[50px]" />
      </IntroSection>
      <OriginSection />
      <ApproachGrid />
      <FeaturedProjects projects={featured} />
      <CallToAction />
    </>
  );
}
