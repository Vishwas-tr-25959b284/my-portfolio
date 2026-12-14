import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { portfolio, projects } from "@/lib/portfolio";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project
    ? {
        title: project.title,
        description: project.description,
      }
    : { title: "Project not found" };
}

export default async function ProjectCaseStudy({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const sections = [
    ["Problem", project.brief],
    ["Proposed solution", project.description],
    ["System architecture", project.architecture],
    ["Technology", (project.technologies ?? project.tags).join(" · ")],
    ["Engineering challenge", project.challenge],
    ["Reported outcome", project.reportedOutcome],
    ["Future improvements", project.future],
  ];

  return (
    <>
      <Navigation />
      <main id="main" className="case-study section-wrap">
        <Link className="back-link" href="/#projects"><ArrowLeft size={15} /> Back to projects</Link>
        <div className="case-heading">
          <p className="eyebrow">{project.eyebrow} <span className="case-dot">/</span> CASE STUDY</p>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
          <div className="tag-row">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
        </div>
        {project.slug === "biometric-attendance-factory-erp" ? (
          <div className="case-visual case-visual-factory"><span>D.K. THERMAL TECH ENGINEERING · PRIVATE FACTORY SYSTEM</span></div>
        ) : (
          <div className="case-visual"><span>{project.title}</span></div>
        )}
        <div className="case-sections">
          {sections.map(([title, detail], index) => (
            <section className="case-section" key={title}>
              <span className="case-section-number">0{index + 1}</span>
              <h2>{title}</h2>
              <p>{detail}</p>
            </section>
          ))}
        </div>
        <div className="case-links">
          {project.sourceUrl ? (
            <a href={project.sourceUrl} target="_blank" rel="noreferrer">View source showcase <ArrowUpRight size={15} /></a>
          ) : (
            <span>Source and demo links are not shown for this project.</span>
          )}
          {project.isPrivate ? (
            <a href={portfolio.whatsapp} target="_blank" rel="noreferrer">Request a walkthrough <ArrowUpRight size={15} /></a>
          ) : (
            <a href="mailto:Vishwast259@gmail.com">Ask me about this project <ArrowUpRight size={15} /></a>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
