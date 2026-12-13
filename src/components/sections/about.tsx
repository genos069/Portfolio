import { GraduationCap, Code2, Briefcase, Wrench } from "lucide-react";
import { about, education } from "@/lib/data";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";

const pillarIcons = [Code2, Briefcase, Wrench];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionLabel index="01" label="About" />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15] max-w-xl"
            >
              {about.heading}
            </h2>
            <div className="mt-6 space-y-4 text-muted leading-relaxed max-w-lg">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center justify-center size-10 rounded-[var(--radius-sm)] bg-accent-dim text-accent-soft">
                  <GraduationCap className="size-5" aria-hidden="true" />
                </div>
                <span className="font-mono-tight text-xs uppercase tracking-widest text-muted">
                  Education
                </span>
              </div>
              <h3 className="font-semibold text-lg">
                {education.institution}, {education.location}
              </h3>
              <p className="text-muted text-sm mt-1">{education.degree}</p>
              <div className="mt-5 flex items-center gap-6">
                <div>
                  <p className="font-mono-tight text-2xl font-semibold text-foreground">
                    {education.cgpa}
                  </p>
                  <p className="text-xs text-muted-2 mt-0.5">CGPA</p>
                </div>
                <div className="h-8 w-px bg-border" />
                <div>
                  <p className="font-mono-tight text-2xl font-semibold text-foreground">
                    {education.duration}
                  </p>
                  <p className="text-xs text-muted-2 mt-0.5">Duration</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <RevealGroup className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
          {about.pillars.map((p, i) => {
            const Icon = pillarIcons[i % pillarIcons.length];
            return (
              <RevealItem key={p.title}>
                <div className="h-full rounded-[var(--radius-lg)] border border-border bg-surface p-7 hover:border-border-strong transition-colors duration-300">
                  <Icon className="size-6 text-accent-soft mb-5" strokeWidth={1.75} aria-hidden="true" />
                  <h3 className="font-semibold mb-2.5 leading-snug">{p.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{p.body}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
