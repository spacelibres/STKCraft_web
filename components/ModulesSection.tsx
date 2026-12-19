import type projects from "@/lib/projects.json";
import type { SiteContent } from "@/lib/content";

const base = "https://github.com/spacelibres/STKCraft";
type Props = {
  modules: SiteContent["modules"];
  project: typeof projects.en;
  docs: string;
};

export function ModulesSection({ modules, project: p, docs }: Props) {
  const items = [
    {
      name: "STKCraft",
      kind: p.app,
      description: p.appBody,
      source: base,
      online: false,
      link: docs + "architecture.md",
    },
    ...modules.items.map((item) => ({
      ...item,
      link: item.online
        ? item.source + "/blob/main/docs/README.md"
        : "https://spacelibres.github.io/STKCraft-time/",
    })),
    {
      name: "STKCraft-SpaceEnv",
      kind: p.space,
      description: p.spaceBody,
      source: base + "-SpaceEnv",
      online: false,
      link: base + "-SpaceEnv#readme",
    },
    {
      name: "STKCraft-MathLib4",
      kind: p.formal + " · Lean 4",
      description: p.formalBody,
      source: base + "-MathLib4",
      online: false,
      link: base + "/tree/main/formal",
    },
    {
      name: "STKCraft_web",
      kind: p.site,
      description: p.siteBody,
      source: base + "_web",
      online: false,
      link: base + "_web#readme",
    },
  ];
  return (
    <section
      id="modules"
      className="section frame"
      aria-labelledby="modules-title"
    >
      <header className="section-head">
        <span className="mono">{modules.kicker}</span>
        <span className="mono">{modules.meta}</span>
      </header>
      <div className="section-body craft-intro">
        <h2 id="modules-title" data-reveal>
          {p.title}
        </h2>
        <p className="section-lede" data-reveal>
          {p.lede}
        </p>
      </div>
      <div className="modules-grid">
        {items.map((item) => (
          <article className="module" key={item.name} data-reveal>
            <p className="mono module__kind">{item.kind}</p>
            <h3>{item.name}</h3>
            <p className="module__description">{item.description}</p>
            <div className="module__actions">
              {item.online && (
                <a
                  className="button button--primary"
                  href="https://geocalc.stkcraft.com/"
                >
                  {modules.open} <span aria-hidden="true">↗</span>
                </a>
              )}
              <a className="button" href={item.link}>
                {item.name === "STKCraft-MathLib4" ? p.proof : p.docs} ↗
              </a>
              <a
                className="button"
                href={item.source}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.name === "STKCraft-MathLib4" ? "GitHub" : modules.source}{" "}
                <span className="sr-only">{item.name}</span>{" "}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="project-links">
              {item.name !== "STKCraft-MathLib4" && item.source !== base && (
                <a href={item.source + "/releases"}>{p.releases}</a>
              )}
              <a href={item.source + "/issues"}>{p.issue}</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
