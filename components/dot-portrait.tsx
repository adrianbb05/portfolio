"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const SOURCE = "/portrait/adrian-dots.svg";
const WIDTH = 1728;
const HEIGHT = 1801;
const ASSEMBLE_MS = 1500;
const STAGGER_MS = 700;
const POINTER_RADIUS = 300;
const POINTER_PUSH = 95;
/** Larger on touch, so the movement stays visible around the fingertip. */
const TOUCH_RADIUS = 460;
const TOUCH_PUSH = 150;
const SPRING = 0.035;
const DAMPING = 0.86;
const STEP_MS = 1000 / 120;

type Dot = {
  homeX: number;
  homeY: number;
  startX: number;
  startY: number;
  delay: number;
  offsetX: number;
  offsetY: number;
  velocityX: number;
  velocityY: number;
  /** Per-dot variation, so hovering scatters the dots instead of bending the grid. */
  strength: number;
  drift: number;
};
type DotGroup = { color: string; opacity: number; radius: number; dots: Dot[] };

/** The SVG is both the static portrait and the particle data, so the two always match. */
function parseDots(svg: string): DotGroup[] {
  const paths = new DOMParser().parseFromString(svg, "image/svg+xml").querySelectorAll("path");
  return Array.from(paths, (path) => {
    // Dots are zero-length strokes, each positioned relative to the previous one.
    let homeX = 0;
    let homeY = 0;
    const dots = Array.from(
      (path.getAttribute("d") ?? "").matchAll(/m(-?\d+) (-?\d+)/g),
      (match) => {
        homeX += Number(match[1]);
        homeY += Number(match[2]);
        const angle = Math.random() * Math.PI * 2;
        const distance = 80 + Math.random() * 280;
        return {
          homeX,
          homeY,
          startX: Math.cos(angle) * distance,
          startY: Math.sin(angle) * distance,
          delay: (homeY / HEIGHT) * STAGGER_MS * 0.7 + Math.random() * STAGGER_MS * 0.3,
          offsetX: 0,
          offsetY: 0,
          velocityX: 0,
          velocityY: 0,
          strength: 0.45 + Math.random() * 0.75,
          drift: (Math.random() - 0.5) * 1.1,
        };
      },
    );
    return {
      color: path.getAttribute("stroke") ?? "#e9edf0",
      opacity: Number(path.getAttribute("stroke-opacity") ?? 1),
      radius: Number(path.getAttribute("stroke-width") ?? 0) / 2,
      dots,
    };
  });
}

