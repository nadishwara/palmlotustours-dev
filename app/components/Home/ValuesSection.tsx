"use client";
import { values } from '@/app/data/valuesData';

export default function ValuesSection() {
    return (
        <section className='w-full bg-gradient-to-b from-white to-violet-300 py-12 md:py-20 lg:py-24'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='text-center mb-12 md:mb-16'>
                    <h4 className='text-violet-700 text-sm md:text-base font-semibold tracking-widest uppercase mb-3'>
                        OUR VALUES
                    </h4>
                    <h2 className='font-serif text-3xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-900 mb-4'>
                        Personalized Service – Every traveler is unique
                    </h2>
                    <div className="max-w-5xl mx-auto">
                        {/* <h3 className="text-center text-gray-800 text-2xl font-light mb-10 tracking-tight">
                            Why Choose <span className="text-violet-700 font-semibold">Palm Lotus Tours</span>
                        </h3> */}
                        
                        <div className="grid sm:grid-cols-1 md:grid-cols-2 ">
                            {values.map((value, index) => (
                                <ValueCard key={index} value={value} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function ValueCard({ value }: { value: typeof values[0] }) {
  return (
    <div className="relative group transition-all duration-300 lg:p-4 md:p-2 sm:p-6">
      
      {/* Background hover circle */}
      <div
        className={`absolute -right-4 -top-4 w-20 h-20 bg-${value.color}-100  
        opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
      />

      {/* Content wrapper */}
      <div className="flex flex-col sm:flex-row sm:items-start gap-2">

        {/* Icon */}
        <div className="relative w-12 h-12 flex-shrink-0">
        </div>

        {/* Text */}
        <div className="text-left">
          <h4 className="text-gray-900 font-semibold text-lg mb-2 transition-colors">
            {value.title}
          </h4>

          <p className="text-gray-600 text-sm leading-relaxed">
            {value.description}
          </p>
        </div>

      </div>
    </div>
  );
}
