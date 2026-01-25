"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, Share2, Instagram, Facebook, Twitter, Map, ArrowRight } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

// 1. DATA CENTER: Kumpulkan semua data event di sini agar konsisten
const ALL_EVENTS = [
  { 
    id: 0, 
    title: "BREAK THE NIGHT", 
    subtitle: "WITH UNA", 
    dateShort: "SEL, 20 JAN", 
    dateLong: "Selasa, 20 Jan 2026",
    time: "20:00 WIB",
    location: "Ambyar Superclub",
    city: "JAKARTA", 
    description: "Feel the beat and let the night come alive! Join us at AMBYAR SUPERCLUB CIKINI on Jan 20th for an exciting show featuring BREAK THE NIGHT WITH UNA.",
    image: "/asset/WhatsApp-Image-2026-01-12-at-23.07.35.jpg" // Ganti dengan path gambar asli Anda
  },
  { 
    id: 1, 
    title: "WTS FEAT. KEZIA", 
    subtitle: "SPECIAL PERFORMANCE",
    dateShort: "RAB, 21 JAN", 
    dateLong: "Rabu, 21 Jan 2026",
    time: "21:00 WIB",
    location: "Ambyar Superclub",
    city: "JAKARTA", 
    description: "Prepare for an electrifying night with Kezia! Don't miss the spectacular performance designed to keep you dancing all night long.",
    image: "/asset/WhatsApp-Image-2026-01-12-at-23.07.35.jpg" 
  },
  { 
    id: 2, 
    title: "PENUH SESAK", 
    subtitle: "BARENG MELI3GP", 
    dateShort: "KAM, 22 JAN", 
    dateLong: "Kamis, 22 Jan 2026",
    time: "22:00 WIB",
    location: "Ambyar Lounge",
    city: "JAKARTA", 
    description: "It's getting crowded! Meli3GP is taking over the deck to bring the hottest mixes to the floor. Secure your spot now.",
    image: "/asset/WhatsApp-Image-2026-01-12-at-23.07.35.jpg" 
  },
  { 
    id: 3, 
    title: "TOO HOT", 
    subtitle: "FOR TUESDAY", 
    dateShort: "JUM, 23 JAN", 
    dateLong: "Jumat, 23 Jan 2026",
    time: "20:00 WIB",
    location: "Ambyar Rooftop",
    city: "JAKARTA", 
    description: "Turn up the heat! A special Tuesday event that breaks all the rules. Expect surprises and non-stop bangers.",
    image: "/asset/WhatsApp-Image-2026-01-13-at-00.11.43.jpeg" 
  },
]

