"use client";

import React, { useEffect, useState, useRef } from "react";

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const rafId = useRef<number | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      lastScrollY.current = window.scrollY;
      
      if (rafId.current === null) {
        rafId.current = requestAnimationFrame(() => {
          setScrollY(lastScrollY.current);
          rafId.current = null;
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  return (
    <section className="relative bg-amber-100">
      <div 
        className="absolute w-full h-[750px] top-0 left-0 bg-[url('https://images.unsplash.com/photo-1519566335946-e6f65f0f4fdf?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center will-change-transform"
        style={{
          transform: `translateY(${scrollY * 0.3}px)`,
          backgroundPositionY: `${-scrollY * 0.2}px`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-transparent"></div>
      </div>
      
      <div className="pt-[650px]">
        
      </div>
    </section>
  );
}