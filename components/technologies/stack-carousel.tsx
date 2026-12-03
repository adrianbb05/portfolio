"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type TouchEvent,
  type WheelEvent,
} from "react";
import { type StackSlide } from "@/lib/content";
import { TechCards } from "@/components/technologies/tech-cards";

const SPEED_PX_PER_SEC = 28;
const RESUME_DELAY_MS = 1200;

export function StackCarousel({ slide }: { slide: StackSlide }) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const loopWidthRef = useRef(0);
  const positionRef = useRef(0);
  const lastObservedRef = useRef(0);
  const autoplayRef = useRef(false);
  const resumeAtRef = useRef(0);
  const draggingRef = useRef(false);
  const pointerPendingRef = useRef(false);
  const pointerStartXRef = useRef(0);
  const pointerStartYRef = useRef(0);
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  const touchScrollingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartPositionRef = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  function wrapPosition(value: number, width: number) {
    return width > 0 ? ((value % width) + width) % width : 0;
  }

  function recordPosition(position: number) {
    positionRef.current = position;
    lastObservedRef.current = position;
  }

  function pause() {
    if (autoplayRef.current) {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (viewport && track) {
        viewport.scrollLeft = positionRef.current;
        track.style.transform = "";
        track.style.willChange = "";
        lastObservedRef.current = viewport.scrollLeft;
      }
      autoplayRef.current = false;
    }
    resumeAtRef.current = performance.now() + RESUME_DELAY_MS;
  }

  useEffect(() => {
    const track = trackRef.current;
    const group = track?.querySelector("ul");
    if (!track || !group) {
      return;
    }
    const measure = () => {
      loopWidthRef.current =
        group.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
      positionRef.current = wrapPosition(positionRef.current, loopWidthRef.current);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(group);
    measure();
    return () => observer.disconnect();
  }, []);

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
      if (reducedMotion) {
        pause();
      }
      return;
    }
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) {
      return;
    }
    let frame = 0;
    let disposed = false;
    let lastTime = performance.now();

    const step = (now: number) => {
      if (disposed || viewportRef.current !== viewport || trackRef.current !== track) {
        return;
      }
      const elapsed = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const width = loopWidthRef.current;
      if (width > 0 && !document.hidden && !draggingRef.current && now >= resumeAtRef.current) {
        if (!autoplayRef.current) {
          positionRef.current = wrapPosition(viewport.scrollLeft, width);
          track.style.willChange = "transform";
          track.style.transform = `translate3d(${-positionRef.current}px, 0, 0)`;
          viewport.scrollLeft = 0;
          autoplayRef.current = true;
        }
        const next = wrapPosition(positionRef.current + SPEED_PX_PER_SEC * elapsed, width);
        positionRef.current = next;
        track.style.transform = `translate3d(${-next}px, 0, 0)`;
      }
      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
    };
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
    // Programmatic scroll events should not restart the interaction pause.
    if (autoplayRef.current || (!draggingRef.current && performance.now() >= resumeAtRef.current)) {
      return;
    }
    const width = loopWidthRef.current;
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
        pause();
        draggingRef.current = true;
        setDragging(true);
        dragStartXRef.current = event.clientX;
        dragStartPositionRef.current = viewportRef.current?.scrollLeft ?? 0;
      }
    }
    if (!draggingRef.current) {
      return;
    }
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }
    const width = loopWidthRef.current;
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

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartXRef.current = event.touches[0]?.clientX ?? 0;
    touchStartYRef.current = event.touches[0]?.clientY ?? 0;
    touchScrollingRef.current = false;
  }

  function handleTouchMove(event: TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0];
    if (!touch) {
      return;
    }
    const horizontal = Math.abs(touch.clientX - touchStartXRef.current);
    const vertical = Math.abs(touch.clientY - touchStartYRef.current);
    if (horizontal > 6 && horizontal > vertical) {
      touchScrollingRef.current = true;
      pause();
    }
  }

  function handleTouchEnd() {
    if (touchScrollingRef.current) {
      pause();
    }
    touchScrollingRef.current = false;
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
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onKeyDown={(event) => {
          if (
            ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(event.key)
          ) {
            pause();
          }
        }}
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
