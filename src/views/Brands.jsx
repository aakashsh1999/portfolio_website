import React from "react";
import { brands, clientBrands } from "../data/brands";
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
            for {brands.length + clientBrands.length} D2C brands and clients.
          </p>
        </header>

        <div className="brands-groups">
          <div className="brands-group" {...heliumAttrs("slideInUp", {
            viewSettings: { once: true },
            transitionSettings: { duration: 0.6 },
          })}>
            <h3>
              Platform work <span>Helium · commerce, catalogues, AI</span>
            </h3>
            <ul className="brand-grid">
              {brands.map((brand) => (
                <li key={brand} className="brand-chip">
                  {brand}
                </li>
              ))}
            </ul>
          </div>

          <div className="brands-group" {...heliumAttrs("slideInUp", {
            viewSettings: { once: true },
            transitionSettings: { duration: 0.6, delay: 0.08 },
          })}>
            <h3>
              Client builds <span>themes, apps, waitlists</span>
            </h3>
            <ul className="brand-grid brand-grid--clients">
              {clientBrands.map((brand) => (
                <li key={brand} className="brand-chip brand-chip--client">
                  {brand}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brands;
