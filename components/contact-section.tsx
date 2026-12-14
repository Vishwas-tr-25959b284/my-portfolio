import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ContactForm } from "@/components/contact-form";
import { portfolio } from "@/lib/portfolio";

export function ContactSection() {
  return (
    <section className="content-section contact-section section-wrap" id="contact">
      <Reveal>
        <SectionHeading
          number="07"
          eyebrow="SAY HELLO"
          title="Let's connect"
          description="Have a project idea, internship opportunity or something interesting to discuss? Feel free to reach out. I'm always open to connecting and learning from others."
        />
      </Reveal>
      <div className="contact-grid">
        <Reveal className="contact-details">
          <a className="contact-email" href={`mailto:${portfolio.email}`}>
            <span className="contact-email-icon"><Mail size={18} /></span>
            <span><small>EMAIL ME</small><strong>{portfolio.email}</strong></span>
            <ArrowUpRight size={17} />
          </a>
          <div className="contact-detail-line"><span>LOCATION</span><strong>{portfolio.location}</strong></div>
          <a className="contact-detail-line" href={portfolio.whatsapp} target="_blank" rel="noreferrer">
            <span>WHATSAPP</span><strong>{portfolio.phone}</strong>
          </a>
          <div className="contact-social-list" aria-label="Social profiles">
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
            <a href={portfolio.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>
            <a href={portfolio.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a>
            <a href={portfolio.youtube} target="_blank" rel="noreferrer">YouTube <ArrowUpRight size={13} /></a>
          </div>
        </Reveal>
        <Reveal className="contact-form-wrap" delay={0.1}>
          <div className="form-heading"><span className="eyebrow">CONTACT FORM</span><p>Share a few details to get started.</p></div>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
