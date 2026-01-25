"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight, Minus, Play, Users } from "lucide-react" // Hapus Sparkles jika tidak dipakai
import Image from "next/image"

// MODIFIKASI DATA:
// Kita hapus 'span' karena di Masonry layout, item akan mengisi kolom secara natural.
// Kita perbanyak variasi 'aspect' agar tidak terpotong (sesuaikan class ini dengan bentuk asli gambarmu).
const GALLERY_ITEMS = [
  // Slot 1 - 6
  { src: "/asset/about1.jpeg", alt: "The Entrance", aspect: "aspect-[9/16]" },
  { src: "/asset/news.jpeg",   alt: "Grand Hall", aspect: "aspect-video" },
  { src: "/asset/about2.jpeg", alt: "Texture Detail", aspect: "aspect-square" },
  { src: "/asset/about3.jpeg", alt: "Midnight Glow", aspect: "aspect-[4/5]" },
  { src: "/asset/about4.jpeg", alt: "Signature Drink", aspect: "aspect-[3/2]" },
  { src: "/asset/about1.jpeg", alt: "The Crowd", aspect: "aspect-[2/3]" },

  // Slot 7 - 12 (Tambahan baru)
  { src: "/asset/news.jpeg",   alt: "Acoustic Corner", aspect: "aspect-[16/10]" },
  { src: "/asset/about2.jpeg", alt: "Shadow Play", aspect: "aspect-[9/21]" }, // Sangat tinggi/slim
  { src: "/asset/about3.jpeg", alt: "Golden Hour", aspect: "aspect-square" },
  { src: "/asset/about4.jpeg", alt: "VIP Lounge", aspect: "aspect-[21/9]" }, // Sangat lebar
  { src: "/asset/about1.jpeg", alt: "Reflection", aspect: "aspect-[4/5]" },
  { src: "/asset/news.jpeg",   alt: "Light Design", aspect: "aspect-[3/4]" },

  // Slot 13 - 18 (Lebih banyak variasi)
  { src: "/asset/about2.jpeg", alt: "The Sound", aspect: "aspect-video" },
  { src: "/asset/about3.jpeg", alt: "Vibe Check", aspect: "aspect-[9/16]" },
  { src: "/asset/about4.jpeg", alt: "Abstract Art", aspect: "aspect-square" },
  { src: "/asset/about1.jpeg", alt: "Private Table", aspect: "aspect-[4/3]" },
  { src: "/asset/news.jpeg",   alt: "Basement Soul", aspect: "aspect-[2/3]" },
  { src: "/asset/about2.jpeg", alt: "Nightfall", aspect: "aspect-[16/9]" },
]

