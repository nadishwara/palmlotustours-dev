"use client";
import Image from 'next/image';
import { travelDestinations } from '@/app/data/travelData';

export default function DestinationsSection() {
    return (
        <section className='w-full bg-gradient-to-b from-white to-violet-300 py-12 md:py-20 lg:py-24'>
            
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                {/* Grid with Hover Effects */}
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 md:gap-0'>
                    {travelDestinations.map((destination) => (
                     <DestinationCard key={destination.id} destination={destination} />
                    ))}
                </div>
                
                {/* View More Button */}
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
    );
}

function DestinationCard({ destination }: { destination: typeof travelDestinations[0] }) {
    return (
        <div 
            className="group relative overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
            data-aos="fade-up"
            data-aos-delay={destination.id * 100}
        >
            <div className="relative h-64 md:h-72 lg:h-80 overflow-hidden">
                <Image
                    src={destination.image}
                    alt={destination.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent 
                    opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                
                <div className="absolute top-4 right-4 transform transition-transform duration-300 group-hover:scale-110">
                    <span className="inline-block px-3 py-1 bg-white/95 backdrop-blur-sm text-xs font-semibold text-gray-800 rounded-full shadow-md">
                        {destination.tag}
                    </span>
                </div>
                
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
                
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                    -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-amber-500/10 
                opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl md:rounded-2xl"></div>
        </div>
    );
}