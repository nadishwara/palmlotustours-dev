// app/components/MegaMenu.tsx - FIXED VERSION
"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

// Remove useState and hover logic - NavigationBar will control this
export default function MegaMenu() {
  // Move all the data outside the component to avoid re-renders
  const specialOffers = [
    { name: "Things To Do", href: "/things-to-do" },
    { name: "Explore Tours", href: "/tours" },
    { name: "Blogs", href: "/blogs" },
    { name: "About", href: "/about" },
  ];
  

  const categories = [
    {
      title: "Beaches",
      items: [
        { name: "Bentota", href: "/destinations/bentota" },
        { name: "Negombo", href: "/destinations/negombo" },
        { name: "Hikkaduwa", href: "/destinations/hikkaduwa" },
        { name: "See More →", href: "/destinations/beaches" },
      ]
    },
    {
      title: "Cities",
      items: [
        { name: "Colombo", href: "/destinations/colombo" },
        { name: "Galle", href: "/destinations/galle" },
        { name: "Kandy", href: "/destinations/kandy" },
        { name: "Dambulla", href: "/destinations/dambulla" },
        { name: "Nuwara Eliya", href: "/destinations/nuwara-eliya" },
        { name: "See More →", href: "/destinations/cities" },
      ]
    },
    {
      title: "Wild Life",
      items: [
        { name: "Wilpattu National Park", href: "/destinations/wilpattu" },
        { name: "Minneriya National Park", href: "/destinations/minneriya" },
        { name: "Udawalawe National Park", href: "/destinations/udawalawe" },
        { name: "Yala National Park", href: "/destinations/yala" },
        { name: "See More →", href: "/destinations/wildlife" },
      ]
    }
  ];

  return (
    // REMOVE the relative div with hover handlers - Just return the dropdown content
    <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-[800px] text-black bg-amber-100 rounded-lg shadow-lg border border-gray-200 z-50">
      <div className="p-6">
        {/* HEADER */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Destinations</h1>
          
          {/* Special Offers */}
          <div className="flex items-center gap-6 text-gray-700">
            <span className="font-semibold">Special Offers</span>
            <div className="flex items-center gap-4">
              {specialOffers.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm hover:text-[#3B0F64] transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          
          {/* Divider */}
          <div className="border-t border-gray-900 my-4" />
        </div>

        {/* CATEGORIES GRID */}
        <div className="grid grid-cols-3 gap-8">
          {categories.map((category) => (
            <div key={category.title}>
              <h3 className="font-semibold text-gray-800 mb-3">{category.title}</h3>
              <ul className="space-y-2">
                {category.items.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`text-gray-600 hover:text-[#3B0F64] transition-colors ${
                        item.name.includes("See More")
                          ? "text-sm font-medium text-[#3B0F64] hover:text-purple-800"
                          : "text-sm"
                      }`}
                    >
                      {item.name.includes("See More") ? (
                        <span className="flex items-center gap-1">
                          {item.name}
                          <ChevronRight className="w-3 h-3" />
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                          {item.name}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* FOOTER */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Discover the best of Sri Lanka with Palm Lotus Tours
            </div>
            <Link
              href="/destination-sri-lanka"
              className="px-4 py-2 bg-[#3B0F64] hover:bg-purple-700 text-white text-sm font-medium rounded transition-colors"
            >
              View All Destinations
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}