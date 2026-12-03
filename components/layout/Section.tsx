import * as React from "react";

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
}

export function Section({
  children,
  id,
  className,
  padding = "lg",
}: SectionProps) {
  const paddingMap = {
    none: "",
    sm: "py-10",
    md: "py-16",
    lg: "py-24",
  };

  return (
    <section
      id={id}
      className={[
        "relative",
        paddingMap[padding],
        "bg-background",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}