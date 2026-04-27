"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";
import { getImagePath } from "../../../lib/utils";

type MenuCategory = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
};

const menuCategories: MenuCategory[] = [
  {
    id: "01",
    title: "KOPI ADIKARYA",
    subtitle: "Artisan Brews",
    description: "Seduhan yang dikurasi dari biji kopi pilihan asal tunggal dengan profil rasa yang kompleks.",
    image: "/asset/coffee-hero.jpg",
  },
  {
    id: "02",
    title: "MINUMAN KHAS",
    subtitle: "Signature Drinks",
    description: "Eksplorasi rasa unik yang hanya ditemukan di dalam Samadara, memadukan tradisi dan modernitas.",
    image: "/asset/coffee-hero.jpg",
  },
  {
    id: "03",
    title: "KUDAPAN MANIS",
    subtitle: "Handcrafted Desserts",
    description: "Sentuhan manis sebagai penutup perjalanan rasa Anda, dibuat segar setiap hari oleh artisan kami.",
    image: "/asset/coffee-hero.jpg",
  },
];

export default function MenuGrid({ initialCategories }: { initialCategories?: any[] }) {
  const displayCategories = initialCategories || menuCategories;
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  // IntersectionObserver untuk lazy animation
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const ctx = gsap.context(() => {
      // Header Animation
      gsap.from(".header-reveal", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out"
      });

      // Cards Entrance - Slide Up & Fade
      gsap.from(cardRefs.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "expo.out",
        delay: 0.2
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isVisible]);

  const handleHover = useCallback((index: number, isEntering: boolean) => {
    const card = cardRefs.current[index];
    if (!card) return;

    const line = card.querySelector(".decorative-line");

    if (isEntering) {
      gsap.to(card, { 
        y: -10, 
        duration: 0.4, 
        ease: "power2.out" 
      });
      gsap.to(line, { width: "100%", duration: 0.4, ease: "power2.inOut" });
    } else {
      gsap.to(card, { 
        y: 0, 
        duration: 0.4, 
        ease: "power2.out" 
      });
      gsap.to(line, { width: "40px", duration: 0.4, ease: "power2.inOut" });
    }
  }, []);

  return (
    <div ref={containerRef} className="container mx-auto px-6 md:px-12">
      {/* Editorial Header */}
      <div className="flex flex-col mb-16 md:mb-32 space-y-2 md:space-y-4">
        <span className="header-reveal text-gold text-[8px] md:text-[10px] font-black uppercase tracking-[0.8em]">
          THE COLLEC
        </span>
        <h2 className="header-reveal text-5xl md:text-[10rem] font-serif font-black italic tracking-tighter leading-[0.8]">
          Palet <span className="text-gold">Rasa.</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-12">
        {displayCategories.map((category, index) => (
          <Link 
            href="/menu" 
            key={category.id}
            ref={(el) => { cardRefs.current[index] = el; }}
            onMouseEnter={() => handleHover(index, true)}
            onMouseLeave={() => handleHover(index, false)}
            className="group flex flex-col relative"
          >
            {/* Image Container - Aspect Square */}
            <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-[#111]">
              <Image 
                src={getImagePath(category.image, "/asset/hero-space.jpg")} 
                alt={category.title} 
                fill 
                className="object-cover object-top transition-transform duration-1000 transition-all group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              
              {/* Index Overlay */}
              <div className="absolute top-4 left-4 md:top-8 md:left-8">
                <span className="text-2xl md:text-4xl font-serif italic font-black text-gold opacity-50">
                  {category.id}
                </span>
              </div>
            </div>

            {/* Content Section - Bottom */}
            <div className="card-content pt-4 pb-4 md:pt-10 md:pb-6 flex flex-col space-y-2 md:space-y-4 transition-transform duration-500">
              <div className="space-y-1">
                <span className="text-[8px] md:text-[10px] font-bold tracking-[0.4em] text-gold uppercase">
                  {category.subtitle}
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="text-base md:text-3xl font-serif font-bold tracking-tight">
                    {category.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-gold opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </div>
              </div>
              
              {/* Animated Line */}
              <div className="decorative-line h-[1px] bg-gold/30 w-[20px] md:w-[40px]" />

              <p className="hidden md:block text-sm text-champagne/50 leading-relaxed max-w-[90%]">
                {category.description}
              </p>
            </div>

            {/* Fine Border Detail */}
            <div className="absolute -inset-4 border border-gold/0 group-hover:border-gold/10 transition-colors duration-500 pointer-events-none" />
          </Link>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="mt-16 md:mt-32 flex justify-center">
        <Link href="/menu" className="group flex flex-col items-center space-y-4">
          <span className="text-[8px] md:text-[10px] font-black tracking-[0.5em] text-gold uppercase">
            Lihat Semua Koleksi
          </span>
          <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center group-hover:bg-gold transition-all duration-700">
              <ArrowUpRight className="w-5 h-5 text-gold group-hover:text-black" />
          </div>
        </Link>
      </div>
    </div>
  );
}
