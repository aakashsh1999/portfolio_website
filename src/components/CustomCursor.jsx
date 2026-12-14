import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Cursor: a lit dot on the pointer, a colour ring that follows, and a soft
 * halo that trails behind.
 *
 * Everything moves with transform (compositor only, no layout) and the
 * animation loop stops when the pointer is at rest. Writing left/top on
 * every frame forced a layout each frame and made scrolling choppy.
 */
const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const haloRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const halo = haloRef.current;
    if (!dot || !ring || !halo) return undefined;
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    document.documentElement.classList.add("has-custom-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let hx = x;
    let hy = y;
    let hovering = false;
    let pressed = false;
    let visible = false;
    let frame = 0;

    const show = () => {
      if (visible) return;
      visible = true;
      dot.classList.add("is-active");
      ring.classList.add("is-active");
      halo.classList.add("is-active");
    };

    const loop = () => {
      frame = 0;

      // The ring catches up fast, the halo drifts behind it.
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      hx += (x - hx) * 0.1;
      hy += (y - hy) * 0.1;

      const ringScale = pressed ? 0.8 : hovering ? 1.42 : 1;
      const dotScale = pressed ? 1.5 : hovering ? 0.45 : 1;

      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      halo.style.transform = `translate3d(${hx}px, ${hy}px, 0) translate(-50%, -50%)`;

      // Stop when everything has caught up, so idle pages burn no frames.
      const moving =
        Math.abs(x - rx) > 0.2 ||
        Math.abs(y - ry) > 0.2 ||
        Math.abs(x - hx) > 0.2 ||
        Math.abs(y - hy) > 0.2;
      if (moving) frame = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      // The bead sits on the true pointer, even before the next frame
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${
        pressed ? 1.5 : hovering ? 0.45 : 1
      })`;
      show();
      kick();
    };

    const onOver = (e) => {
      const target = e.target.closest(
        "a, button, .magnetic, .project-row, .btn, input, textarea, label"
      );
      hovering = Boolean(target);
      ring.classList.toggle("is-hover", hovering);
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
      <div ref={haloRef} className="cursor-halo" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>,
    document.body
  );
};

export default CustomCursor;
