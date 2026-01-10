"use client";

import { useEffect } from "react";

export default function PerformanceOptimizer() {
  useEffect(() => {
    // Disable smooth scroll during fast scrolling for better performance
    let scrollTimeout: NodeJS.Timeout;
    
    const handleScroll = () => {
      document.documentElement.style.scrollBehavior = 'auto';
      
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        document.documentElement.style.scrollBehavior = 'smooth';
      }, 100);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return null; // This component doesn't render anything
}