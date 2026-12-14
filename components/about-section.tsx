import Image from "next/image";
import { ArrowUpRight, Braces, Cpu, UsersRound } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { portfolio } from "@/lib/portfolio";

export function AboutSection() {
  return (
    <section className="content-section section-wrap" id="about">
      <Reveal>
        <SectionHeading
          number="01"
          eyebrow="A LITTLE ABOUT ME"
          title="Learning by building."
          description="A short introduction, in my own words."
        />
      </Reveal>
      <div className="about-grid">
        <Reveal className="about-copy">
          <p>
            Hey! I&apos;m Vishwas, a computer science engineering student from Karnataka with an interest
            in software development, artificial intelligence and automation.
          </p>
          <p>
            I enjoy learning new technologies by actually building things. My projects range from
            AI-powered applications and automation workflows to a biometric attendance and payroll
            system for a manufacturing facility.
          </p>
          <p>
            I&apos;m also the founder of DK GEN LABS, where I explore technology, work on projects
            and contribute to technical learning.
          </p>
          <p>
            I&apos;m still learning, experimenting and improving as a developer. I enjoy the process
            of figuring out how things work and turning ideas into useful applications.
          </p>
          <a className="text-link" href="#contact">Let&apos;s connect <ArrowUpRight size={15} /></a>
        </Reveal>
        <Reveal className="about-side" delay={0.1}>
          <div className="about-photo">
            <Image
              src={portfolio.monochromePortrait}
              alt="Black and white portrait of Vishwas T R"
              fill
              sizes="(max-width: 760px) 80vw, 360px"
            />
          </div>
          <div className="about-facts">
            <div className="fact-row"><Braces size={16} /><span>Software engineering</span><span className="fact-index">01</span></div>
            <div className="fact-row"><Cpu size={16} /><span>Applied AI &amp; automation</span><span className="fact-index">02</span></div>
            <div className="fact-row"><UsersRound size={16} /><span>Technical community</span><span className="fact-index">03</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
