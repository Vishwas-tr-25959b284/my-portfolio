import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { portfolio } from "@/lib/portfolio";

export function PersonalSection() {
  return (
    <section className="content-section section-wrap" id="beyond-coding">
      <Reveal>
        <SectionHeading
          number="06"
          eyebrow="BEYOND CODING"
          title="Beyond coding"
          description="There's more to me than code."
        />
      </Reveal>
      <Reveal className="personal-grid" delay={0.08}>
        <div className="personal-photo">
          <Image
            src={portfolio.monochromePortrait}
            alt="Vishwas T R"
            fill
            sizes="(max-width: 760px) 80vw, 420px"
          />
        </div>
        <div className="personal-copy">
          <p>You can also find me on Instagram and YouTube.</p>
          <div className="personal-links">
            <a href={portfolio.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={portfolio.youtube} target="_blank" rel="noreferrer">YouTube</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
