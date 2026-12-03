import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { SectionTitle } from "@/components/layout/SectionTitle";

type Project = {
  title: string;
  description: string;
  tags: string[];
  href: string;
};

const projects: Project[] = [
  {
    title: "Network Connectivity Diagnostic Tool",
    description:
      "A Python-based CLI tool that automates TCP/IP connectivity checks, latency measurement, and routing diagnostics across LAN/WAN segments, reducing manual troubleshooting time.",
    tags: ["Python", "TCP/IP", "Bash"],
    href: "#",
  },
  {
    title: "Linux Health & Log Analyzer",
    description:
      "Bash-based utility that collects system health metrics (CPU, memory, disk) and parses system logs to surface recurring errors and service failures.",
    tags: ["Linux", "Bash", "Logging"],
    href: "#",
  },
  {
    title: "Technical Incident Analyzer",
    description:
      "Tool that ingests incident logs, identifies root-cause patterns, and generates structured documentation to improve operational efficiency and mean time to resolution.",
    tags: ["Python", "Analysis", "Documentation"],
    href: "#",
  },
];

const ExternalLinkIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

export default function Projects() {
  return (
    <Section id="projects">
      <SectionTitle title="Featured Projects" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <article
            key={project.title}
            className="bg-surface border border-border rounded-xl p-5 hover:border-border-hover transition-colors group animate-fade-in"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
              {project.title}
            </h3>
            <p className="text-muted-dark text-sm leading-relaxed mb-4">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 rounded text-xs border border-border/50 text-muted-dark"
                >
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href={project.href}
              className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
              target={project.href.startsWith("http") ? "_blank" : undefined}
              rel={project.href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              View details <ExternalLinkIcon />
            </Link>
          </article>
        ))}
      </div>
    </Section>
  );
}