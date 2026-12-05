import { ReactNode } from "react";

interface ExperienceItemProps {
  years: string;
  role: string;
  company: string;
  description: ReactNode;
}

export default function ExperienceItem({ years, role, company, description }: ExperienceItemProps) {
  return (
    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-8">
      <span className="text-sm shrink-0 sm:w-24 sm:pt-0.5" style={{ color: "var(--color-muted)" }}>
        {years}
      </span>
      <div>
        <p className="font-medium" style={{ color: "var(--color-ink)" }}>
          {role} at {company}
        </p>
        <p className="text-sm mt-1" style={{ color: "var(--color-muted)" }}>
          {description}
        </p>
      </div>
    </div>
  );
}
