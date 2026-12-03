import * as React from "react";

interface SectionTitleProps {
  title: string;
  className?: string;
}

export function SectionTitle({ title, className }: SectionTitleProps) {
  return (
    <div className={["mb-8", className].filter(Boolean).join(" ")}>
      <h2
        className="text-2xl font-semibold tracking-tight text-foreground mb-2 sm:text-3xl"
        id={title.toLowerCase().replace(/\s+/g, "-")}
      >
        {title}
      </h2>
      <div className="h-1 w-12 bg-accent rounded-full sm:w-16"></div>
    </div>
  );
}