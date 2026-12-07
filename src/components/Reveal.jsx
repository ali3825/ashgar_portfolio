import React from "react";
import { useInView } from "../hooks.js";

/** Fades/slides children in when they enter the viewport. */
export default function Reveal({ children, delay = 0, as: Tag = "div", className = "", direction = "up" }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${direction} ${inView ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
