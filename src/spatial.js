/**
 * Spatial scene: one pointer listener for the whole page.
 *
 * - Elements with `data-tilt` lean toward the pointer on a spring, so the
 *   card follows the hand with weight and settles instead of snapping.
 * - The hero glow follows the pointer on its own layer.
 *
 * Runs on fine pointers only, stops on reduced motion, and writes inside a
 * single requestAnimationFrame. The loop parks itself the moment every
 * spring is at rest, so an idle page costs no frames and scroll stays cheap
 * (transform only, no blur, no fixed layers — Firefox safe).
 */

import { createSpring, stepSpring, isSettled } from "./spring";

const MAX_TILT = 6;
const SPOT_SIZE = 560;

export const initSpatialScene = () => {
  if (typeof window === "undefined") return () => {};

  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || calm) return () => {};

  const hero = document.querySelector(".hero");
  const spot = hero ? hero.querySelector(".hero__spot") : null;

  const tiltX = createSpring(0, "follow");
  const tiltY = createSpring(0, "follow");

  let target = null;
  let point = null;
  let frame = 0;
  let last = 0;
  let box = null;

  const clamp = (v) => Math.max(-0.5, Math.min(0.5, v));

  const reset = (el) => {
    if (!el) return;
    el.classList.remove("is-tilting");
    el.style.transform = "";
  };

  const aim = () => {
    if (!target || !point) {
      tiltX.target = 0;
      tiltY.target = 0;
      return;
    }
    if (!box) box = target.getBoundingClientRect();
    if (!box.width || !box.height) return;
    tiltX.target = -clamp((point.y - box.top) / box.height - 0.5) * MAX_TILT * 2;
    tiltY.target = clamp((point.x - box.left) / box.width - 0.5) * MAX_TILT * 2;
  };

  const paint = (ts) => {
    frame = 0;
    const dt = last ? (ts - last) / 1000 : 1 / 60;
    last = ts;

    stepSpring(tiltX, dt);
    stepSpring(tiltY, dt);

    if (target && point && box) {
      target.classList.add("is-tilting");
      target.style.transform =
        `perspective(1200px) rotateX(${tiltX.value.toFixed(2)}deg) ` +
        `rotateY(${tiltY.value.toFixed(2)}deg) translateZ(4px)`;
    }

    if (spot && hero && box) {
      const visible = box.bottom > 0 && box.top < window.innerHeight;
      if (visible && point) {
        const lx = point.x - box.left - SPOT_SIZE / 2;
        const ly = point.y - box.top - SPOT_SIZE / 2;
        spot.style.opacity = "1";
        spot.style.transform = `translate3d(${lx.toFixed(0)}px, ${ly.toFixed(0)}px, 0)`;
      } else {
        spot.style.opacity = "0";
      }
    }

    if (!isSettled(tiltX) || !isSettled(tiltY)) {
      frame = requestAnimationFrame(paint);
    } else {
      last = 0;
    }
  };

  const kick = () => {
    if (!frame) frame = requestAnimationFrame(paint);
  };

  const onMove = (event) => {
    const el =
      event.target instanceof Element ? event.target.closest("[data-tilt]") : null;

    if (el !== target) {
      reset(target);
      target = el;
      box = null;
      // Start the new card flat, then let it lean in.
      tiltX.value = 0;
      tiltY.value = 0;
      tiltX.velocity = 0;
      tiltY.velocity = 0;
    }

    point = { x: event.clientX, y: event.clientY };
    aim();
    kick();
  };

  const onLeave = () => {
    reset(target);
    target = null;
    point = null;
    box = null;
    tiltX.target = 0;
    tiltY.target = 0;
    tiltX.velocity = 0;
    tiltY.velocity = 0;
    if (spot) spot.style.opacity = "0";
    kick();
  };

  const onScroll = () => {
    if (target) {
      box = null;
      aim();
      kick();
    }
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
