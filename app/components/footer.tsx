"use client";

import React from 'react'
import { Facebook, Instagram, Twitter, Youtube, Linkedin, MapPin, Phone, Mail } from 'lucide-react'

export default function footer() {

    const socialMedia = [
    { icon: Facebook, label: 'Facebook', color: 'hover:text-blue-500' },
    { icon: Instagram, label: 'Instagram', color: 'hover:text-pink-500' },
    { icon: Twitter, label: 'Twitter', color: 'hover:text-sky-400' },
    { icon: Youtube, label: 'YouTube', color: 'hover:text-red-500' },
    { icon: Linkedin, label: 'LinkedIn', color: 'hover:text-blue-600' },
  ]

  const quickLinks = ['Home', 'Why Palm Lotus', 'Destinations', 'About']
  const informationLinks = ['Terms of Service', 'Privacy Policy', 'Cookies Settings']

  return (
    <footer className='bg-gradient-to-b from-amber-200 via-amber-200 to-amber-200 text-amber-50'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16'>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12">
                 <div className="space-y-4 sm:space-y-6">
                    <div>
                    <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-wider mb-2 text-violet-950">
                        PALM LOTUS <span><br/>TOURS</span>
                    </h1>
                        <div className="h-1 w-20 bg-amber-400 mb-4"></div>
                    </div>
                    <p className='text-violet-950 text-justify font-medium font-sans'>
                        Real Sri Lankan culture and 
                        experiences, Honest guidance and
                        clear communication, Peace of mind 
                        throughout the journey, Respecting
                        nature, culture, and communities
                    </p>
                </div>
            </div>

            <div>
    <h4 className="font-medium text-lg mb-4 text-violet-800">FOLLOW US</h4>
                <div className="grid grid-cols-5 gap-2">
                {socialMedia.map((social) => (
                    <a
                        key={social.label}
                        href="#"
                        className={`group flex flex-col items-center justify-center p-2 bg-violet-800/10 hover:bg-violet-800/20 rounded transition-all duration-300 
                            ${social.color}`}
                        aria-label={social.label}
                        >
                            <social.icon className="w-4 h-4 text-violet-700 group-hover:text-violet-800 transition-colors duration-300" />
                            <span className="text-xs text-violet-700 group-hover:text-violet-800 mt-1 font-medium">
                                {social.label}
                            </span>
                    </a>
                ))}
                </div>
            </div>
        </div>
    </footer>
  )
}
