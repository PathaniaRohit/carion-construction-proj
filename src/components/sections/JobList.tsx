import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { contact } from "@/data/site";

type Job = { title: string; location: string };

const rule = "absolute inset-x-0 h-px bg-linear-to-r from-transparent via-ink/10 to-transparent";

const apply = (title: string) => `mailto:${contact.email}?subject=${encodeURIComponent(`Application — ${title}`)}`;

export default function JobList({ jobs }: { jobs: Job[] }) {
  return (
    <section aria-labelledby="jobs-title" className="mx-auto max-w-[1440px] pt-[93px] pb-[95px]">
      <div className="px-5 lg:px-[30px]">
        <Eyebrow>Opportunities</Eyebrow>
        <Reveal as="h2" id="jobs-title" className="mt-[22px] text-heading text-ink/80">
          Open Position
        </Reveal>
      </div>

      <ul className="mt-[66px]">
        {jobs.map((job, i) => (
          <Reveal
            as="li"
            key={i}
            delay={Math.min(i, 4) * 0.05}
            className="relative flex min-h-[120px] flex-wrap items-center justify-between gap-5 px-5 py-[30px] lg:pr-[195px] lg:pl-20"
          >
            {i > 0 && <span className={`${rule} top-0`} />}
            <div>
              <h3 className="text-title text-ink/80">{job.title}</h3>
              <p className="mt-[3px] text-body text-ink/80">{job.location}</p>
            </div>
            <Button href={apply(job.title)}>Apply now</Button>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
