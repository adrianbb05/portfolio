"use client";

import { useEffect, useRef, useState, type PointerEvent, type WheelEvent } from "react";
import { type StackSlide } from "@/lib/content";

const SPEED_PX_PER_SEC = 46;
const RESUME_DELAY_MS = 500;

function TechCardList({ slide, duplicate = false }: { slide: StackSlide; duplicate?: boolean }) {
  return (
    <ul className="tech-carousel-group" aria-hidden={duplicate || undefined}>
      {slide.items.map((item) => (
        <li className="stack-tech-card" key={`${slide.id}-${duplicate ? "dup" : "main"}-${item.name}`}>
          <span className="mono">{item.role}</span>
          <h4>{item.name}</h4>
          <p>{item.detail}</p>
        </li>
      ))}
    </ul>
  );
}

export function StackCarousel({ slide }: { slide: StackSlide }) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const lastWrittenRef = useRef(0);
  const resumeAtRef = useRef(0);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartPosRef = useRef(0);
  const lastObservedScrollRef = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !inView) return;
    const viewport = viewportRef.current;
    const marquee = marqueeRef.current;
    if (!viewport || !marquee) return;

    let frame = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const loopWidth = marquee.scrollWidth / 2;
      if (loopWidth > 0 && !document.hidden && !draggingRef.current && now >= resumeAtRef.current) {
        posRef.current = (posRef.current + SPEED_PX_PER_SEC * dt) % loopWidth;
        viewport.scrollLeft = posRef.current;
        lastWrittenRef.current = viewport.scrollLeft;
        lastObservedScrollRef.current = viewport.scrollLeft;
      }

      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, reducedMotion]);

  function normalizeScroll(raw: number, loopWidth: number) {
    if (loopWidth <= 0) return 0;
    return ((raw % loopWidth) + loopWidth) % loopWidth;
  }

  function handleScroll() {
    if (reducedMotion) return;
    const viewport = viewportRef.current;
    const marquee = marqueeRef.current;
    if (!viewport || !marquee) return;

    const current = viewport.scrollLeft;
    if (!draggingRef.current && Math.abs(current - lastWrittenRef.current) < 1.5) return;

    const loopWidth = marquee.scrollWidth / 2;
    if (loopWidth <= 0) return;

    const delta = current - lastObservedScrollRef.current;
    let next = current;
    if (current >= loopWidth) {
      next = normalizeScroll(current, loopWidth);
      viewport.scrollLeft = next;
    } else if (current <= 1 && delta < 0) {
      next = loopWidth - 2;
      viewport.scrollLeft = next;
    }

    posRef.current = next;
    lastWrittenRef.current = next;
    lastObservedScrollRef.current = next;
    resumeAtRef.current = performance.now() + RESUME_DELAY_MS;
  }

  function handleWheel(event: WheelEvent<HTMLDivElement>) {
    if (reducedMotion) return;
    const viewport = viewportRef.current;
    const marquee = marqueeRef.current;
    if (!viewport || !marquee) return;

    if (event.shiftKey && event.deltaY !== 0 && event.deltaX === 0) {
      event.preventDefault();
      const loopWidth = marquee.scrollWidth / 2;
      const next = normalizeScroll(viewport.scrollLeft + event.deltaY, loopWidth);
      viewport.scrollLeft = next;
      posRef.current = next;
      lastWrittenRef.current = next;
      lastObservedScrollRef.current = next;
      resumeAtRef.current = performance.now() + RESUME_DELAY_MS;
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || event.pointerType !== "mouse" || event.button !== 0) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    draggingRef.current = true;
    setDragging(true);
    dragStartXRef.current = event.clientX;
    dragStartPosRef.current = viewport.scrollLeft;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    const viewport = viewportRef.current;
    const marquee = marqueeRef.current;
    if (!viewport || !marquee) return;

    const loopWidth = marquee.scrollWidth / 2;
    const next = normalizeScroll(dragStartPosRef.current - (event.clientX - dragStartXRef.current), loopWidth);
    viewport.scrollLeft = next;
    posRef.current = next;
    lastWrittenRef.current = next;
    lastObservedScrollRef.current = next;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    resumeAtRef.current = performance.now() + RESUME_DELAY_MS;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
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
        data-dragging={dragging ? "true" : undefined}
        onScroll={handleScroll}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={marqueeRef} className="tech-carousel-marquee">
          <TechCardList slide={slide} />
          <TechCardList slide={slide} duplicate />
        </div>
      </div>
    </article>
  );
}
