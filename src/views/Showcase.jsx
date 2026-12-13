import React from "react";
import { featuredProjects } from "../data/projects";
import { heliumAttrs } from "../helium-animation/utils";

/**
 * Case studies: three large cards, each with the brand, what was built and
 * a live link. Replaces the old pinned horizontal gallery, which meant a
 * long scroll for six small images.
 */
const CASES = [
  {
    id: "noise-airwave",
    headline: "A launch page that carries a product story",
    detail:
      "Horizontal feature storytelling, media-rich sections and a sticky purchase bar for Noise Airwave Max 6. Built on the Helium Next.js storefront; shipped for launch day traffic.",
    metric: "Launch page · gonoise.com",
  },
  {
    id: "noise-master-buds-2",
    headline: "Variant bento grid on a scroll-driven page",
    detail:
      "Master Buds 2 launch with a bento grid for colourways, scroll-driven media and conversion-focused sticky CTAs, built in Helium Builder.",
    metric: "TWS launch · Helium Builder",
  },
  {
    id: "lumineve",
    headline: "A skincare brand site, built end to end",
    detail:
      "Night-care brand experience for Lumineve: science-led product pages, launch-ready storefront sections and conversion UI.",
    metric: "Brand storefront · Shopify",
  },
];

const Showcase = () => {
  const cases = CASES.map((item) => ({
    ...item,
    project: featuredProjects.find((p) => p.id === item.id),
  })).filter((item) => item.project);

  return (
    <section id="showcase" className="section section--cases">
      <div className="container">
        <header className="section__header">
          <p className="eyebrow" {...heliumAttrs("fade")}>
            Case studies
          </p>
          <h2 {...heliumAttrs("blurScaleIn")}>Three builds, start to finish</h2>
          <p className="section__lead" {...heliumAttrs("bottomFadeIn")}>
            The work behind the brand list: what the page needed to do, and what
            I built for it.
          </p>
        </header>

        <div className="case-grid">
          {cases.map(({ project, headline, detail, metric }, index) => (
            <article
              key={project.id}
              className={`case-card ${index === 0 ? "case-card--wide" : ""}`}
              data-tilt
              {...heliumAttrs("slideInUp", {
                viewSettings: { once: true },
                transitionSettings: { duration: 0.6, delay: index * 0.05 },
              })}
            >
              <a
                className="case-card__media"
                href={project.liveUrl || "#"}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={project.image}
                  alt={`${project.title} work`}
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <div className="case-card__body">
                <p className="case-card__metric">{metric}</p>
                <h3>{headline}</h3>
                <p className="case-card__detail">{detail}</p>
                <div className="case-card__foot">
                  <span>{project.title}</span>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      View live ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Showcase;
