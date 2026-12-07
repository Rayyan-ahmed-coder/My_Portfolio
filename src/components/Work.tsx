import React, { useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "../core/types.js";
import projectsData from "../data/projects.json";

const FILTERS = ["all", "web", "javascript", "game"] as const;
type FilterValue = (typeof FILTERS)[number];

const LABELS: Record<FilterValue, string> = {
  all: "All",
  web: "Web",
  javascript: "JavaScript",
  game: "Games",
};

interface NormalizedProject extends Project {
  paddedNumber: string;
  linkLabel: string;
  categories: Set<string>;
}

const str = (v: unknown, fb: string): string => (typeof v === "string" && v.trim() ? v : fb);

const PROJECTS: NormalizedProject[] = Array.isArray(projectsData)
  ? projectsData.reduce<NormalizedProject[]>((acc, raw, i) => {
      if (!raw || typeof raw !== "object") return acc;
      const r = raw as Record<string, unknown>;
      const c = (r.content ?? {}) as Record<string, unknown>;
      const p = Array.isArray(r.preview) ? r.preview : [];
      const n = Number.parseInt(String(r.number ?? ""), 10);
      const num = Number.isFinite(n) ? n : i + 1;
      const cat = str(r.category, "unknown").toLowerCase().trim();
      const link = str(r.link, "#");

      acc.push({
        main: r.main === true,
        number: num,
        paddedNumber: String(num).padStart(2, "0"),
        preview: [str(p[0], "Not Defined"), str(p[1], "Not Defined")] as const,
        type: str(r.type, "Type Value not set"),
        heading: str(c.heading, "Untitled Project"),
        description: str(c.description, "Description not set"),
        category: cat,
        categories: new Set(cat.split(/\s+/)),
        tags: Array.isArray(r.tags) ? r.tags.filter((t): t is string => typeof t === "string") : [],
        link,
        linkLabel: link.startsWith("https://github.com/") ? "View source" : "Launch project",
        openInNewTab: str(r.target, "_blank").toLowerCase().includes("blank"),
        preFetch: r.preFetch === true,
      });
      return acc;
    }, [])
  : [];

const COUNTS: Record<FilterValue, number> = {
  all: PROJECTS.length,
  web: PROJECTS.filter((p) => p.categories.has("web")).length,
  javascript: PROJECTS.filter((p) => p.categories.has("javascript")).length,
  game: PROJECTS.filter((p) => p.categories.has("game")).length,
};

export default function WorkSection(): React.JSX.Element {
  const [filter, setFilter] = useState<FilterValue>("all");
  const count = COUNTS[filter];

  return (
    <section className="work section" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section-heading">
          <header>
            <p className="eyebrow">SELECTED WORK</p>
            <h2 id="work-title">Things I{`\u2019`}ve built.</h2>
          </header>
          <p className="section-description">
            A selection of projects where I experiment, learn and turn ideas into working experiences.
          </p>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects">
          {FILTERS.map((opt) => {
            const active = filter === opt;
            return (
              <button
                key={opt}
                type="button"
                className={active ? "filter-button active" : "filter-button"}
                title={`Filter projects to ${LABELS[opt]}`}
                data-filter={opt}
                aria-pressed={active}
                onClick={() => setFilter(opt)}
              >
                {LABELS[opt]}
              </button>
            );
          })}
        </div>

        <p className="visually-hidden" role="status" aria-live="polite">
          Showing {count} {count === 1 ? "project" : "projects"}
        </p>

        <div className={count === 1 ? "projects-grid projects-grid-single" : "projects-grid"} id="projects-grid">
          {!count && <p className="error-msg">No projects match this filter.</p>}
          {PROJECTS.map((p) => (
            <article
              key={p.number}
              hidden={filter !== "all" && !p.categories.has(filter)}
              className={p.main ? "project-card project-card-large" : "project-card"}
              title={`${p.heading} project`}
              data-category={p.category}
              data-reveal
              aria-labelledby={`project-title-${p.paddedNumber}`}
            >
              <div className="project-preview" aria-hidden="true">
                <div className="project-preview-top">
                  <span className="project-number">{p.paddedNumber}</span>
                  <span className="project-preview-label">
                    <span className="project-preview-dot" />
                    Selected build
                  </span>
                </div>
                <header className="project-preview-content">
                  <span>{p.preview[0]}</span>
                  <strong>{p.preview[1]}</strong>
                </header>
                <div className="project-preview-bottom">
                  <span>{p.type}</span>
                  <ArrowUpRight size={18} strokeWidth={1.8} />
                </div>
              </div>
              <div className="project-content">
                <div>
                  <p className="project-type">{p.type}</p>
                  <h3 id={`project-title-${p.paddedNumber}`}>{p.heading}</h3>
                  <p>{p.description}</p>
                </div>
                <div className="project-footer">
                  <div className="project-tags" role="list" aria-label="Project technologies">
                    {p.tags.map((tag) => (
                      <span role="listitem" key={tag} title={`${tag} tag`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    className="project-link"
                    href={p.link}
                    title={`${p.linkLabel}: ${p.heading}`}
                    target={p.openInNewTab ? "_blank" : "_self"}
                    rel={p.openInNewTab ? "noopener noreferrer" : undefined}
                    aria-label={`${p.linkLabel}: ${p.heading}`}
                  >
                    <span>{p.linkLabel}</span>
                    <span className="project-link-icon" aria-hidden="true">
                      <ExternalLink size={16} strokeWidth={2} />
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
