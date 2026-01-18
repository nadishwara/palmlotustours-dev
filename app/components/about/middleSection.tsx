"use client";

import Image from "next/image";
import { useRef } from "react";
import useScrollAnimation from "@/app/hooks/useScrollAnimation";

interface ImageSectionProps {
  imageSrc: string;
  title: string;
  description: string;
  reverse?: boolean;
  bgColor?: string;
  textColor?: {
    title: string;
    body: string;
  };
  movementDistance?: number; // Add custom movement per section
}

function ImageSection({ 
  imageSrc, 
  title, 
  description, 
  reverse = false,
  bgColor = "bg-neutral-900",
  textColor = {
    title: "text-gray-100",
    body: "text-gray-400"
  },
  movementDistance = 80 // Default movement
}: ImageSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Use the updated hook - SIMPLER parameters
  const { style } = useScrollAnimation({
    containerRef,
    movementDistance, // Pixels to move
    startOffset: 0.25, // Start when 25% visible
    smoothness: 2
  });

  return (
    <section className={`relative py-8 md:py-20 lg:py-32 ${bgColor}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-start lg:items-center gap-8 lg:gap-12`}>
          
          {/* Image Container with GPU optimizations */}
          <div 
            ref={containerRef}
            className="relative w-full lg:w-1/2 max-w-[90vw] sm:max-w-[500px] h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-lg"
          >
            {/* The moving image wrapper */}
            <div 
              className="absolute inset-0 will-change-transform"
              style={style}
            >
              <Image
                src={imageSrc}
                alt={title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 90vw, (max-width: 768px) 80vw, 500px"
                priority={true}
              />
            </div>
            
            {/* Optional subtle overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
          </div>

          {/* Text Content */}
          <div className="relative z-10 lg:w-1/2 p-4 sm:p-6">
            <h1 className={`font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extralight tracking-tight uppercase mb-4 sm:mb-6 md:mb-8 ${textColor.title}`}>
              {title}
            </h1>
            <p className={`text-justify font-mono text-sm sm:text-base md:text-lg leading-normal sm:leading-relaxed md:leading-loose ${textColor.body}`}>
              {description}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default function MiddleSection() {
  return (
    <div className="relative min-h-screen">
      {/* Add global smooth scroll CSS */}
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
      `}</style>
      
      <ImageSection
        imageSrc="/about/image3.png"
        title="Our Mission"
        description="At Palm Lotus Tours, our mission is to deliver end-to-end, personalized travel experiences across Sri Lanka. From the moment our guests reach us until their departure, we carefully understand their preferences, interests, and travel style to design tailor-made journeys that offer comfort, safety, cultural authenticity, and unforgettable memories."
        reverse={false}
        bgColor="bg-neutral-900"
        movementDistance={60} // Slight movement
        textColor={{
          title: "text-gray-100",
          body: "text-gray-400"
        }}
      />
      
      <ImageSection
        imageSrc="/about/image1.png"
        title="Our Journey"
        description="Discover authentic Sri Lankan experiences through carefully curated journeys. From ancient cultural sites to breathtaking natural wonders, we connect you with the heart and soul of this beautiful island. Experience luxury travel that respects local communities and preserves natural beauty."
        reverse={true}
        bgColor="bg-neutral-50"
        movementDistance={100} // More movement for contrast
        textColor={{
          title: "text-neutral-900",
          body: "text-neutral-600"
        }}
      />
    </div>
  );
}