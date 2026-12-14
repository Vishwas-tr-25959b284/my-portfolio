import Image from "next/image";
import { ArrowDown, Briefcase, Code2 } from "lucide-react";
import { portfolio } from "@/lib/portfolio";

export function Hero() {
  return (
    <section className="hero-section section-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> DEVELOPER &amp; FOUNDER</p>
        <h1 id="hero-title">
          Hey, I&apos;m <span className="accent-text">Vishwas T R.</span>
        </h1>
        <p className="hero-description">
          Developer &amp; Founder of DK GEN LABS.
          <br />
          I&apos;m interested in software development, artificial intelligence and automation.
          I enjoy learning through projects and building applications that solve practical problems.
        </p>
        <div className="hero-cta">
          <a className="button button-primary" href="#projects">
            Explore my work <ArrowDown size={16} />
          </a>
          <a className="button button-secondary" href="/Vishwas_TR_Resume_Updated.pdf" target="_blank" rel="noreferrer">
            Download resume
          </a>
          <a className="button button-quiet" href={portfolio.whatsapp} target="_blank" rel="noreferrer">Connect on WhatsApp</a>
        </div>
        <div className="hero-socials" aria-label="Social profiles">
          <a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <Code2 size={17} /> <span>GitHub</span>
          </a>
          <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <Briefcase size={17} /> <span>LinkedIn</span>
          </a>
          <span className="social-divider" />
          <span className="location-label"><span className="location-dot" /> Bengaluru, India</span>
        </div>
      </div>
      <div className="hero-visual">
        <div className="portrait-frame">
          <Image
            src={portfolio.portrait}
            alt="Vishwas T R in a charcoal suit"
            fill
            priority
            sizes="(max-width: 760px) 76vw, 430px"
            className="hero-portrait"
          />
        </div>
      </div>
      <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
    </section>
  );
}
