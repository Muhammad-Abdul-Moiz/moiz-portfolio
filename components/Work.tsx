"use client";

import { useRef, useState } from "react";
import { projects } from "@/lib/data";

const filters = ["all", "AI & ML", "Web", "Experiments"];
const pad = (n: number) => (n < 10 ? "0" : "") + n;

export default function Work() {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(0);
  const filtersRef = useRef<HTMLDivElement>(null);
  const visible = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => filter === "all" || project.category === filter);
  const current = projects[active];

  function chooseFilter(next: string) {
    const el = filtersRef.current;
    const beforeTop = el?.getBoundingClientRect().top ?? 0;
    setFilter(next);
    if (next !== "all" && projects[active].category !== next) {
      const first = projects.findIndex((project) => project.category === next);
      if (first >= 0) setActive(first);
    }
    requestAnimationFrame(() => {
      const afterTop = el?.getBoundingClientRect().top ?? beforeTop;
      if (Math.abs(afterTop - beforeTop) > 1) window.scrollBy(0, afterTop - beforeTop);
    });
  }

  return (
    <section id="work" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head rv">
          <h2>
            Selected <span className="serif">work</span>
          </h2>
          <span className="idx">
            03 · <span>{pad(visible.length)}</span> projects, tap to explore
          </span>
        </div>
        <div className="filters" role="group" aria-label="Filter projects by category" ref={filtersRef}>
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? "chip on" : "chip"}
              onClick={() => chooseFilter(item)}
            >
              {item === "all" ? "All work" : item}
            </button>
          ))}
        </div>
        <div className="work-grid">
          <div className="plist">
            {projects.map((project, index) => {
              const hidden = filter !== "all" && project.category !== filter;
              const on = index === active;
              return (
                <div
                  key={project.title}
                  className={"prow" + (on ? " active" : "") + (hidden ? " hidden" : "")}
                  onMouseEnter={() => {
                    if (window.matchMedia("(hover:hover) and (min-width:901px)").matches) {
                      setActive(index);
                    }
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-label={project.title + ": show details"}
                    onClick={() => setActive(index)}
                  >
                    <span className="no">
                      <b>{pad(index + 1)}</b> / {pad(projects.length)}
                    </span>
                    <span>
                      <h3>{project.title}</h3>
                      <span className="cat">
                        {project.category} · {project.status}
                      </span>
                    </span>
                    <span className="arrow" aria-hidden="true">
                      <span className="arrg">&#8599;</span>
                    </span>
                  </button>
                  <div className="pdetail">
                    <div className="band" style={{ background: project.color }}>
                      <div className="outcome">{project.outcome}</div>
                    </div>
                    <div className="mock" dangerouslySetInnerHTML={{ __html: project.mockHtml }} />
                    <ul>
                      {project.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <div className="meta">
                      <b>Role</b> {project.role} &nbsp;·&nbsp; <b>{project.metricLabel}</b>{" "}
                      {project.metricValue}
                      <br />
                      <b>Stack</b> {project.stack}
                    </div>
                    <a className="preview-link" href={project.link} target="_blank" rel="noopener">
                      See it on GitHub{" "}
                      <span className="arrg" aria-hidden="true">
                        &#8599;
                      </span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
          <aside className="preview" aria-live="polite">
            <div className="fade" key={current.title}>
              <div className="preview-band" style={{ background: current.color }}>
                <div className="row">
                  <span className="count">
                    {pad(active + 1)} / {pad(projects.length)}
                  </span>
                  <span className="catpill">{current.category}</span>
                </div>
                <h3>{current.title}</h3>
                <div className="outcome">{current.outcome}</div>
              </div>
              <div className="preview-body">
                <div className="mock" dangerouslySetInnerHTML={{ __html: current.mockHtml }} />
                <ul>
                  {current.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="preview-meta">
                  <div>
                    <div className="k">Role</div>
                    <div className="v">{current.role}</div>
                  </div>
                  <div>
                    <div className="k">{current.metricLabel}</div>
                    <div className="v">{current.metricValue}</div>
                  </div>
                  <div>
                    <div className="k">Stack</div>
                    <div className="v">{current.stack}</div>
                  </div>
                </div>
                <a className="preview-link" href={current.link} target="_blank" rel="noopener">
                  See it on GitHub{" "}
                  <span className="arrg" aria-hidden="true">
                    &#8599;
                  </span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
