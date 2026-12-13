import { Briefcase } from "lucide-react";
import { experience, formatMonthYear, formatDateLong } from "@/lib/data";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative py-28 lg:py-36 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionLabel index="04" label="Experience" />

        <Reveal className="mt-8 max-w-xl">
          <h2 id="experience-heading" className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15]">
            Experience i gained.
          </h2>
        </Reveal>

        <ol className="mt-14 relative border-l border-border ml-4 sm:ml-5 flex flex-col gap-10">
          {experience.map((job, i) => (
            <li key={`${job.company}-${job.startDate}`} className="relative pl-8 sm:pl-10">
              <span
                  aria-hidden="true"
                  className="absolute -left-4 sm:-left-5 top-0 flex items-center justify-center size-8 sm:size-10 rounded-[var(--radius-sm)] border border-border bg-surface-raised text-accent-soft"
                >
                  <Briefcase className="size-4" />
                </span>
              <Reveal delay={i * 0.1}>
                  <article className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 lg:p-8 hover:border-border-strong transition-colors duration-300">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-lg leading-snug">{job.role}</h3>
                        <p className="text-muted text-sm mt-1">{job.company}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {job.type && (
                          <span className="rounded-full border border-border bg-surface-raised px-3 py-1 font-mono-tight text-[11px] text-muted">
                            {job.type}
                          </span>
                        )}
                        <span className="font-mono-tight text-xs text-accent-soft">
                          <time dateTime={job.startDate} title={formatDateLong(job.startDate)}>
                            {formatMonthYear(job.startDate)}
                          </time>
                          {" – "}
                          {job.endDate ? (
                            <time dateTime={job.endDate} title={formatDateLong(job.endDate)}>
                              {formatMonthYear(job.endDate)}
                            </time>
                          ) : (
                            "Present"
                          )}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-5 flex flex-col gap-2.5">
                      {job.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-muted leading-relaxed">
                          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-soft" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <ul aria-label="Technologies used" className="mt-6 pt-5 border-t border-border flex flex-wrap gap-2">
                      {job.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full bg-surface-raised border border-border px-3 py-1 font-mono-tight text-[11px] text-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
