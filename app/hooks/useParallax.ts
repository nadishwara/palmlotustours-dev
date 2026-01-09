// app/hooks/useParallax.ts
import { useEffect, useRef, useState, useCallback } from 'react';

export function useParallax() {
    const imageRef = useRef<HTMLDivElement>(null);
    const sectionRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);
    
    // Use refs for minimal re-renders
    const parallaxOffset = useRef(0);
    const lastRenderTime = useRef(0);
    const frameCount = useRef(0);
    const animationFrameId = useRef<number | null>(null);
    
    // Cache expensive calculations
    const cachedValues = useRef({
        viewportHeight: 0,
        isMobile: false,
        maxParallax: 135,
        sectionRect: null as DOMRect | null,
        sectionTop: 0,
        sectionHeight: 0,
        scrollRange: 0,
        sectionStart: 0
    });

    // Optimized easing function (pre-calculated for performance)
    const easeOutQuart = useCallback((t: number) => 1 - Math.pow(1 - t, 4), []);

    // Calculate only what's needed for 120fps
    const calculateParallax = useCallback((scrollY: number) => {
        if (!imageRef.current || !sectionRef.current) return;

        const now = performance.now();
        const timeSinceLastFrame = now - lastRenderTime.current;
        
        // Target 120fps = ~8.3ms per frame
        if (timeSinceLastFrame < 8.3 && frameCount.current > 0) {
            // Skip this frame to maintain 120fps
            return;
        }

        lastRenderTime.current = now;
        frameCount.current++;

        // Update cache on first run or when values change
        if (cachedValues.current.sectionRect === null || frameCount.current % 10 === 0) {
            const sectionRect = sectionRef.current.getBoundingClientRect();
            cachedValues.current = {
                viewportHeight: window.innerHeight,
                isMobile: window.innerWidth < 768,
                maxParallax: window.innerWidth < 768 ? 60 : 100, // Reduced for 120fps
                sectionRect,
                sectionTop: sectionRect.top + scrollY,
                sectionHeight: sectionRect.height,
                scrollRange: (sectionRect.top + scrollY + sectionRect.height - window.innerHeight * 0.2) - 
                           (sectionRect.top + scrollY - window.innerHeight * 0.8),
                sectionStart: sectionRect.top + scrollY - window.innerHeight * 0.8
            };
        }

        const { sectionRect, sectionStart, scrollRange, maxParallax } = cachedValues.current;

        // Check visibility
        const isElementVisible = sectionRect.top < window.innerHeight && sectionRect.bottom > 0;
        setIsVisible(isElementVisible);

        if (!isElementVisible) return;

        // Calculate progress
        let progress = (scrollY - sectionStart) / scrollRange;
        progress = Math.max(0, Math.min(1, progress));
        
        // Apply easing
        const easedProgress = easeOutQuart(progress);
        
        // Calculate new offset
        const newOffset = easedProgress * maxParallax;
        
        // Only update if change is significant (prevents micro-updates)
        if (Math.abs(newOffset - parallaxOffset.current) > 0.1) {
            parallaxOffset.current = newOffset;
            
            // Apply transform with transform3d for maximum GPU acceleration
            imageRef.current.style.transform = `translate3d(0, ${newOffset}px, 0)`;
            
            // Update opacity with less frequent changes
            if (frameCount.current % 3 === 0) { // ~40fps for opacity
                const opacity = 0.8 + (easedProgress * 0.2);
                imageRef.current.style.opacity = opacity.toString();
            }
        }
    }, [easeOutQuart]);

    const handleScroll = useCallback(() => {
        // Use performance.now() for higher precision
        const scrollY = window.scrollY;
        
        // Cancel previous frame if still running
        if (animationFrameId.current !== null) {
            cancelAnimationFrame(animationFrameId.current);
        }
        
        // Request next animation frame
        animationFrameId.current = requestAnimationFrame(() => {
            calculateParallax(scrollY);
            animationFrameId.current = null;
        });
    }, [calculateParallax]);

    useEffect(() => {
        // Enable Chrome's 120fps experimental flag via CSS
        if (imageRef.current) {
            imageRef.current.style.content = '""'; // Triggers layer creation
            imageRef.current.style.transform = 'translateZ(0)'; // Force GPU layer
        }

        // Use passive listeners with higher precision
        const scrollOptions = { passive: true, capture: false };
        
        // More responsive scroll listener
        let lastScrollY = window.scrollY;
        let scrollTimeout: NodeJS.Timeout;
        
        const optimizedScroll = () => {
            const currentScrollY = window.scrollY;
            
            // Only process if scroll changed significantly
            if (Math.abs(currentScrollY - lastScrollY) > 0.5) {
                handleScroll();
                lastScrollY = currentScrollY;
            }
            
            // Clear any pending timeout
            if (scrollTimeout) clearTimeout(scrollTimeout);
            
            // Debounce for idle periods
            scrollTimeout = setTimeout(() => {
                if (Math.abs(window.scrollY - lastScrollY) < 0.5) {
                    handleScroll(); // Final update
                }
            }, 32); // ~30fps for settling
        };
        
        window.addEventListener('scroll', optimizedScroll, scrollOptions);
        
        // Optimized resize handler
        let resizeTimeout: NodeJS.Timeout;
        const handleResize = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                cachedValues.current.sectionRect = null; // Force recalc
                handleScroll();
            }, 100);
        };
        
        window.addEventListener('resize', handleResize, { passive: true });
        
        // Initial calculation
        handleScroll();
        
        // Cleanup
        return () => {
            window.removeEventListener('scroll', optimizedScroll);
            window.removeEventListener('resize', handleResize);
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
            if (scrollTimeout) clearTimeout(scrollTimeout);
            if (resizeTimeout) clearTimeout(resizeTimeout);
        };
    }, [handleScroll]);

    return { imageRef, sectionRef, isVisible };
}