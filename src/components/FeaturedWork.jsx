import React, { useEffect, useRef, useState } from "react";
import { featuredProjects } from "../data/projects";
import { heliumAttrs } from "../helium-animation/utils";

const FeaturedWork = () => {
  const [active, setActive] = useState(null);
  const previewRef = useRef(null);
  const cursor = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  // Move the preview with a ref + one paint per frame instead of setState
  // on every mousemove (that re-rendered the whole list).
  useEffect(() => {
    const node = previewRef.current;
    if (!node) return undefined;

    const paint = () => {
      frame.current = 0;
      node.style.transform = `translate(${cursor.current.x + 28}px, ${
        cursor.current.y - 120
      }px)`;
    };

    window.__featuredPreviewPaint = () => {
      if (!frame.current) frame.current = requestAnimationFrame(paint);
    };

    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
      delete window.__featuredPreviewPaint;
    };
  }, []);

  const onMove = (e) => {
    cursor.current = { x: e.clientX, y: e.clientY };
    if (window.__featuredPreviewPaint) window.__featuredPreviewPaint();
  };

  return (
    <div className="featured-work" onMouseMove={onMove}>
      <header className="section__header">
        <p className="eyebrow" {...heliumAttrs("fade")}>
          Selected work
        </p>
        <h2 {...heliumAttrs("blurScaleIn")}>Brand product experiences</h2>
        <p className="section__lead" {...heliumAttrs("bottomFadeIn")}>
          High-conversion brand launches — Noise, Leaf, FIKN, and Lumineve —
          motion-led storytelling with Next.js, React, and Helium.
        </p>
      </header>

      <div
        ref={previewRef}
        className={`featured-preview ${active ? "is-visible" : ""}`}
        aria-hidden="true"
      >
        {active && <img src={active.image} alt="" loading="lazy" decoding="async" />}
      </div>

      <ul className="featured-list">
        {featuredProjects.map((project, index) => (
          <li
            key={project.id}
            className="project-row"
            onMouseEnter={() => setActive(project)}
            onMouseLeave={() => setActive(null)}
            {...heliumAttrs("slideInUp", {
              viewSettings: { once: true },
              transitionSettings: {
                duration: 0.75,
                delay: index * 0.08,
              },
            })}
          >
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="project-row__link"
            >
              <span className="project-row__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="project-row__copy">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="project-card__tech">
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <span className="project-row__cta">
                View live
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 17L17 7M17 7H8M17 7V16"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FeaturedWork;
