"use client";

import { useEffect, useRef, useState, type PointerEvent, type WheelEvent } from "react";
import { type StackSlide } from "@/lib/content";
import { TechCards } from "@/components/technologies/tech-cards";

const SPEED_PX_PER_SEC = 46;
const RESUME_DELAY_MS = 1200;

export function StackCarousel({ slide }: { slide: StackSlide }) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef(0);
  const lastWrittenRef = useRef(0);
  const lastObservedRef = useRef(0);
  const resumeAtRef = useRef(0);
  const draggingRef = useRef(false);
  const pointerPendingRef = useRef(false);
  const pointerStartXRef = useRef(0);
  const pointerStartYRef = useRef(0);
  const dragStartXRef = useRef(0);
  const dragStartPositionRef = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  function getLoopWidth() {
    const track = trackRef.current;
    const group = track?.querySelector("ul");
    if (!track || !group) {
      return 0;
    }
    return (
      group.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0)
    );
  }

  function wrapPosition(value: number, width: number) {
    return width > 0 ? ((value % width) + width) % width : 0;
  }

  function recordPosition(position: number) {
    positionRef.current = position;
    lastWrittenRef.current = position;
    lastObservedRef.current = position;
  }

  function pause() {
    resumeAtRef.current = performance.now() + RESUME_DELAY_MS;
  }

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) {
      return;
    }
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }
    let frame = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const elapsed = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const width = getLoopWidth();
      if (width > 0 && !document.hidden && !draggingRef.current && now >= resumeAtRef.current) {
        const next = wrapPosition(positionRef.current + SPEED_PX_PER_SEC * elapsed, width);
        viewport.scrollLeft = next;
        recordPosition(viewport.scrollLeft);
      }
      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, reducedMotion]);

  function handleScroll() {
    if (reducedMotion) {
      return;
    }
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }
    const current = viewport.scrollLeft;
    if (!draggingRef.current && Math.abs(current - lastWrittenRef.current) < 1.5) {
      return;
    }
    const width = getLoopWidth();
    if (width <= 0) {
      return;
    }

    const delta = current - lastObservedRef.current;
    let next = current;
    if (current >= width) {
      next = wrapPosition(current, width);
      viewport.scrollLeft = next;
    } else if (current <= 1 && delta < 0) {
      next = width - 2;
      viewport.scrollLeft = next;
    }
    recordPosition(next);
    pause();
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || event.pointerType !== "mouse" || event.button !== 0) {
      return;
    }
    pointerPendingRef.current = true;
    pointerStartXRef.current = event.clientX;
    pointerStartYRef.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (pointerPendingRef.current && !draggingRef.current) {
      const horizontal = Math.abs(event.clientX - pointerStartXRef.current);
      const vertical = Math.abs(event.clientY - pointerStartYRef.current);
      if (horizontal > 6 && horizontal > vertical) {
        draggingRef.current = true;
        setDragging(true);
        dragStartXRef.current = event.clientX;
        dragStartPositionRef.current = viewportRef.current?.scrollLeft ?? 0;
        pause();
      }
    }
    if (!draggingRef.current) {
      return;
    }
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }
    const width = getLoopWidth();
    if (width <= 0) {
      return;
    }
    const next = wrapPosition(
      dragStartPositionRef.current - (event.clientX - dragStartXRef.current),
      width,
    );
    viewport.scrollLeft = next;
    recordPosition(next);
    pause();
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (!pointerPendingRef.current) {
      return;
    }
    pointerPendingRef.current = false;
    if (draggingRef.current) {
      pause();
    }
    draggingRef.current = false;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function handleWheel(event: WheelEvent<HTMLDivElement>) {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || (event.shiftKey && event.deltaY !== 0)) {
      pause();
    }
  }

  return (
    <article ref={sectionRef} className="stack-context" aria-label={slide.title}>
      <div className="stack-context-head">
        <div className="stack-context-copy">
          <span className="project-kind">{slide.scope}</span>
          <h3>{slide.title}</h3>
          <p>{slide.summary}</p>
        </div>
      </div>
      <div
        ref={viewportRef}
        className="tech-carousel-viewport"
        data-dragging={dragging || undefined}
        role="region"
        aria-label={slide.title}
        tabIndex={0}
        onScroll={handleScroll}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={trackRef} className="tech-carousel-track">
          <TechCards slide={slide} />
          <TechCards slide={slide} duplicate />
        </div>
      </div>
    </article>
  );
}
