import React from "react";
import { brands, clientBrands } from "../data/brands";
import { heliumAttrs } from "../helium-animation/utils";

const BrandItem = ({ brand }) => (
  <li className="brand-item">
    <img
      className={brand.mark ? "brand-item__mark" : undefined}
      src={brand.logo}
      alt=""
      width="36"
      height="36"
      loading="lazy"
      decoding="async"
    />
    <span>{brand.name}</span>
  </li>
);

const Brands = () => {
  const total = brands.length + clientBrands.length;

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
            for {total} D2C brands and clients.
          </p>
        </header>

        <div className="brands-groups">
          <div
            className="brands-group"
            {...heliumAttrs("slideInUp", {
              viewSettings: { once: true },
              transitionSettings: { duration: 0.6 },
            })}
          >
            <h3>
              Platform work <span>Helium · commerce, catalogues, AI</span>
            </h3>
            <ul className="brand-list">
              {brands.map((brand) => (
                <BrandItem key={brand.name} brand={brand} />
              ))}
            </ul>
          </div>

          <div
            className="brands-group"
            {...heliumAttrs("slideInUp", {
              viewSettings: { once: true },
              transitionSettings: { duration: 0.6, delay: 0.08 },
            })}
          >
            <h3>
              Client builds <span>themes, apps, waitlists</span>
            </h3>
            <ul className="brand-list brand-list--clients">
              {clientBrands.map((brand) => (
                <BrandItem key={brand.name} brand={brand} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brands;
