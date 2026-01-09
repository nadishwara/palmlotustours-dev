"use client";

export default function QuoteSection() {
    return (
        <section className='relative py-12 sm:py-16 md:py-20 lg:py-32 overflow-hidden'>
            {/* Fixed Background */}
            <div 
                className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: 'url(https://plus.unsplash.com/premium_photo-1667516467375-2c5c5c55f8fd?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
            </div>
            
            {/* Content */}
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
    );
}