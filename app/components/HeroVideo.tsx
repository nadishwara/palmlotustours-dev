// app/components/HeroVideo.tsx
"use client";

import { useEffect, useRef } from "react";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Ensure video plays on mobile
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(e => {
        console.log("Autoplay prevented:", e);
      });
    }
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="/images/hero-poster.jpg"
          // Mobile: scale less, Desktop: scale more
          style={{ 
            transform: `scale(${window.innerWidth < 768 ? '1.1' : '1.2'}) translateY(${window.innerWidth < 768 ? '-1%' : '-2%'})`,
            transformOrigin: 'center'
          }}
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Dark overlay - adjust opacity for mobile vs desktop */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent md:bg-black/30"></div>
      </div>
    </section>
  );
}