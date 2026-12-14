import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { certifications } from "@/lib/portfolio";

export function CertificationsSection() {
  return (
    <section className="content-section section-wrap" id="certifications">
      <Reveal>
        <SectionHeading
          number="05"
          eyebrow="CERTIFICATIONS & ACHIEVEMENTS"
          title="Certifications & achievements"
          description=""
        />
      </Reveal>
      <div className="cert-grid">
        {certifications.map((certificate, index) => (
          <Reveal key={certificate.title} delay={index * 0.06}>
            <article className="cert-card">
              <h3>{certificate.title}</h3>
              {certificate.issuer ? <p>{certificate.issuer}</p> : null}
              {certificate.detail ? <p>{certificate.detail}</p> : null}
              {certificate.date ? <span className="cert-date">{certificate.date}</span> : null}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
