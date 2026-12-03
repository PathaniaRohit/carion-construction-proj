import type { Metadata } from "next";
import CallToAction from "@/components/sections/CallToAction";
import ProjectIndex from "@/components/sections/ProjectIndex";
import { projectDetails } from "@/data/projectDetails";

export const metadata: Metadata = {
  title: "Projects",
  description: "Residential, mixed-use and commercial towers Carion has formed across the Lower Mainland.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectIndex projects={projectDetails} />
      <CallToAction />
    </>
  );
}
