"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";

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
    image: "/asset/nathan-dumlao-dAYJfrtVjh0-unsplash (1).jpg",
  },
  {
    id: "02",
    title: "MINUMAN KHAS",
    subtitle: "Signature Drinks",
    description: "Eksplorasi rasa unik yang hanya ditemukan di dalam Samadara, memadukan tradisi dan modernitas.",
    image: "/asset/nathan-dumlao-dAYJfrtVjh0-unsplash (1).jpg",
  },
  {
    id: "03",
    title: "KUDAPAN MANIS",
    subtitle: "Handcrafted Desserts",
    description: "Sentuhan manis sebagai penutup perjalanan rasa Anda, dibuat segar setiap hari oleh artisan kami.",
    image: "/asset/nathan-dumlao-dAYJfrtVjh0-unsplash (1).jpg",
  },
];

export default function MainMenuPage() {
  const containerRef = useRef(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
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
        y: 150,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "expo.out",
        delay: 0.3
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleHover = (index: number, isEntering: boolean) => {
    const card = cardRefs.current[index];
    if (!card) return;

    const content = card.querySelector(".card-content");
    const line = card.querySelector(".decorative-line");

    if (isEntering) {
      gsap.to(card, { 
        y: -15, 
        backgroundColor: "rgba(212, 175, 55, 0.05)",
        duration: 0.5, 
        ease: "power2.out" 
      });
      gsap.to(line, { width: "100%", duration: 0.5, ease: "power2.inOut" });
      gsap.to(content, { y: -5, duration: 0.4 });
    } else {
      gsap.to(card, { 
        y: 0, 
        backgroundColor: "transparent",
        duration: 0.5, 
        ease: "power2.out" 
      });
      gsap.to(line, { width: "40px", duration: 0.5, ease: "power2.inOut" });
      gsap.to(content, { y: 0, duration: 0.4 });
    }
  };

  return (
    <section ref={containerRef} className="py-40 bg-[#080808] text-champagne relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full -z-10" />

      <div className="container mx-auto px-6 md:px-12">
        
        {/* Editorial Header */}
        <div className="flex flex-col mb-32 space-y-4">
          <span className="header-reveal text-gold text-[10px] font-black uppercase tracking-[0.8em]">
            THE COLLECTION
          </span>
          <h2 className="header-reveal text-7xl md:text-[10rem] font-serif font-black italic tracking-tighter leading-[0.8]">
            Palet <span className="text-gold">Rasa.</span>
          </h2>
        </div>

        {/* Long Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {menuCategories.map((category, index) => (
            <Link 
              href="/menu" 
              key={category.id}
              ref={(el) => { cardRefs.current[index] = el; }}
              onMouseEnter={() => handleHover(index, true)}
              onMouseLeave={() => handleHover(index, false)}
              className="group flex flex-col relative"
            >
              {/* Image Container - Aspect Ratio 2:3 (Portrait) */}
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-sm bg-[#111]">
                <Image 
                  src={category.image} 
                  alt={category.title} 
                  fill 
                  priority
                  className="object-cover object-top transition-transform duration-1000 group-hover:grayscale-0 grayscale-[0.3]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                
                {/* Index Overlay */}
                <div className="absolute top-8 left-8">
                  <span className="text-4xl font-serif italic font-black text-gold opacity-50">
                    {category.id}
                  </span>
                </div>
              </div>

              {/* Content Section - Bottom */}
              <div className="card-content pt-10 pb-6 flex flex-col space-y-4 transition-transform duration-500">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold tracking-[0.4em] text-gold uppercase">
                    {category.subtitle}
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="text-3xl font-serif font-bold tracking-tight">
                      {category.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 text-gold opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  </div>
                </div>
                
                {/* Animated Line */}
                <div className="decorative-line h-[1px] bg-gold/30 w-[40px]" />

                <p className="text-sm text-champagne/50 leading-relaxed max-w-[90%]">
                  {category.description}
                </p>
              </div>

              {/* Fine Border Detail */}
              <div className="absolute -inset-4 border border-gold/0 group-hover:border-gold/10 transition-colors duration-500 pointer-events-none" />
            </Link>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-32 flex justify-center">
          <Link href="/menu" className="group flex flex-col items-center space-y-4">
            <span className="text-[10px] font-black tracking-[0.5em] text-gold uppercase">
              Lihat Semua Koleksi
            </span>
            <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center group-hover:bg-gold transition-all duration-700">
               <ArrowUpRight className="w-5 h-5 text-gold group-hover:text-black" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}