import Eyebrow from "@/components/ui/Eyebrow";
import GridLines from "@/components/ui/GridLines";
import Reveal from "@/components/ui/Reveal";

// Staggered across the 1440 grid on desktop
const steps = [
  {
    title: "Plan Early",
    text: "We look at access, sequencing, and formwork requirements early so the team can plan around the realities of the site.",
    place: "lg:top-[220px] lg:left-[29.86%]",
  },
  {
    title: "Work Safely",
    text: "We account for safe access and working conditions when planning how the formwork goes up and comes down.",
    place: "lg:top-[334px] lg:left-[71.53%]",
  },
  {
    title: "Build Precisely",
    text: "We check dimensions, alignment, and elevations before the pour, when adjustments are still possible.",
    place: "lg:top-[414px] lg:left-[15.97%]",
  },
  {
    title: "Stay Coordinated",
    text: "We keep in touch with the general contractor and adjacent trades as site conditions and schedules change.",
    place: "lg:top-[528px] lg:left-[57.71%]",
  },
];

export default function ApproachGrid() {
  return (
    <section aria-labelledby="approach-title" className="relative mx-auto max-w-[1440px] px-5 pt-[150px] lg:h-[700px] lg:px-[30px]">
      <GridLines className="top-[150px] right-[14.58%] bottom-0 left-[15.97%]" />
      <Eyebrow as="h2" id="approach-title">
        Our approach
      </Eyebrow>

      <ol className="mt-12 grid gap-12 sm:grid-cols-2 lg:mt-0">
        {steps.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 0.08} className={`flex items-start lg:absolute ${step.place}`}>
            <span className="text-label font-semibold uppercase italic opacity-80">(0{i + 1})</span>
            <div className="max-w-[320px]">
              <h3 className="text-heading whitespace-nowrap">{step.title}</h3>
              <p className="mt-2.5 text-body text-ink/80">{step.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
