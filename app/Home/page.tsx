"use client";
import React, { useEffect, useRef, useState } from 'react';
import HeroVideo from '../components/HeroVideo';
import Image from 'next/image';
import AOS from "aos";
import "aos/dist/aos.css";

export default function HomePage() {
    const [offset, setOffset] = useState(0);
const imageRef = useRef<HTMLDivElement>(null);

useEffect(() => {
    AOS.init({
        duration: 1000,
        once: true,
    });
    
    const handleScroll = () => {
        if (imageRef.current) {
            const imageBottom = imageRef.current.getBoundingClientRect().bottom;
            const stopPoint = window.innerHeight * 0.8; // Stop when 80% down viewport
            
            if (imageBottom > stopPoint) {
                setOffset(window.scrollY * 0.3);
            }
        }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
}, []);

    return (
        <div>
            <section>
                <HeroVideo />
            </section>

            {/* Hero Section */}
            <section className='relative z-10 max-w-6xl mx-auto py-16 md:py-24'>
                <div className='flex flex-col justify-center items-end text-right mb-1'>
                <h4 className='text-black text-sm md:text-base font-semibold tracking-widest leading-8 mb-4'>
                    Travel Beyond the Ordinary
                </h4>
                <h1 className='font-serif text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight text-gray-900 mb-8'>
                    Discover <span className='text-violet-900'>
                        <br /> Sri Lanka With<br /> 
                    </span> <span className="text-violet-500"> Palm Lotus Tours</span>
                </h1>
                <div className='text-gray-600 space-y-4'>
                    <p className='text-base md:text-lg leading-relaxed'>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit.<br /> Ipsum maiores explicabo, 
                        deleniti quos nulla<br /> dolores ut labore autem praesentium <br />tenetur ullam totam magni maxime ipsa laudantium, <br />enim omnis aperiam rerum.
                    </p>
                </div>
            </div>

                <div ref={imageRef} className='relative w-80 max-w-4xl mx-auto -mt-2 md:-mt-90 md:mr-180'>
                    <Image
                        src='https://images.unsplash.com/photo-1571406761758-9a3eed5338ef?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                        alt='elephant'
                        width={200}
                        height={200}
                        className='w-full h-auto'
                        style={{
                            transform: `translateY(${offset}px)`,
                            transition: "transform 0.1s linear",
                        }}
                    /> 
                </div>

                
            </section>

            {/* Fishing Scene Section */}
            <section className='relative bg-black py-16 md:py-24'>
                

                {/* Quote Section */}
                <div className='max-w-7xl mx-auto px-4 mt-24'>
                    <div className='text-center space-y-4'>
                        <p className='text-cyan-400 text-xs md:text-sm tracking-widest uppercase'>
                            Why Travel With Us
                        </p>
                        <h2 className='font-serif text-3xl md:text-4xl lg:text-5xl text-white leading-tight max-w-4xl mx-auto'>
                            "To become conscious and aware, we must become
                        </h2>
                    </div>
                </div>
            </section>
        </div>
    );
}