import { techIcons } from "@/lib/tech-icons";
import { cn } from "@/lib/utils";

export function TechIcon({ icon, name, className }: { icon: string; name: string; className?: string }) {
  const data = techIcons[icon];
  if (!data) return null;
  return (
    <svg
      viewBox={data.viewBox}
      role="img"
      aria-label={`${name} logo`}
      className={cn("shrink-0", className)}
      style={{ color: data.color ?? "currentColor" }}
      fill="currentColor"
      focusable="false"
    >
      <path d={data.path} />
    </svg>
  );
}
