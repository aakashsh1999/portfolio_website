import React from "react";
import { brands } from "../data/brands";
import { heliumAttrs } from "../helium-animation/utils";

const Brands = () => {
  return (
    <section id="brands" className="section section--brands">
      <div className="container">
        <header className="section__header">
          <p className="eyebrow" {...heliumAttrs("fade")}>
            Brands
          </p>
          <h2 {...heliumAttrs("blurScaleIn")}>Brands I have shipped for</h2>
          <p className="section__lead" {...heliumAttrs("bottomFadeIn")}>
            Storefronts, launch pages, personalisation, catalogues and AI tools
            for {brands.length} D2C brands and clients in India.
          </p>
        </header>

        <ul className="brand-grid">
          {brands.map((brand, index) => (
            <li
              key={brand}
              className="brand-chip"
              {...heliumAttrs("slideInUp", {
                viewSettings: { once: true },
                transitionSettings: {
                  duration: 0.5,
                  delay: Math.min(index * 0.02, 0.3),
                },
              })}
            >
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Brands;