function animatePortrait(frame: HTMLElement, canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) {
    return () => {};
  }

  const abort = new AbortController();
  const { signal } = abort;
  let groups: DotGroup[] = [];
  let phase: "loading" | "waiting" | "assembling" | "settled" = "loading";
  let inView = false;
  let startedAt = 0;
  let request = 0;
  let lastFrame = 0;
  let pointer: { x: number; y: number; radius: number; push: number } | null = null;

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
  };

  /** Hand over to the static image whenever nothing is moving. */
  const rest = () => {
    phase = "settled";
    delete frame.dataset.animating;
    context.clearRect(0, 0, canvas.width, canvas.height);
  };

  const draw = (now: number) => {
    request = 0;
    const scale = canvas.width / WIDTH;
    const elapsed = now - startedAt;
    // Fixed-size steps keep the spring equally fast on 60 Hz and 120 Hz screens.
    const steps = Math.min(4, Math.max(1, Math.round((now - lastFrame) / STEP_MS)));
    lastFrame = now;
    const assembling = phase === "assembling";
    let moving = assembling && elapsed < ASSEMBLE_MS + STAGGER_MS;

    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.setTransform(scale, 0, 0, scale, 0, 0);

    for (const group of groups) {
      context.fillStyle = group.color;
      context.globalAlpha =
        group.opacity * (assembling ? Math.min(1, Math.max(0, elapsed / 600)) : 1);
      context.beginPath();
      for (const dot of group.dots) {
        let x = dot.homeX;
        let y = dot.homeY;
        if (assembling) {
          const progress = Math.min(1, Math.max(0, (elapsed - dot.delay) / ASSEMBLE_MS));
          const remaining = (1 - progress) ** 4;
          x += dot.startX * remaining;
          y += dot.startY * remaining;
        } else {
          let targetX = 0;
          let targetY = 0;
          if (pointer) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const distance = Math.hypot(dx, dy);
            if (distance > 0 && distance < pointer.radius) {
              const push = (1 - distance / pointer.radius) ** 1.5 * pointer.push * dot.strength;
              const angle = Math.atan2(dy, dx) + dot.drift;
              targetX = Math.cos(angle) * push;
              targetY = Math.sin(angle) * push;
            }
          }
          for (let step = 0; step < steps; step += 1) {
            dot.velocityX = (dot.velocityX + (targetX - dot.offsetX) * SPRING) * DAMPING;
            dot.velocityY = (dot.velocityY + (targetY - dot.offsetY) * SPRING) * DAMPING;
            dot.offsetX += dot.velocityX;
            dot.offsetY += dot.velocityY;
          }
          if (
            Math.abs(targetX - dot.offsetX) + Math.abs(targetY - dot.offsetY) > 0.2 ||
            Math.abs(dot.velocityX) + Math.abs(dot.velocityY) > 0.05
          ) {
            moving = true;
          }
          x += dot.offsetX;
          y += dot.offsetY;
        }
        context.moveTo(x + group.radius, y);
        context.arc(x, y, group.radius, 0, Math.PI * 2);
      }
      context.fill();
    }

    if (moving) {
      request = requestAnimationFrame(draw);
    } else if (assembling || !pointer) {
      context.setTransform(1, 0, 0, 1, 0, 0);
      rest();
    }
  };

  const wake = () => {
    if (!request) {
      request = requestAnimationFrame(draw);
    }
  };

  const assemble = () => {
    resize();
    phase = "assembling";
    startedAt = performance.now();
    wake();
  };

  const load = async () => {
    try {
      const response = await fetch(SOURCE, { signal });
      if (!response.ok) {
        return;
      }
      groups = parseDots(await response.text());
    } catch {
      return; // The static portrait stays in place.
    }
    if (signal.aborted) {
      return;
    }
    // Only now may touches move the dots instead of scrolling the page.
    frame.dataset.interactive = "true";
    if (inView) {
      // Already being looked at: do not scatter a portrait the visitor can see.
      phase = "settled";
    } else {
      phase = "waiting";
      frame.dataset.animating = "true";
    }
  };

  const nearby = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) {
        return;
      }
      nearby.disconnect();
      void load();
    },
    { rootMargin: "1200px 0px" },
  );
  const visible = new IntersectionObserver(
    ([entry]) => {
      inView = entry.intersectionRatio >= 0.25;
      if (inView && phase === "waiting") {
        assemble();
      }
    },
    { threshold: [0, 0.25] },
  );
  visible.observe(frame);
  nearby.observe(frame);

  const follow = (event: PointerEvent) => {
    if (phase !== "settled" || !event.isPrimary) {
      return;
    }
    const touch = event.pointerType === "touch";
    const bounds = canvas.getBoundingClientRect();
    pointer = {
      x: ((event.clientX - bounds.left) / bounds.width) * WIDTH,
      y: ((event.clientY - bounds.top) / bounds.height) * HEIGHT,
      radius: touch ? TOUCH_RADIUS : POINTER_RADIUS,
      push: touch ? TOUCH_PUSH : POINTER_PUSH,
    };
    if (!frame.dataset.animating) {
      resize();
      frame.dataset.animating = "true";
    }
    wake();
  };
  // Also fires when a finger is lifted or the browser cancels the touch.
  const release = (event: PointerEvent) => {
    if (!event.isPrimary) {
      return;
    }
    pointer = null;
    if (phase === "settled" && frame.dataset.animating) {
      wake();
    }
  };
  frame.addEventListener("pointerdown", follow, { signal });
  frame.addEventListener("pointermove", follow, { signal });
  frame.addEventListener("pointerleave", release, { signal });

  return () => {
    abort.abort();
    delete frame.dataset.interactive;
    nearby.disconnect();
    visible.disconnect();
    cancelAnimationFrame(request);
    context.setTransform(1, 0, 0, 1, 0, 0);
    rest();
  };
}

export function DotPortrait({ alt }: { alt: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    if (!frame || !canvas || !window.IntersectionObserver) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    const update = () => {
      stop?.();
      stop = reducedMotion.matches ? undefined : animatePortrait(frame, canvas);
    };
    update();
    reducedMotion.addEventListener("change", update);
    return () => {
      reducedMotion.removeEventListener("change", update);
      stop?.();
    };
  }, []);

  return (
    <div className="dot-portrait" ref={frameRef}>
      <Image src={SOURCE} alt={alt} width={WIDTH} height={HEIGHT} unoptimized draggable={false} />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
