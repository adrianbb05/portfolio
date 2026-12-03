"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type RevealVariant = "rise" | "from-left" | "from-right" | "scale" | "fade";

export function Reveal({
  children,
  as: Component = "div",
  className = "",
  delay = 0,
  variant = "rise",
}: {
  children: ReactNode;
  as?: "div" | "article";
  className?: string;
  delay?: number;
  variant?: RevealVariant;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (
      !node ||
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const bounds = node.getBoundingClientRect();
    const initiallyVisible = bounds.bottom > 0 && bounds.top < window.innerHeight - 35;
    node.dataset.direction = bounds.bottom <= 0 ? "up" : "down";
    node.dataset.visible = initiallyVisible ? "true" : "false";
    node.dataset.reveal = "true";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.dataset.visible = "true";
        } else {
          node.dataset.direction =
            entry.boundingClientRect.top >= (entry.rootBounds?.bottom ?? window.innerHeight - 35)
              ? "down"
              : "up";
          node.dataset.visible = "false";
        }
      },
      { threshold: 0, rootMargin: "0px 0px -35px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={(node) => {
        ref.current = node;
      }}
      className={`reveal ${className}`}
      data-variant={variant}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Component>
  );
}
