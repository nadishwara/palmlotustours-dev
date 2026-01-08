"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MegaMenu from "./MegaMenu"; // Import the MegaMenu
import { Menu } from "lucide-react";

export default function NavigationBar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Define menu items
  const menuItems = [
    { name: "HOME", href: "/" },
    { name: "WHY PALM LOTUS", href: "/why-Palm Lotus" },
    { name: "DESTINATION SRI LANKA", href: "/destination-sri-lanka", hasPlus: true },
    { name: "GET INSPIRED", href: "/get-inspired" },
  ];

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial position
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <header 
      className={`
        fixed top-0 left-0 w-full z-50 
        transition-all duration-500 ease-in-out
        ${isScrolled 
          ? "bg-[#3B0F64] shadow-xl" 
          : "bg-transparent backdrop-blur-none"
        }
      `}
    >
      {!isScrolled && (
        <div className="absolute inset-0 bg-black/10 backdrop-blur-sm" />
      )}
      
      <div className="relative flex items-center justify-between px-8 md:px-12 lg:px-16 py-4 text-white">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-12 h-9 md:w-16 md:h-12">
            <Image
              src="/Palm-Lotus-Logo-Square-.webp"
              alt="Palm Lotus Tours Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-12">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              name={item.name}
              href={item.href}
              hasPlus={item.hasPlus}
              isActive={pathname === item.href}
            />
          ))}
          
          {/* CTA Button */}
          <Link
            href="/contact"
            className={`
              ml-4 border-2 border-white px-6 py-2.5 
              text-sm font-medium tracking-wide rounded-sm
              flex items-center gap-2 transition-all duration-300
              hover:scale-105 active:scale-95
              ${isScrolled 
                ? "hover:bg-white hover:text-[#3B0F64]" 
                : "hover:bg-white hover:text-black"
              }
            `}
          >
            LET`S TALK TRAVEL
            <span className="text-lg font-bold">→</span>
          </Link>
        </nav>

        {/* Mobile Menu Button (optional) */}
        <button
          className="lg:hidden p-2 text-white z-50" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        
        {/* You'll need to add your MobileMenu component here if you want mobile functionality */}
      </div>
    </header>
  );
}

// Separate component for cleaner code
function NavLink({ name, href, hasPlus, isActive }: {
  name: string;
  href: string;
  hasPlus?: boolean;
  isActive: boolean;
}) {

  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => hasPlus && setOpen(true)}
      onMouseLeave={() => hasPlus && setOpen(false)}
    >
      <Link href={href} className="relative py-2 group">
        <span
          className={`
            font-medium tracking-wide transition-all duration-300
            ${isActive ? "opacity-100" : "opacity-90"}
            group-hover:opacity-100
          `}
        >
          {name}
          {hasPlus && <span className="ml-1">+</span>}
        </span>

        <span
          className={`
            absolute bottom-0 left-0 h-0.5 bg-white 
            transition-all duration-300
            ${isActive ? "w-full" : "w-0 group-hover:w-full"}
          `}
        />
      </Link>

      {/* Show mega menu only for items with + */}
      {open && hasPlus && (
        <div className="absolute left-1/2 transform -translate-x-1/2 top-full pt-2">
          <MegaMenu />
        </div>
      )}
    </div>
  );
}