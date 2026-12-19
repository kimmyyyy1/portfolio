import { useRef, type ReactNode } from 'react';
import { useViewportParallax } from '../hooks/useParallax';

interface ParallaxProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function Parallax({
  children,
  offset = 12,
  className = '',
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  useViewportParallax(ref, { offset });

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
