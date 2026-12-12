import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Cursor follows with transform (compositor only, no layout) and the
 * animation loop stops when the pointer is at rest. Writing left/top on
 * every frame forced a layout each frame and made scrolling choppy.
 */
const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    document.documentElement.classList.add("has-custom-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let hovering = false;
    let visible = false;
    let frame = 0;

    const show = () => {
      if (visible) return;
      visible = true;
      dot.classList.add("is-active");
      ring.classList.add("is-active");
    };

    const loop = () => {
      frame = 0;
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${
        hovering ? 1.24 : 1
      })`;
      // Stop when the ring has caught up, so idle pages burn no frames.
      if (Math.abs(x - rx) > 0.2 || Math.abs(y - ry) > 0.2) {
        frame = requestAnimationFrame(loop);
      }
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      show();
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      kick();
    };

    const onOver = (e) => {
      const target = e.target.closest(
        "a, button, .magnetic, .project-row, .btn, input, textarea, label"
      );
      hovering = Boolean(target);
      ring.classList.toggle("is-hover", hovering);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>,
    document.body
  );
};

export default CustomCursor;
