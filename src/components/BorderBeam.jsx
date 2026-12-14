import React from "react";
import "./border-beam.css";

/**
 * Border beam: a soft rainbow light that rides the border of a card or button.
 * Idea from libraries.dev/border-beam. Written by hand so it runs on React 17
 * with no npm package, no JavaScript loop and no extra bytes of runtime.
 *
 * Put it inside any element that has `position: relative`.
 */
const BorderBeam = ({
  colorFrom = "#58d3a4",
  colorTo = "#b794f6",
  duration = 6,
  thickness = 1.5,
  arc = 130,
  radius,
  className = "",
}) => (
  <span
    className={`beam${className ? ` ${className}` : ""}`}
    aria-hidden="true"
    style={{
      "--beam-from": colorFrom,
      "--beam-to": colorTo,
      "--beam-arc": `${arc}deg`,
      "--beam-duration": `${duration}s`,
      "--beam-thickness": `${thickness}px`,
      ...(radius != null
        ? { "--beam-radius": typeof radius === "number" ? `${radius}px` : radius }
        : null),
    }}
  />
);

export default BorderBeam;
