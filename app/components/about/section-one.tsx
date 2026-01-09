import React from 'react'

export default function SectionOne() {
  return (
    <section className='relative var(--text-base) font-extralight bg-gradient-to-b from-amber-50 via-white to-amber-50/30 py-8 sm:py-12 md:py-16 lg:py-20'>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <div className="w-full max-w-2xl">
            <div className='text-center space-y-3 sm:space-y-4 md:space-y-6 '> {/* Reduced space-y values */}
              <h4 className='font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-900 font-extralight tracking-tight uppercase mb-4 sm:mb-6 md:mb-8 mt-20'>
                Why Palm Lotus
              </h4>
              <div className="px-2 sm:px-0 mt-15">
                <p className=" text-justify-center font-mono text-sm sm:text-base md:text-lg text-gray-800 leading-normal sm:leading-relaxed md:leading-loose"> {/* Adjusted line heights */}
                  Palm Lotus Tours is a Sri Lanka–based travel and tourism company dedicated to creating personalized travel experiences for international travelers. We welcome guests from Every Corner of the World.
                  <br />
                  We believe that every traveler is unique. That is why we personally connect with our guests to understand their interests, travel style, and expectations before designing their journey. From cultural landmarks and natural wonders to beaches, wildlife, and hidden gems, we cover the full beauty of Sri Lanka.
                  <br />
                  From airport pickup to accommodation, transport, sightseeing, and guidance, we handle every detail from A to Z. Our goal is to offer a smooth, comfortable, and authentic experience that allows our guests to enjoy Sri Lanka with peace of mind and confidence.
                  <br />
                  <span className='font-normal'>At Palm Lotus Tours, we don`t just plan trips — </span>we create meaningful journeys filled with unforgettable memories and genuine Sri Lankan hospitality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}