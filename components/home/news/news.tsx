"use client"

import * as React from "react"
import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Calendar, ChevronRight, ArrowLeftRight } from "lucide-react"

// Data Mockup Berita
const initialNewsData = [
  {
    id: 1,
    date: "29 Agt 2025",
    title: "Get Ready to Party! Mandarin Breakbeat at Mimi Livehouse Will Make You Auto Dance!",
    description: "Nikmati malam penuh energi dengan irama Mandarin Breakbeat yang akan membuat Anda terus berdansa sepanjang malam di Mimi Livehouse.",
    image: "/asset/WhatsApp-Image-2026-01-12-at-23.07.35.jpg",
    link: "#",
    tag: "Terbaru",
  },
  {
    id: 2,
    date: "29 Agt 2025",
    title: "Here Are 5 Reasons Why You Must Hang Out at Night at Lil Tiger!",
    description: "Lil Tiger menawarkan suasana unik yang tidak akan Anda temukan di tempat lain. Simak alasannya di sini!",
    image: "/asset/WhatsApp-Image-2026-01-12-at-23.07.35.jpg",
    link: "#",
    tag: "Trending",
  },
  {
    id: 3,
    date: "30 Agt 2025",
    title: "Exclusive Night: DJ performance that you don't want to miss this weekend!",
    description: "Persiapkan diri Anda untuk penampilan eksklusif dari DJ internasional yang akan memukau panggung utama kami.",
    image: "/asset/news.jpeg",
    link: "#",
    tag: "Highlight",
  },
    {
    id: 4,
    date: "30 Agt 2025",
    title: "Exclusive Night: DJ performance that you don't want to miss this weekend!",
    description: "Persiapkan diri Anda untuk penampilan eksklusif dari DJ internasional yang akan memukau panggung utama kami.",
    image: "/asset/news.jpeg",
    link: "#",
    tag: "Highlight",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as any,
    },
  },
};

export default function NewsSection() {
  const [newsList, setNewsList] = useState(initialNewsData);

  const handleSwap = (clickedId: number) => {
    const clickedIndex = newsList.findIndex(item => item.id === clickedId);
    if (clickedIndex === 0) return; // Already featured

    const newList = [...newsList];
    const [featured] = newList.splice(0, 1);
    const [target] = newList.splice(clickedIndex - 1, 1);

    newList.unshift(target);
    newList.splice(clickedIndex, 0, featured);
    
    setNewsList(newList);
  };

  return (
    <section className="bg-black text-white py-16 px-6 md:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex justify-between items-end mb-12"
        >
          <div>
            <span className="text-yellow-500 font-bold tracking-[0.2em] uppercase text-xs mb-3 block">
              Eksplorasi Samadara
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase italic leading-none">
              Berita <span className="text-zinc-700">Terkini</span>
            </h2>
          </div>
          <Link 
            href="/all-news" 
            className="group flex items-center gap-2 text-zinc-400 hover:text-yellow-500 transition-colors duration-300 uppercase text-xs font-bold tracking-widest"
          >
            Lihat Semua <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Dynamic Grid Layout - Reversed: List Left, Featured Right */}
        <motion.div 
          layout
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12"
        >
          {/* Secondary News List (Left side - Small) */}
          <div className="lg:col-span-4 flex flex-col gap-6 order-2 lg:order-1">
            <AnimatePresence mode="popLayout">
              {newsList.slice(1).map((news) => (
                <motion.div 
                  key={news.id} 
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  onClick={() => handleSwap(news.id)}
                  className="cursor-pointer group flex gap-5 bg-zinc-900/40 hover:bg-zinc-900/80 p-4 rounded-2xl border border-white/5 transition-all duration-300 h-full relative"
                >
                  <div className="w-24 h-24 md:w-28 md:h-28 shrink-0 overflow-hidden rounded-xl bg-black">
                    <img
                      src={news.image}
                      alt={news.title}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-col justify-center py-1 flex-1">
                    <span className="text-yellow-500 text-[10px] font-bold uppercase tracking-widest mb-1 flex items-center gap-2">
                       <ArrowLeftRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" /> {news.tag}
                    </span>
                    <h4 className="text-white text-sm md:text-base font-bold leading-tight line-clamp-2 group-hover:text-yellow-400 transition-colors mb-2">
                      {news.title}
                    </h4>
                    <div className="flex items-center gap-2 text-zinc-500 text-[10px] mt-auto">
                      <Calendar className="w-3 h-3 text-yellow-500/50" /> {news.date}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Featured News (Right side - Large) */}
          <AnimatePresence mode="popLayout">
            <motion.div 
              key={newsList[0].id}
              layout
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              className="lg:col-span-8 group relative order-1 lg:order-2"
            >
              <div className="block relative h-[550px] md:h-[800px] overflow-hidden rounded-[3rem] bg-zinc-950 border border-white/10 shadow-3xl">
                {/* Background Ambience for non-cropped layout */}
                <div 
                  className="absolute inset-0 opacity-20 blur-3xl scale-125 pointer-events-none"
                  style={{
                    backgroundImage: `url(${newsList[0].image})`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                  }}
                />

                <img
                  src={newsList[0].image}
                  alt={newsList[0].title}
                  className="relative z-10 object-contain w-full h-full p-8 transition-transform duration-1000 group-hover:scale-[1.03]"
                />
                
                {/* Solid Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent z-20 pointer-events-none" />
                
                <div className="absolute top-10 left-10 z-30">
                  <span className="bg-yellow-500 text-black text-[11px] font-black uppercase px-5 py-2 rounded-full tracking-widest shadow-2xl">
                    FEATURING: {newsList[0].tag}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 p-10 md:p-16 w-full z-30">
                  <div className="flex items-center gap-3 text-zinc-400 text-xs mb-4">
                    <span className="flex items-center gap-2 bg-yellow-500/10 text-yellow-500 px-3 py-1 rounded-full border border-yellow-500/30 uppercase tracking-widest font-bold text-[9px]">
                      <Calendar className="w-3 h-3" /> {newsList[0].date}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-3xl font-black leading-[0.9] mb-5 group-hover:text-yellow-500 transition-colors line-clamp-2 uppercase italic tracking-tighter">
                    {newsList[0].title}
                  </h3>
                  <p className="text-zinc-400 text-sm md:text-base line-clamp-2 max-w-3xl mb-6 font-medium leading-relaxed">
                    {newsList[0].description}
                  </p>
                  <Link 
                    href={newsList[0].link}
                    className="inline-flex items-center gap-2 text-black bg-yellow-500 px-6 py-3 rounded-full font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-white hover:scale-105 transition-all shadow-lg group/btn"
                  >
                    Selengkapnya <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>


        {/* Full-width Newsletter CTA at Bottom */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full"
        >
          <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between overflow-hidden relative group cursor-pointer">
            <div className="relative z-10 text-center md:text-left mb-8 md:mb-0">
              <h4 className="text-black text-3xl md:text-4xl font-black italic uppercase leading-none mb-3">
                Bergabung Bersama Kami
              </h4>
              <p className="text-black/70 text-base md:text-lg font-medium max-w-xl">
                Dapatkan update eksklusif, promo spesial, dan berita terbaru langsung ke inbox anda.
              </p>
            </div>
            <div className="relative z-10 shrink-0">
              <button className="bg-black text-white px-10 py-4 rounded-full text-sm font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3 shadow-2xl">
                Berlangganan Sekarang <ArrowUpRight className="w-5 h-5" />
              </button>
            </div>
            {/* Decorative background elements */}
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-black/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

