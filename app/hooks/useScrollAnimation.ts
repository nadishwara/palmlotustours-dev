"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface UseScrollAnimationProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  movementDistance?: number;
  startOffset?: number;
  smoothness?: number;
}

// Easing function outside component (no dependencies)
const smoothEase = (t: number): number => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

export default function useScrollAnimation({
  containerRef,
  movementDistance = 80,
  startOffset = 0.3
}: UseScrollAnimationProps) {
  const [transformValue, setTransformValue] = useState(0);
  const rafId = useRef<number | null>(null);

  const calculateTransform = useCallback(() => {
    if (!containerRef.current) return 0;

    const element = containerRef.current;
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    // Calculate progress based on element position
    const visibleHeight = windowHeight * 0.7; // 70% of viewport
    const progress = Math.max(0, Math.min(1, 
      (windowHeight - rect.top) / (windowHeight + rect.height)
    ));
    
    // Apply easing
    const easedProgress = smoothEase(progress);
    
    
    // Calculate transform
    return easedProgress * movementDistance;
  }, [containerRef, movementDistance]);

  useEffect(() => {
    const updateTransform = () => {
      const newTransform = calculateTransform();
      setTransformValue(prev => prev + (newTransform - prev) * 0.1); // Smooth interpolation
      rafId.current = requestAnimationFrame(updateTransform);
    };

    rafId.current = requestAnimationFrame(updateTransform);
    
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [calculateTransform]);

  return {
    transformValue,
    style: {
      transform: `translateY(${transformValue}px)`,
      transition: "transform 0.8s cubic-bezier(0.16, 0.77, 0.58, 1)"
    }
  };
}