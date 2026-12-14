"use client";

import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { useState } from "react";
import { projects } from "@/lib/portfolio";

const filters = ["All", "AI systems", "Web platforms", "Automation"] as const;
type Filter = (typeof filters)[number];

export function ProjectsGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <>
      <div className="project-toolbar">
        <div className="filter-list" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              className={`filter-button${filter === item ? " is-active" : ""}`}
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
            >
              {item}
            </button>
          ))}
        </div>
        <span className="project-count">{String(shown.length).padStart(2, "0")} SELECTED</span>
      </div>
      <div className="projects-grid">
        {shown.map((project, index) => (
          <article className={`project-card project-card-${index + 1}${project.slug === "biometric-attendance-factory-erp" ? " project-featured" : ""}`} key={project.slug}>
            {project.slug === "biometric-attendance-factory-erp" ? (
              <div className="project-art project-art-featured" aria-hidden="true">
                <span>DK GEN LABS</span>
                <strong>Attendance<br />&amp; Payroll</strong>
                <span>FACTORY SYSTEM</span>
              </div>
            ) : (
              <div className="project-art" aria-hidden="true">
                <span>{project.category}</span>
                <strong>{project.title}</strong>
              </div>
            )}
            <div className="project-info">
              <div className="project-title-line">
                <div>
                  <p className="eyebrow">{project.eyebrow}</p>
                  <h3>{project.title}</h3>
                </div>
                <Link
                  className="card-arrow"
                  href={`/projects/${project.slug}`}
                  aria-label={`Read ${project.title} case study`}
                >
                  <MoveUpRight size={18} />
                </Link>
              </div>
              <p className="project-description">{project.description}</p>
              {project.slug === "biometric-attendance-factory-erp" ? (
                <div className="project-facts">
                  <span><strong>Client</strong> {project.client}</span>
                  <span><strong>Role</strong> {project.role} — DKGEN_LABS</span>
                  <span><strong>Location</strong> {project.location}</span>
                </div>
              ) : null}
              <div className="tag-row">
                {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
              </div>
              {project.sourceUrl ? (
                <a className="project-case-link" href={project.sourceUrl} target="_blank" rel="noreferrer">
                  View source showcase <ArrowUpRight size={14} />
                </a>
              ) : null}
              {project.isPrivate ? (
                <a className="project-case-link" href="https://wa.me/918105615747" target="_blank" rel="noreferrer">
                  Request a walkthrough <ArrowUpRight size={14} />
                </a>
              ) : null}
              <Link className="project-case-link" href={`/projects/${project.slug}`}>
                Explore case study <ArrowUpRight size={14} />
              </Link>
            </div>
          </article>
        ))}
      </div>
      <p className="content-note">
        Project descriptions reflect the work and details supplied for this portfolio.
      </p>
    </>
  );
}
