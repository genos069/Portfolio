import { technologies, type Technology } from "@/lib/data";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";
import { TechIcon } from "@/components/ui/tech-icon";
import { cn } from "@/lib/utils";

function TechPill({ tech }: { tech: Technology }) {
  return (
    <li className="flex h-14 shrink-0 items-center gap-3 rounded-full border border-border bg-surface px-5 text-sm font-medium text-muted hover:text-foreground hover:border-border-strong transition-colors duration-300">
      <TechIcon icon={tech.icon} name={tech.name} className="size-5" />
      <span className="whitespace-nowrap">{tech.name}</span>
    </li>
  );
}

function MarqueeRow({ items, reverse = false }: { items: Technology[]; reverse?: boolean }) {
  return (
    <div className="marquee group relative flex overflow-hidden">
      <div
        className={cn(
          "marquee-track flex w-max gap-4 pr-4 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
      >
        <ul className="flex gap-4" aria-label={reverse ? "Technologies, continued" : "Technologies"}>
          {items.map((tech) => (
            <TechPill key={tech.name} tech={tech} />
          ))}
        </ul>
        {/* Duplicate for a seamless loop — hidden from assistive tech */}
        <ul className="marquee-duplicate flex gap-4" aria-hidden="true">
          {items.map((tech) => (
            <TechPill key={tech.name} tech={tech} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Skills() {
  const half = Math.ceil(technologies.length / 2);
  const rowOne = technologies.slice(0, half);
  const rowTwo = technologies.slice(half);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative py-28 lg:py-36 border-t border-border overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionLabel index="02" label="Skills" />

        <Reveal className="mt-8 max-w-xl">
          <h2 id="skills-heading" className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15]">
            The stack, end to end.
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Languages, frameworks and tools I use to build and ship applications — from the
            browser down to the database.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-14 flex flex-col gap-4 mx-auto max-w-[1600px]">
        <MarqueeRow items={rowOne} />
        <MarqueeRow items={rowTwo} reverse />
      </Reveal>
    </section>
  );
}
