import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  align = "left",
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  light?: boolean;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-8 ${align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={`max-w-3xl ${align === "center" ? "mx-auto" : ""}`}>
        <p className={`eyebrow ${light ? "text-gold" : "text-moss"}`}>{eyebrow}</p>
        <h2 className={`section-title mt-5 ${light ? "text-rice" : "text-forest"}`}>{title}</h2>
        {description && (
          <p className={`body-large mt-6 max-w-2xl ${light ? "text-rice/65" : "text-ink/65"} ${align === "center" ? "mx-auto" : ""}`}>{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
