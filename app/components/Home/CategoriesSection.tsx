"use client";
import { categories } from '@/app/data/categoriesData';
import Image from 'next/image';

export default function CategoriesSection() {
    return (
        <section className='relative bg-gradient-to-b from-violet-300 to-gray-100 py-12 sm:py-16 md:py-20 lg:py-32 overflow-hidden'>
            
            <div className="max-w-6xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex items-center">
                    {categories.map((category, index) => (
                        <CategoryCard key={index} category={category} />
                    ))}
                </div>
            </div>
        </section>
    );
}

interface CategoryCardProps {
    category: {
        icon: string;
        title: string;
        description: string;
        color: string;
        linkText: string;
        linkColor: string;
    };
}

function CategoryCard({ category }: CategoryCardProps) {
    return (
        <div className="text-center p-6 rounded-xl hover:bg-white transition-all duration-300 group shadow-lg">
            {/* Icon */}
            <div className="inline-flex items-center justify-center mb-6">
                <Image 
                    src={category.icon} 
                    alt={category.title} 
                    width={400}
                    height={200}
                    className="w-18 h-18 object-contain"
                    onError={(e) => {
                        // Fallback if icon doesn't exist
                        (e.target as HTMLImageElement).src = "/icons/default.png";
                    }}
                />
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {category.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 mb-6 leading-relaxed">
                {category.description}
            </p>

            {/* Link */}
            <a href="#" className={`inline-flex items-center font-medium ${category.linkColor}`}>
                {category.linkText}
            </a>
        </div>
    );
}