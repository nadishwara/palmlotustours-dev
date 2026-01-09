"use client";

import Image from 'next/image';
import { useParallax } from '@/app/hooks/useParallax';
import { useRouter } from 'next/navigation';

export default function ParallaxSection() {
    const { imageRef, sectionRef, isVisible } = useParallax();

    return (
        <section ref={sectionRef} className='relative z-10 w-full bg-gradient-to-b from-amber-200 to-amber-200'>
            <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 lg:py-20'>
                <div className='relative flex flex-col lg:flex-row items-start gap-6 sm:gap-8 lg:gap-12 xl:gap-16'>
                    
                    {/* Image Section */}
                    <div className="w-full lg:w-2/5 order-1">
                        <ParallaxImage imageRef={imageRef} isVisible={isVisible} />
                    </div>

                    {/* Text Section */}
                    <div className='w-full lg:w-3/5 order-2 flex flex-col justify-center'>
                        <TextContent />
                    </div>
                </div>
            </div>
        </section>
    );
}

// FIXED: Accept RefObject<HTMLDivElement | null>
function ParallaxImage({ 
    imageRef, 
    isVisible 
}: { 
    imageRef: React.RefObject<HTMLDivElement | null>;
    isVisible: boolean;
}) {
    return (
        <div
            className={`relative w-full h-[300px] sm:h-[350px] md:h-[400px] lg:h-[500px] xl:h-[600px] ${
                isVisible ? 'opacity-100' : 'opacity-50'
            }`}
        >
            {/* Parallax Container */}
            <div 
                ref={imageRef}
                className={`group relative w-full h-full overflow-hidden shadow-2xl ${
                    isVisible ? 'opacity-100' : 'opacity-70'
                }`}
            >
                {/* Image Wrapper */}
                <div className="absolute inset-0">
                    <Image
                        src="https://images.unsplash.com/photo-1519566335946-e6f65f0f4fdf?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt="Sri Lankan elephant"
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 40vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        priority
                    />
                </div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent 
                    opacity-70 group-hover:opacity-90 transition-opacity duration-500"></div>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent 
                    -translate-x-full group-hover:translate-x-full transition-transform duration-1000 hidden md:block"></div>
            </div>
        </div>
    );
}

function TextContent() {
    return (
        <div className='text-center lg:text-left space-y-4 sm:space-y-6 md:space-y-8'>
            {/* Header Section */}
            <div>
                <h4 className='text-gray-500 text-xs sm:text-sm font-medium tracking-wider uppercase mb-2 font-sans'>
                    Discover Sri Lanka With
                </h4>
                <h1 className='font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-900 font-normal tracking-tight uppercase'>
                    <span className='text-violet-800 block lg:inline'>
                        Palm Lotus 
                        <span className='text-violet-600'> Tours</span>
                    </span>
                </h1>
            </div>

            {/* Vision Section */}
            <div> 
                <h2 className="text-gray-800 text-base sm:text-lg md:text-xl font-medium mb-2 sm:mb-3 uppercase">
                    Our Vision
                </h2>
            
                <div className='text-gray-600 space-y-2 sm:space-y-3 md:space-y-4'>
                    <p className='text-sm sm:text-base md:text-lg text-justify leading-relaxed sm:leading-relaxed font-sans'>
                        To become a trusted gateway to Sri Lanka, creating meaningful,
                        personalized travel experiences that connect the world to the island`s 
                        beauty, culture, and warmth.
                    </p>
                </div>
            </div>

            {/* Mission Section */}
            <div className='space-y-4 sm:space-y-6'>
                <h3 className='text-gray-800 text-base sm:text-lg md:text-xl font-medium mb-2 sm:mb-3 uppercase'>
                    Our Mission
                </h3>
                <p className='text-gray-600 text-sm sm:text-base md:text-lg text-justify leading-relaxed sm:leading-relaxed font-light font-sans'>
                    At Palm Lotus Tours, our mission is to deliver end-to-end, personalized travel experiences across Sri Lanka. 
                    From the moment our guests reach us until their departure, we carefully understand their preferences,
                    interests, and travel style to design tailor-made journeys that offer comfort, safety, cultural authenticity, 
                    and unforgettable memories.
                </p>
            </div>

            {/* CTA Button */}
            <div className="pt-4 sm:pt-6">
                <CTAButton />
            </div>
        </div>
    );
}

function CTAButton() {
    const router = useRouter();

    const handleClick = () => {
        router.push('/about'); 
    }
    return (
        <button 
            onClick={handleClick}
                className="w-full sm:w-auto flex items-center justify-center sm:justify-start gap-3 sm:gap-4 group px-4 py-3 sm:px-0 sm:py-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-violet-800 flex items-center justify-center transition-all group-hover:bg-violet-600 group-hover:scale-105">
                <svg 
                    className="w-4 h-4 sm:w-5 sm:h-5 text-violet-800 group-hover:text-white transition-colors" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                >
                    <path 
                    
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M17 8l4 4m0 0l-4 4m4-4H3" 
                    />
                </svg>
            </div>
            
            <span className="text-gray-900 font-semibold text-base sm:text-lg tracking-wider uppercase whitespace-nowrap">
                explore more about us...
            </span>
        </button>
    );
}   