import Eyebrow from "@/components/ui/Eyebrow";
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

// Grid x, drop and overhang in design px; the right four run on into Featured
const lines = [
  { left: "15.97%", top: 0, bottom: -39 },
  { left: "29.86%", top: 0, bottom: -68 },
  { left: "43.75%", top: 0, bottom: 0, through: true },
  { left: "57.64%", top: 0, bottom: 0, through: true },
  { left: "71.53%", top: 79, bottom: 0, through: true },
  { left: "85.42%", top: 108, bottom: 0, through: true },
];

export default function ApproachGrid() {
  return (
    <section aria-labelledby="approach-title" className="relative mx-auto max-w-[1440px] px-5 pt-[150px] lg:h-[700px] lg:px-[30px]">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[150px] bottom-0 hidden lg:block">
        {lines.map((line) => (
          <span
            key={line.left}
            style={{ left: line.left, top: line.top, bottom: line.bottom }}
            className={`absolute w-px bg-ink/10 ${
              line.through
                ? "mask-[linear-gradient(transparent,#000_8%)]"
                : "mask-[linear-gradient(transparent,#000_8%,#000_92%,transparent)]"
            }`}
          />
        ))}
      </div>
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
