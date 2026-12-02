import Image from "next/image";
import {
  copy,
  dateLabel,
  pathFor,
  portfolioProjects,
  type Locale,
} from "@/data/portfolio";
export default function ProjectCard({
  project,
  locale,
}: {
  project: (typeof portfolioProjects)[number];
  locale: Locale;
}) {
  const t = copy[locale];
  return (
    <article className="project-card">
      <Image
        className="project-screenshot"
        src={`/screenshots/${project.slug}.jpg`}
        alt={`${project.title} — ${locale === "de" ? "lokaler Entwicklungsstand" : locale === "id" ? "versi pengembangan lokal" : "local development version"}`}
        width={1265}
        height={712}
        sizes="(max-width: 960px) 100vw, 360px"
      />
      <div className="project-body">
        <p className="eyebrow">{project.url ? t.status : t.previewStatus}</p>
        <h3>{project.title}</h3>
        <p>
          {locale === "de" ? "Quellcode aktualisiert" : locale === "id" ? "Kode diperbarui" : "Source updated"}{" "}
          <time dateTime={project.sourceUpdated}>{dateLabel(locale, project.sourceUpdated)}</time>
        </p>
        <p>{project[locale].description}</p>
        <ul
          className="tags"
          aria-label={
            locale === "de"
              ? "Technologien"
              : locale === "id"
                ? "Teknologi"
                : "Technologies"
          }
        >
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <a
          className="study-link"
          href={pathFor(locale, `projects/${project.slug}`)}
        >
          {t.study}
          <span className="sr-only">: {project.title}</span>
        </a>
        <div className="project-links">
          {project.url ? (
            <a href={project.url}>
              {t.demo}
              <span className="sr-only">: {project.title}</span>
            </a>
          ) : <span>{t.demoPending}</span>}
          {project.sourcePrivate ? (
            <span>
              {locale === "de"
                ? "Quellcode (privates Repository)"
                : locale === "id"
                  ? "Kode sumber (repositori privat)"
                  : "Source code (private repository)"}
            </span>
          ) : (
            <a href={project.repo}>
              {t.source}
              <span className="sr-only">: {project.title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
