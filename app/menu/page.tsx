"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Search } from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "SEMUA RASA" },
  { id: "signature", label: "SIGNATURE" },
  { id: "classic", label: "KLASIK" },
  { id: "wines", label: "WINE & BUIH" },
  { id: "coffee", label: "KOPI KURASI" },
];

const MENU_ITEMS = [
  {
    id: 1,
    name: "Midnight Eclipse",
    description: "Perpaduan rahasia vodka premium dengan ekstrak bunga telang dan sentuhan citrus.",
    price: "185",
    category: "signature",
    image: "/asset/menujos.jpeg",
    label: "SIGNATURE",
  },
  {
    id: 2,
    name: "Golden Hour",
    description: "Rum berusia 12 tahun yang dipadukan dengan markisa segar dan madu hutan.",
    price: "195",
    category: "signature",
    image: "/asset/menujos.jpeg",
    label: "POPULER",
  },
  {
    id: 3,
    name: "Velvet Night",
    description: "Whiskey dengan aroma ceri hitam yang diasapi menggunakan kayu ek pilihan.",
    price: "210",
    category: "signature",
    image: "/asset/news.jpeg",
    label: "REKOMENDASI",
  },
  {
    id: 4,
    name: "Old Fashioned",
    description: "Bourbon klasik dengan rahasia angostura dan kulit jeruk segar.",
    price: "145",
    category: "classic",
    image: "/asset/about1.jpeg",
    label: "KLASIK ABADI",
  },
  {
    id: 5,
    name: "Cloudy Bay",
    description: "Sauvignon Blanc dari jurang Selandia Baru yang segar dan tropis.",
    price: "850",
    category: "wines",
    image: "/asset/about2.jpeg",
    label: "IMPORT",
  },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!containerRef.current) return;
    
    // Import dynamically if needed, or just standard import
    // Since we are client side we can assume gsap is available if installed
    import("gsap").then((gsapModule) => {
        const gsap = gsapModule.default;
        
        const ctx = gsap.context(() => {
            // Ambient Orbs Animation
            gsap.to(".menu-orb", {
                x: "random(-100, 100)",
                y: "random(-100, 100)",
                scale: "random(0.8, 1.2)",
                duration: "random(10, 20)",
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: {
                    amount: 5,
                    from: "random"
                }
            });

            // Interactive Parallax on Mouse Move
            const handleMouseMove = (e: MouseEvent) => {
                const x = (e.clientX / window.innerWidth - 0.5) * 50;
                const y = (e.clientY / window.innerHeight - 0.5) * 50;
                
                gsap.to(".menu-bg-container", {
                    x: x,
                    y: y,
                    duration: 1,
                    ease: "power2.out"
                });
            };

            window.addEventListener("mousemove", handleMouseMove);
            return () => window.removeEventListener("mousemove", handleMouseMove);

        }, containerRef);
    });
  }, []);

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main ref={containerRef} className="relative min-h-screen pt-32 pb-40 px-6 md:px-12 bg-[#050505] text-champagne overflow-hidden">
      
      {/* --- GSAP ANIMATED BACKGROUND --- */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="menu-bg-container absolute inset-0">
            {/* Architectural Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#C5A05910_1px,transparent_1px),linear-gradient(to_bottom,#C5A05910_1px,transparent_1px)] bg-[size:100px_100px] mask-image-[radial-gradient(ellipse_at_center,black,transparent)] opacity-20" />
            
            {/* Ambient Orbs */}
            <div className="menu-orb absolute top-[10%] left-[20%] w-[30vw] h-[30vw] bg-amber-600/10 blur-[120px] rounded-full mix-blend-screen" />
            <div className="menu-orb absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] bg-yellow-900/10 blur-[150px] rounded-full mix-blend-screen" />
            <div className="menu-orb absolute top-[40%] left-[60%] w-[25vw] h-[25vw] bg-[#C5A059]/5 blur-[100px] rounded-full mix-blend-screen" />
        </div>
        
        {/* Vignette */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#050505] opacity-80" />
      </div>

      <div className="relative z-10">
      
      {/* Header: Editorial Style */}
      <header className="container mx-auto mb-32 border-b border-gold/10 pb-20">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <motion.span
              initial={{ opacity: 0, letterSpacing: "1em" }}
              animate={{ opacity: 1, letterSpacing: "0.5em" }}
              className="text-gold text-[10px] font-black uppercase mb-8 block"
            >
              KURAS RASA — SAMADARA
            </motion.span>
            <h1 className="text-[12vw] md:text-[8vw] font-serif font-black italic tracking-tighter leading-[0.8]">
              OUR <br /> <span className="text-gold">TASTE.</span>
            </h1>
          </div>
          <div className="lg:col-span-4 max-w-xs space-y-8">
            <p className="text-sm text-champagne/40 italic leading-relaxed border-l border-gold/20 pl-6">
              "Koleksi minuman yang dikurasi dengan presisi arsitektural, dirancang untuk melengkapi setiap momen Anda."
            </p>
            <div className="relative group">
              <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/40 group-focus-within:text-gold transition-colors" />
              <input 
                type="text" 
                placeholder="CARI RASA..."
                className="w-full bg-transparent border-b border-gold/10 py-3 pl-8 text-[10px] font-black tracking-widest uppercase outline-none focus:border-gold transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Filter Section: Sticky Sidebar Style on Large Screens */}
      <div className="container mx-auto grid lg:grid-cols-12 gap-20">
        
        <aside className="lg:col-span-3 space-y-12 lg:sticky lg:top-32 h-fit">
          <div className="space-y-6">
            <span className="text-[9px] font-black tracking-[0.4em] text-gold/40 uppercase block">KATEGORI</span>
            <nav className="flex flex-col gap-6">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`group flex items-center justify-between text-xs font-bold tracking-[0.2em] transition-all ${
                    activeCategory === cat.id ? "text-gold" : "text-champagne/40 hover:text-champagne"
                  }`}
                >
                  {cat.label}
                  <div className={`h-[1px] bg-gold transition-all duration-500 ${activeCategory === cat.id ? "w-8" : "w-0 group-hover:w-4"}`} />
                </button>
              ))}
            </nav>
          </div>

          <div className="pt-12 border-t border-gold/10 hidden lg:block">
            <p className="text-[9px] text-gold/30 font-bold uppercase leading-relaxed tracking-widest">
              SEMUA HARGA DALAM RIBUAN (K). <br /> HARGA BELUM TERMASUK PAJAK & LAYANAN.
            </p>
          </div>
        </aside>

        {/* Menu Grid */}
        <div className="lg:col-span-9">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredItems.length === 0 && (
            <div className="py-40 text-center">
              <p className="font-serif italic text-2xl text-champagne/20">Rasa yang Anda cari sedang bersembunyi...</p>
            </div>
          )}
        </div>

      </div>
      </div>
    </main>
  );
}

function MenuCard({ item }: { item: any }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -10 }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-gold/10 bg-void mb-6 shadow-2xl transition-all duration-700 group-hover:border-gold/40">
        <Image 
          src={item.image} 
          alt={item.name} 
          fill 
          className="object-cover group-hover:scale-105 transition-all duration-1000"
        />
        
        {/* Card Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end bg-gradient-to-t from-background via-background/40 to-transparent">
          <span className="text-gold text-[8px] font-black tracking-[0.3em] uppercase mb-4 origin-left scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500">
            {item.label}
          </span>
          <h3 className="text-2xl font-serif font-black italic tracking-tighter leading-none group-hover:text-gold transition-colors">
            {item.name}
          </h3>
          <div className="mt-6 flex items-center justify-between border-t border-gold/10 pt-4">
             <span className="text-[10px] font-black tracking-widest text-gold">{item.price} K</span>
             <ArrowUpRight className="w-4 h-4 text-gold/40 group-hover:text-gold group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
          </div>
        </div>
      </div>

      <p className="text-[11px] text-champagne/30 leading-relaxed italic line-clamp-2 px-2">
        "{item.description}"
      </p>
    </motion.div>
  );
}
