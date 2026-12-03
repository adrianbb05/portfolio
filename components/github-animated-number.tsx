"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/content";

export function GitHubAnimatedNumber({ value, locale }: { value: number; locale: Locale }) {
  const ref = useRef<HTMLSpanElement>(null);
  const finalValue = value.toLocaleString(locale);

  useEffect(() => {
    const node = ref.current;
    if (
      !node ||
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frame = 0;
    let disposed = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          if (disposed || !node.isConnected) {
            return;
          }
          const progress = Math.min((now - start) / 1500, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          node.textContent = Math.round(value * eased).toLocaleString(locale);
          if (progress < 1) {
            frame = requestAnimationFrame(step);
          } else {
            node.textContent = finalValue;
          }
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, locale, finalValue]);

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {finalValue}
      </span>
      <span className="github-visually-hidden">{finalValue}</span>
    </>
  );
}
