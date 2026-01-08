"use client";
import React, { useEffect, useRef, useState } from 'react';
import HeroVideo from '../components/HeroVideo';
import Image from 'next/image';
import AOS from "aos";
import "aos/dist/aos.css";
import { Bird, Building2, Palmtree } from 'lucide-react';

export default function HomePage() {
    const imageRef = useRef<HTMLDivElement>(null);
    const sectionRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [heroOffset, setHeroOffset] = useState(0);

    // Travel destinations data with hover descriptions
    const travelDestinations = [
        {
            id: 1,
            title: "Sigiriya Rock Fortress",
            description: "Ancient rock fortress and palace ruins with stunning views",
            image: "https://images.unsplash.com/photo-1590647691781-fc0403d8d963?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            tag: "Historical",
            duration: "Full Day Tour"
        },
        {
            id: 2,
            title: "Galle Fort",
            description: "UNESCO World Heritage colonial fort by the sea",
            image: "https://images.unsplash.com/photo-1704797390325-b057758d8c3d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            tag: "Cultural",
            duration: "Half Day"
        },
        {
            id: 3,
            title: "Ella",
            description: "Mountain town with stunning views and hiking trails",
            image: "https://images.unsplash.com/photo-1643793374183-5edb5e749aa1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            tag: "Nature",
            duration: "2-3 Days"
        },
        {
            id: 4,
            title: "Yala National Park",
            description: "Wildlife safari and leopard spotting adventure",
            image: "https://images.unsplash.com/photo-1621847473222-d85c022cbf07?q=80&w=1325&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            tag: "Wildlife",
            duration: "Full Day"
        },
        {
            id: 5,
            title: "Kandy",
            description: "Sacred city with Temple of the Tooth relic",
            image: "https://images.unsplash.com/photo-1642095012245-bda8033e8ee3?q=80&w=1026&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            tag: "Spiritual",
            duration: "Full Day"
        },
        {
            id: 6,
            title: "Mirissa",
            description: "Beach paradise and whale watching tours",
            image: "https://images.unsplash.com/photo-1519566335946-e6f65f0f4fdf?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            tag: "Beach",
            duration: "Half Day"
        }
    ];

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });

        const handleHeroParallax = () => {
            setHeroOffset(window.scrollY * 0.5);
        };

        const handleContentParallax = () => {
            if (!imageRef.current || !sectionRef.current) return;
            
            const scrolled = window.scrollY;
            const sectionRect = sectionRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            const sectionTop = sectionRect.top + scrolled;
            
            if (sectionRect.top < viewportHeight && sectionRect.bottom > 0) {
                setIsVisible(true);
                
                const isMobile = window.innerWidth < 768;
                const parallaxSpeed = isMobile ? 0.15 : 0.3;
                
                const sectionProgress = Math.max(0, Math.min(1,
                    (scrolled - sectionTop + viewportHeight) / (sectionRect.height + viewportHeight)
                ));
                
                const parallaxOffset = sectionProgress * (isMobile ? 50 : 200); 
                
                imageRef.current.style.transform = `translateY(${parallaxOffset}px)`;
                imageRef.current.style.transition = 'transform 0.1s ease-out';
                
            } else {
                setIsVisible(false);
                if (imageRef.current) {
                    imageRef.current.style.transform = "translateY(0px)";
                }
            }
        };

        const handleScroll = () => {
            handleHeroParallax();
            handleContentParallax();
        };

        window.addEventListener("scroll", handleScroll);
        window.addEventListener("resize", handleScroll);
        handleScroll();
        
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);
    
    return (
        <div>
            {/* Hero Video Section */}
            <div className='min-h-screen'>
                <section className='relative h-screen'>
                    <HeroVideo />
                </section>
            </div>

            {/* Content Section with Parallax Image */}
            <section ref={sectionRef} className='relative z-10 w-full bg-gradient-to-b from-amber-200 to-amber-200'>
                <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24'>
                    <div className='relative flex flex-col lg:flex-row items-start gap-8 lg:gap-12 xl:gap-16'>
                        
                        {/* Main Parallax Image with Hover Effect */}
                        <div className="w-full lg:w-2/5 order-1 lg:order-1">
                            <div 
                                ref={imageRef}
                                className={`group relative w-full h-[300px] sm:h-[350px] md:h-[400px] lg:h-[500px] xl:h-[600px] overflow-hidden  shadow-lg lg:shadow-2xl transition-all duration-500 ${
                                    isVisible ? 'opacity-100' : 'opacity-70'
                                }`}
                            >
                                {/* Hover Zoom Effect */}
                                <div className="relative w-full h-full overflow-hidden">
                                    <Image
                                        src="https://images.unsplash.com/photo-1571406761758-9a3eed5338ef?q=80&w=687&auto=format&fit=crop"
                                        alt="Sri Lankan elephant"
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 40vw, 33vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        priority
                                    />
                                </div>
                                
                                {/* Gradient Overlay with Hover Effect */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent 
                                    opacity-70 group-hover:opacity-90 transition-opacity duration-500"></div>
                                
                                {/* Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white transform transition-transform duration-500 group-hover:translate-y-0 translate-y-2">
                                    <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm text-xs sm:text-sm font-semibold text-gray-800 rounded-full mb-2 group-hover:bg-white transition-colors duration-300">
                                        Wildlife Experience
                                    </span>
                                    <h3 className="text-xl sm:text-2xl font-bold mb-1 group-hover:text-amber-100 transition-colors duration-300">
                                        Sacred Heritage
                                    </h3>
                                    <p className="text-white/80 text-sm sm:text-base opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                        Witness majestic elephants in their natural habitat
                                    </p>
                                </div>
                                
                                {/* Hover Shine Effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent 
                                    -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                            </div>
                        </div>

                        {/* Text Section */}
                        <div className='w-full lg:w-3/5 order-2 lg:order-2 flex flex-col justify-center'>
                            <div className='text-center lg:text-left space-y-6 md:space-y-8'>
                                <div>
                                    <h4 className='text-gray-400 text-xs font-medium tracking-widest uppercase mb-2 font-sans'>
                                        Discover  Sri Lanka With
                                    </h4>
                                    <h1 className='font-serif text-3xl sm:text-4xl md:text-5xl text-gray-900 font-normal tracking-tight uppercase'>
                                        <span className='text-violet-800 block lg:inline'>
                                            Palm Lotus 
                                            <span className='text-violet-600'>Tours</span>
                                        </span>
                                    </h1>
                                </div>

                                <div> 
                                    <h2 className="text-gray-800 text-lg font-medium mb-3 uppercase"
                                    >
                                        Our Vision
                                    </h2>
                                
                                    <div className='text-gray-600 space-y-3 sm:space-y-4'>
                                        <p className='text-sm sm:text-base md:text-lg text-justify leading-relaxed font-sans'>
                                            “To become a trusted gateway to Sri Lanka, creating meaningful,
                                            personalized travel experiences that connect the world to the island’s 
                                            beauty, culture, and warmth.”
                                        </p>
                                    </div>
                                </div>

                                {/* additionel info */}
                                <div className='hidden lg:block space-y-6'>
                                    <div>    
                                        <h3 className='text-gray-800 text-lg font-medium mb-3 uppercase'>Our Mission</h3>
                                        <p className='text-gray-600 text-sm md:text-lg text-justify leading-relaxed font-light font-sans'>
                                            “At Palm Lotus Tours, our mission is to deliver end-to-end, personalized travel experiences across Sri Lanka. 
                                            From the moment our guests reach us until their departure, we carefully understand their preferences,
                                            interests, and travel style to design tailor-made journeys that offer comfort, safety, cultural authenticity, 
                                            and unforgettable memories.”
                                        </p>
                                    </div>
                                </div>

                                <button className="flex items-center gap-4 group">
                                
                                {/* Circle with arrow */}
                                <div className="w-14 h-14 rounded-full border-2 border-violet-800 flex items-center justify-center transition-all group-hover:bg-violet-600 group-hover:scale-105">
                                    <svg 
                                    className="w-5 h-5 text-violet-800 group-hover:text-white transition-colors" 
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
                                
                                {/* Text */}
                                <span className="text-gray-900 font-semibold text-lg tracking-widerb uppercase">
                                    explore more about us...
                                </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Destination Gallery with Hover Effects */}
            <section className='w-full bg-gradient-to-b from-white to-violet-300 py-12 md:py-20 lg:py-24'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='text-center mb-12 md:mb-16'>
                        <h4 className='text-violet-700 text-sm md:text-base font-semibold tracking-widest uppercase mb-3'>
                            OUR VALUES
                        </h4>
                        <h2 className='font-serif text-3xl  sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-900 mb-4'>
                            Personalized Service – Every traveler is unique
                        </h2>
                        <div className="max-w-5xl mx-auto">
                            <h3 className="text-center text-gray-800 text-2xl font-light mb-10 tracking-tight">
                                Why Choose <span className="text-violet-700 font-semibold">Palm Lotus Tours</span>
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {[
                                    {
                                        title: "Authenticity",
                                        description: "Real Sri Lankan culture and experiences",
                                        color: "violet",
                                        icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                    },
                                    {
                                        title: "Trust & Transparency",
                                        description: "Honest guidance and clear communication",
                                        color: "blue",
                                        icon: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    },
                                    {
                                        title: "Comfort & Safety",
                                        description: "Peace of mind throughout the journey",
                                        color: "emerald",
                                        icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                    },
                                    {
                                        title: "Sustainable Tourism",
                                        description: "Respecting nature, culture, and communities",
                                        color: "amber",
                                        icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                    }
                                ].map((value, index) => (
                                    <div 
                                        key={index} 
                                        className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-violet-200 hover:shadow-lg transition-all duration-300"
                                    >
                                        <div className={`w-12 h-12 bg-${value.color}-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-${value.color}-200 transition-colors`}>
                                            <svg className={`w-6 h-6 text-${value.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={value.icon} />
                                            </svg>
                                        </div>
                                        <h4 className={`text-${value.color}-700 font-semibold text-lg mb-2`}>
                                            {value.title}
                                        </h4>
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {value.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Grid with Hover Effects */}
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
                        {travelDestinations.map((destination) => (
                            <div 
                                key={destination.id} 
                                className="group relative overflow-hidden rounded-xl md:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
                                data-aos="fade-up"
                                data-aos-delay={destination.id * 100}
                            >
                                {/* Image Container with Hover Effects */}
                                <div className="relative h-64 md:h-72 lg:h-80 overflow-hidden">
                                    {/* Image with Zoom Effect */}
                                    <Image
                                        src={destination.image}
                                        alt={destination.title}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    
                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent 
                                        opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                                    
                                    {/* Tag Badge */}
                                    <div className="absolute top-4 right-4 transform transition-transform duration-300 group-hover:scale-110">
                                        <span className="inline-block px-3 py-1 bg-white/95 backdrop-blur-sm text-xs font-semibold text-gray-800 rounded-full shadow-md">
                                            {destination.tag}
                                        </span>
                                    </div>
                                    
                                    {/* Content - Slides Up on Hover */}
                                    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white transform transition-all duration-500 
                                        translate-y-2 group-hover:translate-y-0">
                                        <h3 className="text-xl md:text-2xl font-bold mb-1 group-hover:text-amber-100 transition-colors duration-300">
                                            {destination.title}
                                        </h3>
                                        <p className="text-white/90 text-sm md:text-base mb-2 opacity-90 group-hover:opacity-100">
                                            {destination.description}
                                        </p>
                                        <div className="flex items-center justify-between mt-3">
                                            <span className="text-amber-200 text-xs md:text-sm font-medium bg-black/30 px-2 py-1 rounded">
                                                {destination.duration}
                                            </span>
                                            <span className="inline-flex items-center text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                                Explore 
                                                <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-300" 
                                                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                                </svg>
                                            </span>
                                        </div>
                                    </div>
                                    
                                    {/* Shine Effect on Hover */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                                        -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                                </div>
                                
                                {/* Hover Background Glow */}
                                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-amber-500/10 
                                    opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl md:rounded-2xl"></div>
                            </div>
                        ))}
                    </div>
                    
                    {/* View More Button with Hover Effect */}
                    <div className="text-center mt-12 md:mt-16">
                        <button className="group relative px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-purple-900 to-violet-600 
                            hover:from-purple-700 hover:to-violet-500 text-white font-semibold text-base md:text-lg rounded-full 
                            transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl overflow-hidden">
                            <span className="relative z-10">View All Destinations</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-transparent 
                                -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                        </button>
                    </div>
                </div>
            </section>

            {/* Quote Section */}
            <section className='relative  py-12 sm:py-16 md:py-20 lg:py-32 overflow-hidden'>
                    <div className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
                        style={{
                            // Background image URL
                            backgroundImage: 'url(https://plus.unsplash.com/premium_photo-1667516467375-2c5c5c55f8fd?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
                            // 40% opacity so text is readable
                            // opacity: '0.4'
                        }}>
                        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60">
                        </div>
                    </div>
                    <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                        <div className='text-center space-y-3 sm:space-y-4 md:space-y-6'>
                            <p className='text-violet-300 text-xs sm:text-sm md:text-base tracking-widest uppercase font-medium'>
                                Why Travel With Us
                            </p>

                            <h2 className='font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white leading-tight max-w-4xl mx-auto px-2 sm:px-4'>
                                To become conscious and aware, we must become authentic
                            </h2>

                            <div className='max-w-2xl mx-auto mt-6'>
                            <p className='text-white/80 text-lg italic'>
                                Experience Sri Lanka not as a tourist, but as a traveler discovering the soul of an ancient civilization.
                            </p>
                        </div>
                        </div>
                    </div>
            </section>
            
            <section className='relative bg-gradient-to-b from-violet-300 to-gray-100  py-12 sm:py-16 md:py-20 lg:py-32 overflow-hidden'>
                        <div className="max-w-6xl mx-auto px-4">

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex items-center">

                               {/* CARD */}
                                <div className="text-center p-6 rounded-xl hover:bg-white transition-all duration-300 group shadow-lg">
        
                                {/* ICON WITH FLOATING ANIMATION */}
                                    <div className="inline-flex items-center mb-6 ">
                                        <img src="/icons/building.png" alt="Cities" className="w-18 h-18 object-contain" />
                                    </div>

                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                        Cities
                                    </h3>

                                    <p className="text-gray-600 mb-6 leading-relaxed">
                                        Explore vibrant cities where history, culture and modern life blend – from bustling Colombo to timeless Kandy and Galle.
                                    </p>

                                    <a href="#" className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700">
                                        More Information →
                                    </a>
                                </div>


                                 {/* CARD */}
                                <div className="text-center p-6 rounded-xl hover:bg-white transition-all duration-300 group shadow-lg">

                                    <div className="inline-flex items-center mb-4">
                                        <img src="/icons/beach-chair.png" alt="Cities" className="w-18 h-18 object-contain" />
                                    </div>

                                    <h3 className="text-2xl font-bold mb-4">Beaches</h3>
                                    <p className="text-gray-600 mb-6">
                                        Relax on golden beaches with turquoise waters. Perfect for surfing, snorkeling and whale watching.
                                    </p>
                                    <a className="inline-flex items-center text-amber-600 font-medium hover:text-amber-700">
                                        More Information →
                                    </a>
                                </div>

                                {/* CARD */}
                                <div className="text-center  p-6 rounded-xl hover:bg-white transition-all duration-300 group">
                                     <div className="inline-flex items-center mb-4">
                                        <img src="/icons/wild-animals.png" alt="Cities" className="w-18 h-18 object-contain" />
                                    </div>


                                    <h3 className="text-2xl font-bold mb-4">Wild Life</h3>
                                    <p className="text-gray-600 mb-6">
                                        Encounter incredible wildlife from leopards and elephants to exotic birds across Sri Lanka.
                                    </p>
                                    <a className="text-emerald-600 font-medium hover:text-emerald-700">
                                        More Information →
                                    </a>
                                </div>

                        </div>
                    </div>
            </section>
        </div>
    );
}