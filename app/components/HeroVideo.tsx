// app/components/HeroVideo.tsx
"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scale, setScale] = useState({ scale: 1.2, translateY: "-2%" });
  const [isLoading, setIsLoading] = useState(true);

  // Handle responsive scaling
  useEffect(() => {
    const updateScale = () => {
      const width = window.innerWidth;
      
      // Define breakpoints and scaling
      if (width < 640) { // Mobile (iPhone, Pixel)
        setScale({ scale: 1.0, translateY: "0%" }); // Minimal zoom
      } else if (width < 768) { // Small tablets
        setScale({ scale: 1.05, translateY: "-1%" });
      } else if (width < 1024) { // Tablets
        setScale({ scale: 1.1, translateY: "-1.5%" });
      } else if (width < 1280) { // Laptops
        setScale({ scale: 1.15, translateY: "-1.8%" });
      } else { // Large screens (Desktop, TV)
        setScale({ scale: 1.25, translateY: "-2.5%" }); // Maximum zoom for cinematic feel
      }
    };

    // Initial update
    updateScale();
    
    // Update on resize
    window.addEventListener("resize", updateScale);
    
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  // Ensure video plays
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playVideo = async () => {
      try {
        video.muted = true;
        video.playsInline = true;
        await video.play();
        setIsLoading(false);
      } catch (error) {
        console.log("Video autoplay prevented:", error);
        setIsLoading(false);
        
        // Fallback: play on user interaction
        const playOnInteraction = () => {
          video.play().then(() => {
            document.removeEventListener("click", playOnInteraction);
            document.removeEventListener("touchstart", playOnInteraction);
          });
        };
        
        document.addEventListener("click", playOnInteraction);
        document.addEventListener("touchstart", playOnInteraction);
      }
    };

    playVideo();
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Loading fallback */}
      {isLoading && (
        <div className="absolute inset-0 bg-gray-900 z-10 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
        </div>
      )}

      {/* Background Video */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
          poster="/images/hero-poster.jpg"
          style={{ 
            transform: `scale(${scale.scale}) translateY(${scale.translateY})`,
            transformOrigin: 'center',
            transition: 'transform 0.3s ease-out' // Smooth scaling on resize
          }}
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
          <source src="/videos/hero.webm" type="video/webm" />
          {/* Fallback image for browsers that don't support video */}
          <img src="/images/hero-poster.jpg" alt="Sri Lanka landscape" />
          Your browser does not support the video tag.
        </video>
        
        {/* Responsive gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t 
          from-black/60 via-black/30 to-transparent 
          md:from-black/50 md:via-black/20 md:to-transparent
          lg:from-black/40 lg:via-black/15 lg:to-transparent"></div>
        
        {/* Performance overlay for mobile (reduces video brightness strain) */}
        <div className="absolute inset-0 md:hidden bg-black/10"></div>
      </div>
      
      {/* Optional: Add a subtle vignette effect for better text readability */}
      <div className="absolute inset-0 pointer-events-none 
        [box-shadow:inset_0_0_100px_20px_rgba(0,0,0,0.3)]
        md:[box-shadow:inset_0_0_150px_30px_rgba(0,0,0,0.2)]"></div>
    </section>
  );
}