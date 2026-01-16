"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight, Minus, Play, Sparkles, Users } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100])

  const COLORS = {
    gold: "#C5A059",
    goldMuted: "#8E7341",
    bg: "#050505",
    card: "#0F0F0F",
    accent: "rgba(197, 160, 89, 0.15)"
  }

  return (
    <main 
      ref={containerRef}
      className="min-h-screen bg-[#050505] text-white selection:bg-[#C5A059] selection:text-black overflow-x-hidden"
    >
      {/* Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Hero Section */}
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

      {/* Video Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-6 md:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="lg:col-span-12 relative aspect-video rounded-[2.5rem] overflow-hidden border border-white/10 group bg-[#0F0F0F]"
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
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="w-full py-20">
        <div className="max-w-[1440px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden group shadow-2xl"
          >
            <Image
              src="/asset/aboutAtas.jpeg"
              alt="Samadara Interior"
              fill
              priority
              className="object-cover brightness-[0.6] transition-transform duration-[4s] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
            
            <div className="absolute inset-0 flex flex-col justify-end p-12 md:p-20">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="text-[#EAB308] font-serif italic text-xl mb-4"
              >
                The Sanctuary
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none text-white max-w-4xl"
              >
                WHERE ARCHITECTURE <br /> MEETS THE <span className="italic font-serif font-light">Soul</span>
              </motion.h2>
            </div>
            <div className="absolute inset-0 border-[1px] border-white/10 m-4 pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-6 md:gap-12">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="lg:col-span-5 flex flex-col justify-center items-start space-y-8 p-10 bg-[#0F0F0F] rounded-[2.5rem] border border-[#C5A059]/10"
            >
              <Sparkles className="text-[#C5A059] w-8 h-8" />
              <div className="space-y-4">
                <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tighter leading-none italic">
                  Where Detail <br /> Meets <span className="text-[#C5A059]">Soul.</span>
                </h3>
                <p className="text-white/40 text-sm md:text-base font-medium leading-relaxed italic">
                  Immerse yourself in a meticulously crafted environment where every texture and light is chosen to elevate your status and experience.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8 w-full pt-4">
                <div>
                  <div className="text-[#C5A059] font-black text-xl italic uppercase">4K High-Res</div>
                  <div className="text-[10px] text-white/30 uppercase tracking-widest">Visual Standard</div>
                </div>
                <div>
                  <div className="text-[#C5A059] font-black text-xl italic uppercase">Spatial</div>
                  <div className="text-[10px] text-white/30 uppercase tracking-widest">Sound Quality</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-40 bg-black relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-12 h-[1px] bg-[#C5A059]" />
                <span className="text-[#C5A059] text-[10px] md:text-xs font-black uppercase tracking-[0.5em]">
                  The Collection
                </span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic leading-none">
                Captured <br /> <span className="text-[#C5A059]">Moments.</span>
              </h2>
            </div>
            <p className="max-w-xs text-white/40 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] leading-relaxed italic border-l border-[#C5A059]/30 pl-6">
              A visual journey through the textures, shadows, and light that define our signature atmosphere.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-4 space-y-6 md:space-y-12"
            >
              <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden border border-white/5 group">
                <Image
                  src="/asset/about1.jpeg"
                  alt="Atmosphere 1"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="relative aspect-square rounded-[2rem] overflow-hidden border border-white/5 group md:translate-x-12">
                <Image
                  src="/asset/about2.jpeg"
                  alt="Atmosphere 2"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-8 space-y-6 md:space-y-12"
            >
              <div className="relative aspect-[16/9] rounded-[2.5rem] overflow-hidden border border-white/10 group shadow-2xl">
                <Image
                  src="/asset/news.jpeg"
                  alt="Atmosphere 3"
                  fill
                  className="object-cover transition-transform duration-[2s] group-hover:scale-105"
                />
                <div className="absolute top-6 right-6 px-4 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full">
                  <span className="text-[8px] font-black uppercase tracking-widest">Main Social Space</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/5 group">
                  <Image
                    src="/asset/about3.jpeg"
                    alt="Atmosphere 4"
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:rotate-1"
                  />
                </div>
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/5 group md:-translate-y-20">
                  <Image
                    src="/asset/about4.jpeg"
                    alt="Atmosphere 5"
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-[#C5A059]/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-[#C5A059]/3 blur-[120px] rounded-full pointer-events-none" />
      </section>

      {/* Philosophy Details Section */}
      <section className="py-40 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 relative group">
              <motion.div
                style={{ y: y1 }}
                className="relative aspect-[4/5] md:aspect-video rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl"
              >
                <Image
                  src="/asset/WhatsApp-Image-2026-01-12-at-23.07.35.jpg"
                  alt="Atmosphere"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
              </motion.div>
              <motion.div
                initial={{ rotate: -15, scale: 0 }}
                whileInView={{ rotate: 0, scale: 1 }}
                viewport={{ once: true }}
                className="absolute -top-10 -right-10 w-32 h-32 bg-[#C5A059] rounded-full flex items-center justify-center p-6 text-center shadow-2xl hidden md:flex"
              >
                <span className="text-[10px] text-black font-black uppercase leading-tight tracking-wider">
                  The Gold Standard
                </span>
              </motion.div>
            </div>
            
            <div className="lg:col-span-5 lg:pl-12 space-y-12">
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[#C5A059]">
                  <Minus className="w-8" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em]">Our Philosophy</span>
                </div>
                <h3 className="text-4xl md:text-5xl font-black uppercase leading-none italic tracking-tighter">
                  Elegance is not<br />stood out, but<br /><span className="text-[#C5A059]">Remembered.</span>
                </h3>
              </div>
              <div className="space-y-8 text-white/50 text-base md:text-lg font-medium leading-relaxed">
                <p>
                  Samadara Space was conceived from a single ambitious vision: to redefine what nightlife can be. We don't just host events; we curate moments that transcend the ordinary.
                </p>
                <p className="italic text-white/80 border-l border-[#C5A059] pl-6">
                  "Architecture, music, and social dynamics blend into a seamless tapestry of ultra-exclusive culture."
                </p>
              </div>
              <div className="pt-6">
                <button className="group flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-[#C5A059] border-b border-[#C5A059]/30 pb-2 hover:border-[#C5A059] transition-all">
                  Discover Our Essence
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-40 bg-[#0F0F0F] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] flex justify-between pointer-events-none px-20">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-[1px] h-full bg-[#C5A059]" />
          ))}
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-24">
            {[
              { label: "Designers Involved", value: "150", suffix: "+" },
              { label: "Private Events", value: "50", suffix: "+" },
              { label: "Cultural Assets", value: "20", suffix: "K" },
              { label: "Global Partners", value: "12", suffix: "" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="space-y-2"
              >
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

      {/* Perks Section */}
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
              className="lg:col-span-8 relative rounded-[3rem] overflow-hidden group border border-white/5"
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
                <p className="max-w-xl text-white/60 font-medium text-base md:text-lg leading-relaxed">
                  Every texture, every sound, every shadow is meticulously calibrated to create an atmosphere of effortless luxury.
                </p>
              </div>
            </motion.div>

            <div className="lg:col-span-4 flex flex-col gap-8 md:gap-12">
              {[
                { 
                  title: "Elite Community", 
                  text: "Connect with the visionary elite in an environment designed for exclusivity and network.",
                  icon: Users 
                },
                { 
                  title: "Sound Signature", 
                  text: "Our custom-engineered acoustics deliver a sonic experience that is felt, not just heard.",
                  icon: Play 
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-[#0F0F0F] rounded-[2rem] p-10 border border-white/5 hover:border-[#C5A059]/30 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 flex items-center justify-center mb-8 border border-[#C5A059]/20">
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

      {/* CTA Section */}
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
            <p className="text-white/40 text-sm md:text-base max-w-2xl mx-auto font-medium tracking-widest uppercase">
              Limited Availability for Private Memberships and Exclusive Events.
            </p>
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
        
        main {
          font-family: 'Outfit', sans-serif;
        }

        h1, h2, h3, h4, h5, h6 {
          letter-spacing: -0.05em;
        }

        .tracking-ultra {
          letter-spacing: 0.8em;
        }
      `}</style>
    </main>
  )
}
