import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ProjectsGrid } from "@/components/projects-grid";

export function ProjectsSection() {
  return (
    <section className="content-section section-wrap" id="projects">
      <Reveal>
        <SectionHeading
          number="02"
          eyebrow="SELECTED WORK"
          title="Things I've built"
          description="A few projects I've worked on while exploring software development, AI and automation."
        />
      </Reveal>
      <Reveal delay={0.08}><ProjectsGrid /></Reveal>
    </section>
  );
}
