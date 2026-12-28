"use client";

import { useRef } from "react";

export default function Magnetic({ children, className = "", strength = 0.22 }) {
  const nodeRef = useRef(null);

  const handlePointerMove = (event) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const node = nodeRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    node.style.transition = "transform 80ms linear";
    node.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
  };

  const reset = () => {
    const node = nodeRef.current;
    if (!node) return;

    node.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
    node.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <span
      ref={nodeRef}
      className={`inline-block ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onBlur={reset}
    >
      {children}
    </span>
  );
}
