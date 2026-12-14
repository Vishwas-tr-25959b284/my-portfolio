import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/lib/portfolio";

export function SkillsSection() {
  return (
    <section className="content-section section-wrap" id="skills">
      <Reveal>
        <SectionHeading
          number="03"
          eyebrow="TECHNOLOGIES"
          title="Technologies I work with"
          description=""
        />
      </Reveal>
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <Reveal className={`skill-card skill-card-${index + 1}`} key={group.title} delay={index * 0.04}>
            <span className="skill-index">0{index + 1}</span>
            <h3>{group.title}</h3>
            <div className="skill-items">
              {group.items.map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
