import React from "react";
import { Link } from "react-scroll";
import { RESUME_URL } from "../constants";
import { heliumAttrs } from "../helium-animation/utils";
import { useMagnetic } from "../hooks/useMagnetic";
import GreetingCycle from "../components/GreetingCycle";
import SplitText from "../components/SplitText";
import StatusPill from "../components/StatusPill";
import SocialLinks from "../components/SocialLinks";
import BorderBeam from "../components/BorderBeam";

const Home = () => {
  const ctaPrimary = useMagnetic(0.28);
  const ctaGhost = useMagnetic(0.28);

  return (
    <section id="home" className="hero">
      <StatusPill />
      <div className="hero__atmosphere" aria-hidden="true" />
      <div className="hero__spot-layer" aria-hidden="true">
        <span className="hero__spot" />
      </div>
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__orb hero__orb--one" aria-hidden="true" />
      <div className="hero__orb hero__orb--two" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__greeting" {...heliumAttrs("fade")}>
            <GreetingCycle />
            <span className="hero__greeting-sep">—</span>
            <span className="hero__role">
              Software engineer · Product experiences
            </span>
          </p>

          <h1 className="hero__brand">
            <span className="hero__brand-line">
              <SplitText text="Akash" mode="chars" animation="textRevealUp" />
            </span>
            <span className="hero__brand-line hero__brand-line--accent">
              <SplitText text="Sharma" mode="chars" animation="textRevealUp" />
            </span>
          </h1>

          <p className="hero__headline">
            <SplitText
              text="I craft motion-led web & mobile products that feel intentional."
              mode="words"
              animation="slideInUp"
            />
          </p>

          <p className="hero__support" {...heliumAttrs("bottomFadeIn")}>
            Front-end and full-stack engineer shipping Next.js / React product
            experiences for Noise, Leaf, FIKN, Lumineve, and AI-powered
            platforms.
          </p>

          <div className="hero__cta" {...heliumAttrs("fade")}>
            <span ref={ctaPrimary} className="magnetic">
              <Link
                to="projects"
                spy
                smooth
                offset={-72}
                className="btn btn--primary"
              >
                <BorderBeam
                  colorFrom="#e9ffd0"
                  colorTo="#cdf564"
                  duration={4.5}
                  thickness={2}
                  arc={120}
                  radius={999}
                />
                View projects
              </Link>
            </span>
            <span ref={ctaGhost} className="magnetic">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn--ghost"
              >
                Resume
              </a>
            </span>
          </div>

          <dl className="hero__facts" {...heliumAttrs("fade")}>
            <div>
              <dt>Experience</dt>
              <dd>6 years</dd>
            </div>
            <div>
              <dt>Brands</dt>
              <dd>23 shipped</dd>
            </div>
            <div>
              <dt>Now</dt>
              <dd>Helium · 2024–</dd>
            </div>
          </dl>

          <div {...heliumAttrs("fade")}>
            <SocialLinks />
          </div>
        </div>

        <div
          className="hero__visual"
          {...heliumAttrs("slideInUp", {
            viewSettings: { once: true },
            transitionSettings: { duration: 1 },
          })}
        >
          <div className="hero__panel" data-tilt>
            <BorderBeam
              colorFrom="#cdf564"
              colorTo="#b794f6"
              duration={7}
              thickness={2.5}
              arc={160}
              radius={26}
            />
            <span className="hero__panel-label">Currently</span>
            <strong>Helium</strong>
            <p>
              Full-stack / frontend-heavy engineer — website builder, brand
              PDPs, and Impulse analytics.
            </p>
            <ul>
              <li>Helium · May 2024 — Present</li>
              <li>Vaionex · 2023 — 2024</li>
              <li>Cloudstok · 2021 — 2023</li>
            </ul>
            <div className="hero__panel-glow" aria-hidden="true" />
          </div>
          <span className="hero__chip hero__chip--a">6 years shipping</span>
          <span className="hero__chip hero__chip--b">23 brands</span>
        </div>
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
};

export default Home;