export default function EventDetailPage() {
  // 2. STATE: Set default event (misalnya index ke-0)
  const [activeEvent, setActiveEvent] = useState(ALL_EVENTS[0])
  
  const posterRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const otherRef = useRef<HTMLDivElement>(null)

  // Fungsi untuk menangani klik pada jadwal lain
  const handleEventChange = (event: typeof ALL_EVENTS[0]) => {
    // Opsional: Scroll ke atas dengan mulus saat ganti event
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setActiveEvent(event)
  }

  // Animasi dijalankan setiap kali `activeEvent` berubah
  useEffect(() => {
    // Kill trigger lama agar tidak menumpuk
    ScrollTrigger.getAll().forEach(st => st.kill())
    
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

    // Entrance sequence (Poster)
    if (posterRef.current) {
        tl.fromTo(posterRef.current, 
        { opacity: 0, x: -60, scale: 0.98 }, 
        { opacity: 1, x: 0, scale: 1, duration: 1.4 })
    }
    
    // Entrance sequence (Content Text)
    if (contentRef.current) {
      tl.fromTo(contentRef.current.children, 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, stagger: 0.1, duration: 1 }, "-=0.8")
    }

    // Scroll trigger for cards (Other Events)
    if (otherRef.current) {
      const cards = otherRef.current.querySelectorAll(".event-card")
      if(cards.length > 0) {
          gsap.fromTo(cards, 
            { opacity: 0, y: 60 },
            {
            scrollTrigger: {
              trigger: otherRef.current,
              start: "top 80%",
            },
            opacity: 1,
            y: 0,
            stagger: 0.2,
            duration: 1,
            ease: "power2.out"
          })
      }
    }

    return () => {
      // Cleanup
      tl.kill()
    }
  }, [activeEvent]) // Dependency array: jalankan ulang saat activeEvent berubah

  // 3. FILTERING: Ambil event selain yang sedang aktif untuk list di bawah
  const otherEventsList = ALL_EVENTS.filter(ev => ev.id !== activeEvent.id)

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-gold/30 pt-28 pb-40 px-6 md:px-12 lg:px-20 overflow-x-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] pointer-events-none z-50" />
      <div className="fixed -top-1/4 -right-1/4 w-[800px] h-[800px] bg-gold/5 blur-[150px] rounded-full pointer-events-none -z-10" />

      {/* Tambahkan key di sini agar React merender ulang div ini saat ID berubah (membantu animasi) */}
      <div key={activeEvent.id} className="max-w-7xl mx-auto mb-40">
        <div className="grid grid-cols-1 lg:grid-cols-[48%_52%] gap-12 lg:gap-20 items-start">
          
          {/* LEFT: POSTER COLUMN */}
          <div ref={posterRef} className="sticky top-28 opacity-0"> {/* Start with opacity 0 for GSAP */}
            <div className="relative w-full rounded-[2.5rem] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.6)] border border-white/5 ring-1 ring-white/10 bg-white/5">
              <Image
                src={activeEvent.image}
                alt="Event Poster"
                width={800}
                height={1200}
                className="w-full h-auto object-contain transition-transform duration-700 hover:scale-[1.02]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-10 left-10 flex flex-col gap-2">
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50">Special Performance</span>
                 </div>
              </div>
            </div>
          </div>

          {/* RIGHT: CONTENT COLUMN */}
          <div ref={contentRef} className="flex flex-col pt-4">
            <div className="flex items-center gap-4 mb-8">
              <Badge variant="secondary" className="px-4 py-1 uppercase text-[10px] tracking-widest font-black rounded-full shadow-lg shadow-gold/5 bg-gold text-black hover:bg-gold/80">
                On Stage
              </Badge>
              <div className="w-10 h-[1px] bg-white/10" />
              <span className="text-[10px] uppercase text-white/40 tracking-[0.3em] font-bold">Tuesday Nightlife</span>
            </div>

            {/* DYNAMIC TITLE */}
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tight leading-[0.9] mb-12 max-w-2xl">
              {activeEvent.title} <br />
              <span className="text-gold italic">{activeEvent.subtitle}</span>
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16 py-10 border-y border-white/5">
              <div className="space-y-4 group">
                <div className="flex items-center gap-3 text-white/30 mb-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-widest font-black group-hover:text-gold transition-colors">Date & Time</span>
                </div>
                <div>
                  <p className="text-2xl font-bold">{activeEvent.dateLong}</p>
                  <p className="text-sm text-white/50 flex items-center gap-2 mt-2 font-mono">
                    <Clock className="w-4 h-4" /> {activeEvent.time}
                  </p>
                </div>
              </div>

              <div className="space-y-4 group">
                <div className="flex items-center gap-3 text-white/30 mb-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-widest font-black group-hover:text-gold transition-colors">Venue</span>
                </div>
                <div>
                  <p className="text-2xl font-bold uppercase tracking-tight">{activeEvent.location}</p>
                  <Link href="https://maps.app.goo.gl/ksgAjCqKrawWsxvn6" className="flex items-center gap-2 mt-3 text-gold text-xs font-black uppercase tracking-widest hover:gap-4 transition-all">
                    See Location <Map className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mb-16">
              <p className="text-xl text-white/70 leading-relaxed font-light mb-10 max-w-xl italic border-l-2 border-gold/40 pl-8">
                {activeEvent.description}
              </p>
              <p className="text-base text-white/40 leading-relaxed max-w-xl">
                Get ready to dance the night away in a mesmerizing event. Don't forget to mark your calendars for this extraordinary musical journey!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <Button className="h-16 px-12 rounded-2xl bg-gold hover:bg-white text-black font-black uppercase tracking-widest transition-all duration-500 hover:scale-105 shadow-2xl shadow-gold/5 bg-[linear-gradient(45deg,#D4AF37,#E5D3B3)] border-none">
                Pesan Sekarang
              </Button>
              <Button variant="outline" className="h-16 px-12 rounded-2xl border-white/10 bg-transparent hover:bg-white/5 text-white font-bold uppercase tracking-widest transition-all">
                Hubungi Kami
              </Button>
            </div>

            <div className="mt-20 pt-10 border-t border-white/5 flex items-center justify-between flex-wrap gap-8">
               <div className="flex flex-col gap-4">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-black">Bagikan malam ini</span>
                  <div className="flex gap-4">
                    {[Instagram, Facebook, Twitter, Share2].map((Icon, i) => (
                      <Link key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all group">
                          <Icon className="w-4 h-4 transition-transform group-hover:scale-110" />
                      </Link>
                    ))}
                  </div>
               </div>
               <div className="flex items-center gap-3">
                  <div className="text-right">
                     <p className="text-xs font-black uppercase text-white/60">Tiket Terbatas</p>
                     <p className="text-xs text-white/30 uppercase tracking-widest">Segera Pesan</p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                     <ArrowRight className="w-5 h-5 text-gold" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION: OTHER SCHEDULES */}
      <section className="bg-white/5 py-32 relative overflow-hidden">
         {/* Decorative Blur */}
         <div className="absolute -bottom-1/2 left-0 w-[500px] h-[500px] bg-gold/10 blur-[120px] rounded-full pointer-events-none" />
         
         <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
               <div className="space-y-4">
                  <span className="text-gold text-[10px] font-black uppercase tracking-[0.5em]">Explore More</span>
                  <h2 className="text-5xl font-black uppercase leading-none tracking-tighter">JADWAL <br /><span className="text-white/40 italic">LAINNYA</span></h2>
               </div>
               <Link href="#" className="text-xs font-black uppercase tracking-widest text-white/60 hover:text-gold transition-colors pb-1 border-b border-white/10 hover:border-gold">
                  Lihat Semua Event
               </Link>
            </div>

            <div ref={otherRef} className="grid grid-cols-1 md:grid-cols-3 gap-12">
               {/* 4. MAPPING: Render daftar event yang tersisa (hasil filter) */}
               {otherEventsList.map((event) => (
                 <div 
                    key={event.id} 
                    onClick={() => handleEventChange(event)} // Trigger change saat diklik
                    className="event-card group cursor-pointer"
                 >
                    <div className="relative aspect-[3.5/4.5] rounded-[2.5rem] overflow-hidden mb-8 border border-white/5 transition-transform duration-700 group-hover:scale-[0.98]">
                       <Image
                         src={event.image}
                         alt={event.title}
                         fill
                         className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                       />
                       <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-transparent" />
                    </div>
                    <div className="px-4">
                       <div className="flex items-center gap-4 mb-4">
                          <span className="text-[10px] font-black uppercase tracking-widest text-gold">{event.dateShort}</span>
                          <div className="h-[1px] flex-1 bg-white/10" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-white/30">{event.city}</span>
                       </div>
                       <h3 className="text-xl font-black uppercase leading-tight group-hover:text-gold transition-colors">
                          {event.title}
                          {/* Opsional: Tampilkan subtitle jika ada */}
                          {event.subtitle && <span className="block text-white/50 text-sm mt-1">{event.subtitle}</span>}
                       </h3>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;700;800;900&display=swap');
        
        body {
          font-family: 'Manrope', sans-serif;
          background-color: #050505;
        }

        .text-gold {
          color: #D4AF37;
        }

        .bg-gold {
          background-color: #D4AF37;
        }

        .border-gold {
          border-color: #D4AF37;
        }
      `}</style>
    </main>
  )
}