import React from "react";
import { heliumAttrs } from "../helium-animation/utils";

const Card = ({ project, large = false }) => {
  if (!project) return null;

  return (
    <article
      className={`project-card group ${large ? "project-card--large" : ""}`}
      data-tilt
      {...heliumAttrs("slideInUp", {
        viewSettings: { once: true },
        transitionSettings: { duration: 0.7 },
      })}
    >
      <div className="project-card__media">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          width="1400"
          height="875"
        />
        <div className="project-card__shade" />
        <span className="project-card__badge">
          {project.category === "noise"
            ? "Noise × Helium"
            : project.category === "brand"
              ? "Brand × Helium"
              : project.category}
        </span>
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>

        <ul className="project-card__tech">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <div className="project-card__actions">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--primary"
            >
              View live
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--ghost"
            >
              Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default Card;
