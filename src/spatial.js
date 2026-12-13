/**
 * Spatial scene: one pointer listener for the whole page.
 *
 * - Elements with `data-tilt` lean toward the pointer (perspective rotate).
 * - The hero glow follows the pointer on its own layer.
 *
 * Runs on fine pointers only, stops on reduced motion, and writes inside a
 * single requestAnimationFrame so scroll and paint stay cheap (Firefox safe:
 * transform only, no blur, no fixed layers).
 */

const MAX_TILT = 6;
const SPOT_SIZE = 560;

export const initSpatialScene = () => {
  if (typeof window === "undefined") return () => {};

  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || calm) return () => {};

  const hero = document.querySelector(".hero");
  const spot = hero ? hero.querySelector(".hero__spot") : null;

  let target = null;
  let point = null;
  let frame = 0;

  const reset = (el) => {
    if (!el) return;
    el.classList.remove("is-tilting");
    el.style.transform = "";
  };

  const paint = () => {
    frame = 0;
    if (!point) return;

    const { x, y } = point;

    if (target) {
      const box = target.getBoundingClientRect();
      if (box.width && box.height) {
        const px = (x - box.left) / box.width - 0.5;
        const py = (y - box.top) / box.height - 0.5;
        const clamp = (v) => Math.max(-0.5, Math.min(0.5, v));
        const rx = (-clamp(py) * MAX_TILT * 2).toFixed(2);
        const ry = (clamp(px) * MAX_TILT * 2).toFixed(2);
        target.classList.add("is-tilting");
        target.style.transform =
          `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
      }
    }

    if (spot && hero) {
      const box = hero.getBoundingClientRect();
      if (box.bottom > 0 && box.top < window.innerHeight) {
        const lx = x - box.left - SPOT_SIZE / 2;
        const ly = y - box.top - SPOT_SIZE / 2;
        spot.style.opacity = "1";
        spot.style.transform = `translate3d(${lx.toFixed(0)}px, ${ly.toFixed(0)}px, 0)`;
      }
    }
  };

  const onMove = (event) => {
    const el =
      event.target instanceof Element ? event.target.closest("[data-tilt]") : null;

    if (el !== target) {
      reset(target);
      target = el;
    }

    point = { x: event.clientX, y: event.clientY };
    if (!frame) frame = requestAnimationFrame(paint);
  };

  const onLeave = () => {
    reset(target);
    target = null;
    point = null;
    if (spot) spot.style.opacity = "0";
  };

  const onScroll = () => {
    if (!frame && point) frame = requestAnimationFrame(paint);
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerleave", onLeave, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("scroll", onScroll);
    if (frame) cancelAnimationFrame(frame);
    reset(target);
  };
};
