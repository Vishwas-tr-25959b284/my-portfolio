import { NextResponse } from "next/server";

type GitHubRepositoryResponse = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  homepage: string | null;
  fork: boolean;
};

export type GitHubRepository = {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  homepage: string | null;
};

function isRepositoryList(value: unknown): value is GitHubRepositoryResponse[] {
  return Array.isArray(value) && value.every((item) => (
    typeof item === "object"
    && item !== null
    && "name" in item && typeof item.name === "string"
    && "html_url" in item && typeof item.html_url === "string"
    && "fork" in item && typeof item.fork === "boolean"
    && "description" in item && (typeof item.description === "string" || item.description === null)
    && "language" in item && (typeof item.language === "string" || item.language === null)
    && "homepage" in item && (typeof item.homepage === "string" || item.homepage === null)
  ));
}

export async function GET() {
  let response: Response;
  try {
    response = await fetch(
      "https://api.github.com/users/Vi-hu1717/repos?per_page=100&sort=updated",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "vishwas-tr-portfolio",
        },
        next: { revalidate: 3600 },
      },
    );
  } catch {
    return NextResponse.json(
      { error: "GitHub is temporarily unavailable. Visit the profile to browse repositories." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    return NextResponse.json(
      { error: `GitHub returned status ${response.status}. Visit the profile to browse repositories.` },
      { status: 502 },
    );
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    return NextResponse.json(
      { error: "GitHub returned an unreadable response. Visit the profile to browse repositories." },
      { status: 502 },
    );
  }

  if (!isRepositoryList(payload)) {
    return NextResponse.json(
      { error: "GitHub returned data in an unexpected format. Visit the profile to browse repositories." },
      { status: 502 },
    );
  }

  const repositories: GitHubRepository[] = payload
    .filter((repository) => !repository.fork)
    .sort((a, b) => {
      const relevantNames = [
        "dktte",
        "attendance",
        "sentinel",
        "plant",
        "learning",
        "automation",
      ];
      const score = (name: string) =>
        relevantNames.reduce((total, term) => total + (name.toLowerCase().includes(term) ? 1 : 0), 0);
      return score(b.name) - score(a.name);
    })
    .slice(0, 6)
    .map((repository) => ({
      name: repository.name,
      url: repository.html_url,
      description: repository.description,
      language: repository.language,
      homepage: repository.homepage,
    }));

  return NextResponse.json({ repositories });
}
