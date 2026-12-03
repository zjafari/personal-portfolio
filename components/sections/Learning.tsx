import { Section } from "@/components/layout/Section";
import { SectionTitle } from "@/components/layout/SectionTitle";

type LearningItem = {
  title: string;
  progress: number;
};

const learning: LearningItem[] = [
  { title: "Linux administration", progress: 70 },
  { title: "Network automation with Python", progress: 55 },
  { title: "Network security", progress: 40 },
];

export default function Learning() {
  return (
    <Section id="learning">
      <SectionTitle title="Learning Journey" />
      <div className="space-y-5 max-w-xl">
        {learning.map((item, i) => (
          <div
            key={item.title}
            className="animate-fade-in"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex justify-between mb-1.5">
              <span className="text-sm text-foreground">{item.title}</span>
              <span className="text-xs text-muted-dark">{item.progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-surface rounded-full overflow-hidden border border-border">
              <div
                className="h-full bg-accent rounded-full transition-all duration-700 ease-out"
                style={{ width: `${item.progress}%` }}
              />
            </div>
          </div>
        ))}
        <p className="mt-4 text-sm text-muted-dark leading-relaxed">
          Actively building hands-on experience in infrastructure and network
          operations, with a focus on reliability, automation, and security.
        </p>
      </div>
    </Section>
  );
}