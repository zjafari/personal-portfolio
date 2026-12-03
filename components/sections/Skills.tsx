import { Section } from "@/components/layout/Section";
import { SectionTitle } from "@/components/layout/SectionTitle";

type SkillCategory = {
  title: string;
  items: string[];
  accent: "accent" | "blue";
};

const categories: SkillCategory[] = [
  {
    title: "Networking",
    items: ["MikroTik", "TCP/IP", "Routing & Switching"],
    accent: "accent",
  },
  {
    title: "Systems",
    items: ["Linux", "Windows"],
    accent: "blue",
  },
  {
    title: "Programming & Automation",
    items: ["Python"],
    accent: "accent",
  },
];

export default function Skills() {
  return (
    <Section id="skills">
      <SectionTitle title="Technical Skills" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, i) => (
          <div
            key={category.title}
            className="bg-surface border border-border rounded-xl p-5 hover:border-border-hover transition-colors animate-fade-in"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <span
                  key={item}
                  className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors ${
                    category.accent === "accent"
                      ? "border-accent/30 text-accent bg-accent/5 hover:bg-accent/10"
                      : "border-blue/30 text-blue hover:bg-blue/10"
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}