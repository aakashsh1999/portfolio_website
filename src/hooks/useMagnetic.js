import { useEffect, useRef } from "react";
import { createSpring, stepSpring, isSettled } from "../spring";

/**
 * Magnetic pointer pull on a spring, not a CSS easing.
 *
 * The button leans toward the cursor with `follow` physics (no lag, no
 * overshoot) and springs back when the pointer leaves. The loop stops as
 * soon as both springs rest, so an idle page burns no frames.
 */
export function useMagnetic(strength = 0.35) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;

    const springX = createSpring(0, "follow");
    const springY = createSpring(0, "follow");
    let frame = 0;
    let last = 0;

    const paint = (ts) => {
      frame = 0;
      const dt = last ? (ts - last) / 1000 : 1 / 60;
      last = ts;

      stepSpring(springX, dt);
      stepSpring(springY, dt);

      el.style.transform = `translate3d(${springX.value.toFixed(2)}px, ${springY.value.toFixed(
        2
      )}px, 0)`;

      if (!isSettled(springX) || !isSettled(springY)) {
        frame = requestAnimationFrame(paint);
      } else {
        last = 0;
      }
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      springX.target = (e.clientX - (rect.left + rect.width / 2)) * strength;
      springY.target = (e.clientY - (rect.top + rect.height / 2)) * strength;
      kick();
    };

    const onLeave = () => {
      springX.target = 0;
      springY.target = 0;
      kick();
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.style.transform = "";
    };
  }, [strength]);

  return ref;
}
