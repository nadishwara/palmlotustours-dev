"use client";
import { useEffect } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";

// Components
import HeroVideo from '../components/Home/HeroVideo';
import ParallaxSection from '../components/Home/ParallaxSection';
import ValuesSection from '../components/Home/ValuesSection';
import DestinationsSection from '../components/Home/DestinationsSection';
import QuoteSection from '../components/Home/QuoteSection';
import CategoriesSection from '../components/Home/CategoriesSection';
export default function HomePage() {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div>
            {/* Hero Video Section */}
            <div className='min-h-screen'>
                <section className='relative h-screen'>
                    <HeroVideo />
                </section>
            </div>

            {/* Parallax Content Section */}
            <ParallaxSection />

            {/* Values Section */}
            <ValuesSection />

            {/* Destinations Section */}
            <DestinationsSection />

            {/* Quote Section */}
            <QuoteSection />

            {/* Categories Section */}
            <CategoriesSection />
        </div>
    );
}