import type { Metadata } from "next";
import CultureSlider from "@/components/sections/CultureSlider";
import JobList from "@/components/sections/JobList";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Carion Construction. Open formwork and site positions with a team where safety comes first.",
};

// Placeholder roles from design
const jobs = [
  "Formwork Carpenter",
  "Tower Crane Rigger",
  "Formwork Carpenter",
  "Tower Crane Rigger",
  "Formwork Carpenter",
  "Tower Crane Rigger",
  "Formwork Carpenter",
].map((title) => ({ title, location: "Toronto, Ontario" }));

export default function CareersPage() {
  return (
    <>
      <PageHero
        title="Work With Us"
        image="/images/careers/careers-banner.webp"
        mobileImage="/images/careers/careers-banner.webp"
        alt="Woman working on a laptop in a bright office"
      />
      <CultureSlider />
      <JobList jobs={jobs} />
    </>
  );
}
