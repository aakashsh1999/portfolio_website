import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Cursor: a liquid drop.
 *
 * Three soft drops follow the pointer, each slower than the one in front.
 * They overlap into one liquid shape, and the lead drop stretches along the
 * direction of travel, so the drop feels like it has weight.
 *
 * Everything moves with transform (compositor only, no layout) and the
 * animation loop stops when the pointer is at rest.
 */
const CustomCursor = () => {
  const dotRef = useRef(null);
  const leadRef = useRef(null);
  const midRef = useRef(null);
  const tailRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return undefined;

    const dot = dotRef.current;
    const lead = leadRef.current;
    const mid = midRef.current;
    const tail = tailRef.current;
    if (!dot || !lead || !mid || !tail) return undefined;
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    document.documentElement.classList.add("has-custom-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let lx = x;
    let ly = y;
    let mx = x;
    let my = y;
    let tx = x;
    let ty = y;
    let angle = 0;
    let stretch = 0; // 0 at rest, 1 at full speed
    let hovering = false;
    let pressed = false;
    let visible = false;
    let frame = 0;

    const show = () => {
      if (visible) return;
      visible = true;
      [dot, lead, mid, tail].forEach((el) => el.classList.add("is-active"));
    };

    const loop = () => {
      frame = 0;

      // Speed of the pointer since the last frame sets the stretch.
      const dx = x - lx;
      const dy = y - ly;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.6) angle = Math.atan2(dy, dx);
      stretch += (Math.min(dist / 26, 1) - stretch) * 0.3;

      // Each drop catches up at its own rate; the tail drifts the most.
      lx += (x - lx) * 0.42;
      ly += (y - ly) * 0.42;
      mx += (x - mx) * 0.2;
      my += (y - my) * 0.2;
      tx += (x - tx) * 0.1;
      ty += (y - ty) * 0.1;

      const base = pressed ? 0.72 : hovering ? 1.45 : 1;
      const speedOut = 1 + stretch * (hovering ? 0.35 : 0.8);
      const speedIn = 1 - stretch * 0.3;

      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${
        pressed ? 1.6 : hovering ? 0.5 : 1
      })`;
      lead.style.transform = `translate3d(${lx}px, ${ly}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${
        base * speedOut
      }, ${base * speedIn})`;
      mid.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${
        base * (1 + stretch * 0.45)
      }, ${1 - stretch * 0.2})`;
      tail.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%) scale(${
        base * (1 + stretch * 0.3)
      })`;

      const moving =
        Math.abs(x - lx) > 0.2 ||
        Math.abs(y - ly) > 0.2 ||
        Math.abs(x - tx) > 0.2 ||
        Math.abs(y - ty) > 0.2 ||
        stretch > 0.01;
      if (moving) frame = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      // The sharp point sits on the true pointer, even before the next frame
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${
        pressed ? 1.6 : hovering ? 0.5 : 1
      })`;
      show();
      kick();
    };

    const onOver = (e) => {
      const target = e.target.closest(
        "a, button, .magnetic, .project-row, .btn, input, textarea, label"
      );
      hovering = Boolean(target);
      kick();
    };

    const onDown = () => {
      pressed = true;
      kick();
    };

    const onUp = () => {
      pressed = false;
      kick();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <>
      <div ref={tailRef} className="cursor-blob cursor-blob--tail" aria-hidden="true" />
      <div ref={midRef} className="cursor-blob cursor-blob--mid" aria-hidden="true" />
      <div ref={leadRef} className="cursor-blob cursor-blob--lead" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>,
    document.body
  );
};

export default CustomCursor;
