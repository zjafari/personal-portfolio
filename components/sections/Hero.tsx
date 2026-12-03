import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      className="relative min-h-[75vh] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-3xl text-center sm:text-left">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface/50 text-accent text-xs font-semibold tracking-wider uppercase mb-6 animate-fade-in"
        >
          <span className="h-1.5 w-1.5 bg-accent rounded-full animate-pulse" aria-hidden="true" />
          Available for opportunities
        </div>
        <h1
          id="hero-heading"
          className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl mb-4 animate-fade-in animation-delay-100"
        >
          Zainab Jafari
        </h1>
        <p className="text-xl text-accent font-medium tracking-tight sm:text-2xl mb-6 animate-fade-in animation-delay-200">
          IT Infrastructure &amp; Network Specialist
        </p>
        <p className="max-w-xl text-muted-dark text-lg leading-relaxed mb-8 sm:mb-10 animate-fade-in animation-delay-300">
          Building reliable systems. Solving real problems.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start animate-fade-in animation-delay-400">
          <Button href="#projects" size="lg" variant="primary">
            View Projects
          </Button>
          <Button href="#contact" size="lg" variant="outline">
            Contact Me
          </Button>
        </div>
      </div>
    </section>
  );
}