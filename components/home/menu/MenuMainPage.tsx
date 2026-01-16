"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/shadcn/ui/button";
import { useEffect } from "react";
import { useBackground } from "@/components/BackgroundProvider";

type MenuCategory = {
  title: string;
  description: string;
  items: string;
  image: string;
};

const menuCategories: MenuCategory[] = [
  {
    title: "Coffee",
    description: "Artisan brews crafted from premium single-origin beans",
    items: "12 ITEMS",
    image: "/asset/nathan-dumlao-dAYJfrtVjh0-unsplash (1).jpg",
  },
  {
    title: "Signature Drinks",
    description: "Our exclusive cocktails and specialty beverages",
    items: "8 ITEMS",
    image: "/asset/nathan-dumlao-dAYJfrtVjh0-unsplash (1).jpg",
  },
  {
    title: "Desserts",
    description: "Sweet indulgences to complete your experience",
    items: "6 ITEMS",
    image: "/asset/nathan-dumlao-dAYJfrtVjh0-unsplash (1).jpg",
  },
  {
    title: "Savory",
    description: "Gourmet bites perfect for any occasion",
    items: "10 ITEMS",
    image: "/asset/nathan-dumlao-dAYJfrtVjh0-unsplash (1).jpg",
  },
];

export default function MainMenuPage() {
  const { setBgColor } = useBackground();

  useEffect(() => {
    setBgColor("#0a0a0a");
  }, [setBgColor]);
  return (
    <div className="relative">
      <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-[#0a0a0a] to-transparent pointer-events-none z-20" />
      <section className="py-24 bg-transparent text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-[10px] md:text-xs tracking-[0.3em] text-[#C5A02E] font-semibold mb-4">
              TASTE THE EXPERIENCE
            </p>
            <h2 className="text-5xl md:text-6xl font-serif font-light mb-4">
              Our{" "}
              <span className="text-[#C5A02E] font-semibold italic">Menu</span>
            </h2>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {menuCategories.map((menu, index) => (
              <div
                key={`${menu.title}-${index}`}
                className="group relative h-[300px] md:h-[350px] overflow-hidden rounded-2xl cursor-pointer"
              >
                {/* Image with dark overlay */}
                <Image
                  src={menu.image || "/images/menu-fallback.jpg"}
                  alt={menu.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent group-hover:from-black/95 transition-colors duration-500" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="flex items-end justify-between">
                    <div className="max-w-[70%]">
                      <h3 className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-[#C5A02E] transition-colors">
                        {menu.title}
                      </h3>
                      <p className="text-sm text-gray-400 font-light opacity-90 line-clamp-2">
                        {menu.description}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-3">
                      <span className="text-[10px] tracking-wider text-[#C5A02E] font-bold">
                        {menu.items}
                      </span>
                      <div className="w-10 h-10 border border-[#C5A02E]/30 rounded-full flex items-center justify-center bg-black/20 backdrop-blur-sm group-hover:bg-[#C5A02E] group-hover:border-[#C5A02E] transition-all duration-300">
                        <ArrowRight className="w-4 h-4 text-[#C5A02E] group-hover:text-black transition-colors" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View Full Menu CTA */}
          <div className="text-center mt-20">
            <button className="group relative px-10 py-4 bg-gradient-to-r from-[#C5A02E] to-[#E5C158] rounded-lg text-black font-bold flex items-center gap-3 mx-auto transition-transform hover:scale-105 active:scale-95 shadow-[0_10px_30px_rgba(197,160,46,0.3)]">
              View Full Menu
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
