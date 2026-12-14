import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { education, experience } from "@/lib/portfolio";

export function ExperienceSection() {
  return (
    <section className="content-section section-wrap" id="experience">
      <Reveal>
        <SectionHeading
          number="04"
          eyebrow="EXPERIENCE"
          title="My journey so far"
          description=""
        />
      </Reveal>
      <div className="experience-layout">
        <div className="timeline">
          {experience.map((item, index) => (
            <Reveal className="timeline-item" key={item.role} delay={index * 0.08}>
              <span className="timeline-marker" />
              {item.date ? <div className="timeline-meta"><span>{item.date}</span></div> : null}
              <h3>{item.role}</h3>
              <p className="timeline-org">{item.organization}</p>
              <p className="timeline-description">{item.summary}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="education-card" delay={0.1}>
          <div className="education-top" id="education"><span className="education-icon"><GraduationCap size={19} /></span><span className="eyebrow">EDUCATION</span></div>
          <h3>{education.degree}</h3>
          <p>{education.institution}</p>
          <div className="education-rule" />
        </Reveal>
      </div>
    </section>
  );
}
