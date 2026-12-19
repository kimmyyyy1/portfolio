import { useEffect, type RefObject } from 'react';

type ScrollSubscriber = () => void;

const subscribers = new Set<ScrollSubscriber>();
let rafId: number | null = null;
let listenersAttached = false;

function flushSubscribers() {
  rafId = null;
  subscribers.forEach((fn) => fn());
}

function scheduleFlush() {
  if (rafId !== null) return;
  rafId = window.requestAnimationFrame(flushSubscribers);
}

export function subscribeScroll(fn: ScrollSubscriber) {
  subscribers.add(fn);
  if (!listenersAttached && typeof window !== 'undefined') {
    window.addEventListener('scroll', scheduleFlush, { passive: true });
    window.addEventListener('resize', scheduleFlush, { passive: true });
    listenersAttached = true;
  }

  return () => {
    subscribers.delete(fn);
    if (subscribers.size === 0 && listenersAttached) {
      window.removeEventListener('scroll', scheduleFlush);
      window.removeEventListener('resize', scheduleFlush);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      listenersAttached = false;
    }
  };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface ViewportParallaxOptions {
  offset?: number;
  scale?: number;
  anchorRef?: RefObject<HTMLElement | null>;
  disabled?: boolean;
}

/**
 * Applies smooth, GPU-accelerated translate3d parallax relative to the viewport center.
 */
export function useViewportParallax<T extends HTMLElement>(
  ref: RefObject<T | null>,
  {
    offset = 14,
    scale = 1,
    anchorRef,
    disabled = false,
  }: ViewportParallaxOptions = {}
) {
  useEffect(() => {
    if (disabled || prefersReducedMotion()) {
      if (ref.current) {
        ref.current.style.transform = '';
      }
      return;
    }

    const update = () => {
      const target = ref.current;
      const anchor = anchorRef?.current ?? target;
      if (!target || !anchor) return;

      const rect = anchor.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 800;

      // Normalized position relative to viewport center: [-1, 1]
      const elementCenter = rect.top + rect.height / 2;
      const rawProgress =
        (elementCenter - viewportHeight / 2) / (viewportHeight * 0.75);
      const clamped = Math.max(-1, Math.min(1, rawProgress));

      // Keep mobile motion subtle so stacked cards never collide
      const effectiveOffset =
        window.innerWidth < 768 ? offset * 0.5 : offset;
      const y = clamped * effectiveOffset;

      target.style.transform =
        scale !== 1
          ? `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale})`
          : `translate3d(0, ${y.toFixed(2)}px, 0)`;
    };

    update();
    const unsubscribe = subscribeScroll(update);
    return () => {
      unsubscribe();
      if (ref.current) {
        ref.current.style.transform = '';
      }
    };
  }, [ref, offset, scale, anchorRef, disabled]);
}

interface WindowParallaxOptions {
  speed?: number;
  maxOffset?: number;
}

/**
 * Applies scroll-linked depth offset based on window.scrollY (ideal for fixed background layers).
 */
export function useWindowParallax<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { speed = -0.08, maxOffset = 180 }: WindowParallaxOptions = {}
) {
  useEffect(() => {
    if (prefersReducedMotion()) {
      if (ref.current) {
        ref.current.style.transform = '';
      }
      return;
    }

    const update = () => {
      const target = ref.current;
      if (!target) return;

      const raw = window.scrollY * speed;
      const clamped = Math.max(-maxOffset, Math.min(maxOffset, raw));
      target.style.transform = `translate3d(0, ${clamped.toFixed(2)}px, 0)`;
    };

    update();
    const unsubscribe = subscribeScroll(update);
    return () => {
      unsubscribe();
      if (ref.current) {
        ref.current.style.transform = '';
      }
    };
  }, [ref, speed, maxOffset]);
}

/**
 * Updates a reading progress bar via GPU scaleX inside the shared RAF scroll loop.
 */
export function useScrollProgress<T extends HTMLElement>(ref: RefObject<T | null>) {
  useEffect(() => {
    const update = () => {
      const target = ref.current;
      if (!target) return;

      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      target.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    update();
    return subscribeScroll(update);
  }, [ref]);
}