export default function AboutPage() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100])

  return (
    <main 
      ref={containerRef}
      className="min-h-screen bg-[#050505] text-white selection:bg-[#C5A059] selection:text-black overflow-x-hidden"
    >
      {/* Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Hero Section (TETAP SAMA) */}
      <section className="relative h-[110vh] flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#C5A059] opacity-[0.07] blur-[150px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] bg-[#C5A059] opacity-[0.05] blur-[150px] rounded-full" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, letterSpacing: "1em" }}
              animate={{ opacity: 1, letterSpacing: "0.4em" }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#C5A059] text-[10px] md:text-xs font-black uppercase mb-8"
            >
              ESTABLISHED — MMXXIV
            </motion.div>

            <div className="relative">
              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="text-[14vw] md:text-[10vw] font-black uppercase tracking-tighter leading-[0.75] italic"
              >
                SAMADARA
              </motion.h1>
              
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
                className="h-[1px] bg-[#C5A059]/30 mt-4 md:mt-8"
              />

              <motion.h2
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="text-[14vw] md:text-[10vw] font-light uppercase tracking-tight leading-[0.85] text-[#C5A059] flex items-center justify-end"
              >
                <span className="text-xs md:text-sm font-black tracking-[0.5em] text-white/20 mr-4 hidden md:block">
                  PREMIUM EXPERIENCE
                </span>
                CULTURE
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="mt-12 text-sm md:text-base text-white/40 max-w-xl font-medium leading-relaxed tracking-wide italic"
            >
              "Where the night whispers secrets of freedom, and every shadow tells a story of elegance and design."
            </motion.p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 hidden md:flex"
        >
          <span className="text-[9px] uppercase tracking-[0.6em] text-[#C5A059] font-black">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#C5A059] to-transparent" />
        </motion.div>
      </section>

      {/* Video Section (TETAP SAMA) */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-6">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative aspect-video rounded-[2.5rem] overflow-hidden border border-white/10 group bg-[#0F0F0F]"
            >
                <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-1000"
                >
                <source src="/video/about.mp4" type="video/mp4" />
                </video>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8 md:p-16">
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                    <span className="w-12 h-[1px] bg-[#C5A059]" />
                    <span className="text-[#C5A059] text-[10px] md:text-xs font-black uppercase tracking-[0.5em]">
                        Luminous Experience
                    </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic">
                    The Rhythm of Samadara
                    </h2>
                </div>
                </div>
                <div className="absolute inset-4 border border-[#C5A059]/10 rounded-[2rem] pointer-events-none" />
            </motion.div>
        </div>
      </section>

      {/* Gallery Section - MODIFIED FOR ABSTRACT MASONRY LAYOUT */}
        <section className="py-40 bg-black relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            
            {/* Header: Dibuat lebih lebar agar seimbang dengan gallery bawah */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <motion.span 
                    initial={{ width: 0 }}
                    whileInView={{ width: 48 }}
                    className="h-[1px] bg-[#C5A059]" 
                  />
                  <span className="text-[#C5A059] text-[10px] md:text-xs font-black uppercase tracking-[0.6em]">
                    The Collection
                  </span>
                </div>
                <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-[0.85]">
                  Captured <br /> 
                  <span className="text-[#C5A059] relative">
                    Moments.
                    <svg className="absolute -bottom-2 left-0 w-full h-2 text-[#C5A059]/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q 25 0 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </span>
                </h2>
              </div>
              <p className="max-w-sm text-white/40 text-[11px] md:text-xs font-medium uppercase tracking-[0.2em] leading-relaxed italic border-l border-[#C5A059]/30 pl-8 mb-4">
                Sebuah perjalanan visual melalui tekstur, bayangan, dan cahaya yang mendefinisikan atmosfer tanda tangan kami. Tidak ada detail yang terlalu kecil.
              </p>
            </div>

            {/* MASONRY LAYOUT: Menggunakan Columns untuk aliran gambar yang organik */}
            <div className="columns-1 md:columns-2 lg:columns-3 gap-10 space-y-10">
              {GALLERY_ITEMS.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ 
                    duration: 1, 
                    delay: (i % 3) * 0.1, // Delay berurutan berdasarkan kolom
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  className="break-inside-avoid relative w-full group"
                >
                  {/* Container Image */}
                  <div className={`relative w-full ${item.aspect} rounded-[2rem] overflow-hidden border border-white/5 bg-[#0A0A0A] group-hover:border-[#C5A059]/30 transition-colors duration-700`}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover transition-transform duration-[2s] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    
                    {/* Overlay: Dibuat lebih gelap saat hover agar teks/icon menonjol */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-700 backdrop-blur-[2px] flex items-center justify-center">
                      <motion.div 
                        whileHover={{ scale: 1.1 }}
                        className="w-16 h-16 rounded-full bg-[#C5A059] text-black flex items-center justify-center shadow-2xl"
                      >
                        <ArrowUpRight className="w-7 h-7 stroke-[2.5px]" />
                      </motion.div>
                    </div>
                  </div>
                  
                  {/* Caption: Dibuat lebih terlihat "High-End" */}
                  <div className="mt-6 flex justify-between items-end px-2">
                    <div className="space-y-1">
                      <p className="text-[#C5A059] text-[10px] font-black italic tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                        NO. 0{i + 1}
                      </p>
                      <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-white/50 group-hover:text-white transition-colors duration-500">
                        {item.alt}
                      </h4>
                    </div>
                    <div className="h-[1px] w-0 group-hover:w-12 bg-[#C5A059] transition-all duration-700" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Ambient Lights: Dibuat lebih lembut dan tersebar */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <div className="absolute top-1/4 -left-20 w-[40rem] h-[40rem] bg-[#C5A059]/5 blur-[160px] rounded-full" />
            <div className="absolute bottom-1/4 -right-20 w-[35rem] h-[35rem] bg-[#C5A059]/3 blur-[140px] rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,#000_70%)] opacity-50" />
          </div>
        </section>

      {/* Stats & Perks Sections (TETAP SAMA, DISINGKAT UNTUK KEPADATAN KODE) */}
      <section className="py-40 bg-[#0F0F0F] relative overflow-hidden">
         {/* ... (Konten Stats sama seperti sebelumnya) ... */}
         <div className="container mx-auto px-6 relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-24">
                 {[
                   { label: "Designers Involved", value: "150", suffix: "+" },
                   { label: "Private Events", value: "50", suffix: "+" },
                   { label: "Cultural Assets", value: "20", suffix: "K" },
                   { label: "Global Partners", value: "12", suffix: "" }
                 ].map((stat, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="space-y-2">
                        <div className="flex items-baseline gap-1">
                            <span className="text-5xl md:text-7xl font-black text-[#C5A059] tracking-tighter italic">{stat.value}</span>
                            <span className="text-xl md:text-2xl font-black text-white/20">{stat.suffix}</span>
                        </div>
                        <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-white/40">{stat.label}</p>
                    </motion.div>
                 ))}
            </div>
         </div>
      </section>

       <section className="py-40">
        <div className="container mx-auto px-6">
          <div className="mb-24 text-center">
            <h2 className="text-[10vw] md:text-[6vw] font-black uppercase tracking-tighter leading-[0.8] mb-8">
              THE <span className="text-[#C5A059] italic">ADVANTAGES</span>
            </h2>
            <div className="h-[2px] w-24 bg-[#C5A059] mx-auto" />
          </div>

          <div className="grid lg:grid-cols-12 gap-8 md:gap-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:col-span-8 relative rounded-[3rem] overflow-hidden group border border-white/5 aspect-video"
            >
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <Image
                src="/asset/news.jpeg"
                alt="Luxury"
                fill
                className="object-cover transition-transform duration-[2s] group-hover:scale-110"
              />
              <div className="absolute bottom-0 left-0 p-12 md:p-20 z-20 space-y-6">
                <span className="inline-block px-4 py-1.5 rounded-full border border-[#C5A059]/30 bg-[#C5A059]/10 text-[#C5A059] text-[9px] font-black uppercase tracking-[0.4em]">
                  Unrivaled Quality
                </span>
                <h4 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic border-l-4 border-[#C5A059] pl-8">
                  Pure Aesthetic<br />Perfection.
                </h4>
              </div>
            </motion.div>

            <div className="lg:col-span-4 flex flex-col gap-8">
              {[
                { title: "Elite Community", text: "Connect with the visionary elite in an environment designed for exclusivity.", icon: Users },
                { title: "Sound Signature", text: "Our custom-engineered acoustics deliver a sonic experience felt, not just heard.", icon: Play }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="bg-[#0F0F0F] rounded-[2rem] p-10 border border-white/5 hover:border-[#C5A059]/30 transition-all group flex-1 flex flex-col justify-center"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 flex items-center justify-center mb-6 border border-[#C5A059]/20">
                    <item.icon className="text-[#C5A059] w-5 h-5 fill-[#C5A059]" />
                  </div>
                  <h5 className="text-xl font-black uppercase tracking-widest mb-4 group-hover:text-[#C5A059] transition-colors">{item.title}</h5>
                  <p className="text-white/40 text-sm font-medium leading-relaxed italic">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section (TETAP SAMA) */}
      <section className="py-60 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#C5A059]/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <span className="text-[#C5A059] text-[10px] font-black uppercase tracking-[1em] block">The Invitation</span>
              <h2 className="text-6xl md:text-[8vw] font-black uppercase tracking-tighter leading-none italic">
                Step Into <span className="text-[#C5A059]">The Light.</span>
              </h2>
            </div>
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center pt-8">
              <button className="px-12 py-5 bg-[#C5A059] text-black font-black uppercase tracking-[0.4em] text-[10px] rounded-full hover:bg-white hover:scale-105 transition-all shadow-[0_20px_60px_rgba(197,160,89,0.3)]">
                Secure Reservations
              </button>
              <button className="px-12 py-5 border border-white/10 text-white font-black uppercase tracking-[0.4em] text-[10px] rounded-full hover:border-[#C5A059] hover:text-[#C5A059] transition-all">
                Contact Concierge
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100;300;400;700;900&display=swap');
        
        main { font-family: 'Outfit', sans-serif; }
        h1, h2, h3, h4, h5, h6 { letter-spacing: -0.05em; }
      `}</style>
    </main>
  )
}