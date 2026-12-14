"use client";

import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { portfolio } from "@/lib/portfolio";
import type { GitHubRepository } from "@/app/api/github/route";

type RepositoryResponse = { repositories: GitHubRepository[] };
type ErrorResponse = { error: string };

function isRepositoryResponse(value: unknown): value is RepositoryResponse {
  return typeof value === "object" && value !== null
    && "repositories" in value && Array.isArray(value.repositories);
}

function isErrorResponse(value: unknown): value is ErrorResponse {
  return typeof value === "object" && value !== null
    && "error" in value && typeof value.error === "string";
}

export function GitHubShowcase() {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function loadRepositories() {
      try {
        const response = await fetch("/api/github", { signal: controller.signal });
        const payload: unknown = await response.json();
        if (!response.ok) {
          throw new Error(isErrorResponse(payload) ? payload.error : "Could not load repositories.");
        }
        if (!isRepositoryResponse(payload)) {
          throw new Error("GitHub returned an unexpected response.");
        }
        setRepositories(payload.repositories);
        setStatus("ready");
      } catch (error) {
        if (controller.signal.aborted) return;
        setErrorMessage(error instanceof Error ? error.message : "Could not load repositories.");
        setStatus("error");
      }
    }

    void loadRepositories();
    return () => controller.abort();
  }, []);

  return (
    <section className="content-section section-wrap" id="github">
      <Reveal>
        <SectionHeading
          number="06"
          eyebrow="OPEN SOURCE"
          title="My GitHub"
          description="You can find more of my projects, experiments and code on GitHub."
        />
      </Reveal>
      <div className="github-panel">
        <div className="github-panel-top">
          <div className="github-profile-mark"><Code2 size={21} /></div>
          <div><h3>{portfolio.github.split("/").pop()}</h3><p>Public repositories · live from GitHub</p></div>
          <a className="text-link github-profile-link" href={portfolio.github} target="_blank" rel="noreferrer">
            View profile <ArrowUpRight size={14} />
          </a>
        </div>
        {status === "loading" ? (
          <div className="github-message" role="status"><span className="loading-dot" /> Loading public repositories…</div>
        ) : null}
        {status === "error" ? (
          <div className="github-message github-error" role="status">
            <span>{errorMessage || "Unable to load public repositories."}</span>
            <a href={portfolio.github} target="_blank" rel="noreferrer">Browse GitHub directly <ExternalLink size={14} /></a>
          </div>
        ) : null}
        {status === "ready" && repositories.length === 0 ? (
          <div className="github-message" role="status">
            No public repositories to display right now. <a href={portfolio.github}>Open GitHub profile <ArrowUpRight size={14} /></a>
          </div>
        ) : null}
        {status === "ready" && repositories.length > 0 ? (
          <div className="repo-grid">
            {repositories.map((repository) => (
              <article className="repo-card" key={repository.url}>
                <div className="repo-title">
                  <a href={repository.url} target="_blank" rel="noreferrer">{repository.name} <ArrowUpRight size={13} /></a>
                </div>
                {repository.description ? <p>{repository.description}</p> : null}
                <div className="repo-meta">
                  {repository.language ? <span><i className="language-dot" />{repository.language}</span> : null}
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
