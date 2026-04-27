"use client"
import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { getImagePath } from "../../lib/utils"

gsap.registerPlugin(ScrollTrigger)

export default function OtherEvents({ events, onChange }: any) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) {
      const cards = ref.current.querySelectorAll(".event-card")
      if (cards.length > 0) {
        gsap.fromTo(cards,
          { opacity: 0, y: 60 },
          {
            scrollTrigger: {
              trigger: ref.current,
              start: "top 80%",
            },
            opacity: 1,
            y: 0,
            stagger: 0.2,
            duration: 1,
            ease: "power2.out"
          }
        )
      }
    }
    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill())
    }
  }, [])

  return (
    <section className="bg-white/5 py-16 md:py-32 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute -bottom-1/2 left-0 w-[500px] h-[500px] bg-gold/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-12 md:mb-20">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl text-yellow-500 font-black uppercase leading-none tracking-tighter">JADWAL <br /><span className="text-white/40 italic">LAINNYA</span></h2>
          </div>
          <Link href="#" className="text-[10px] md:text-xs font-black uppercase tracking-widest text-white/60 hover:text-gold transition-colors pb-1 border-b border-white/10 hover:border-gold w-fit">
            Lihat Semua Event
          </Link>
        </div>

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-12">
          {events.map((event: any) => (
            <div
              key={event.id}
              onClick={() => onChange(event)}
              className="event-card group cursor-pointer"
            >
              <div className="relative aspect-[3.5/4.5] rounded-3xl md:rounded-[2.5rem] overflow-hidden mb-6 md:mb-8 border border-white/5 transition-transform duration-700 group-hover:scale-[0.98]">
                <Image
                  src={getImagePath(event.image)}
                  alt={event.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-transparent" />
              </div>
              <div className="px-2 md:px-4">
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-3 md:mb-4">
                  <span className="text-xs md:text-[10px] font-black uppercase tracking-widest text-gold">{event.dateShort}</span>
                  <div className="hidden md:block h-[1px] flex-1 bg-white/10" />
                  <span className="text-xs md:text-[10px] font-black uppercase tracking-widest text-white/30">{event.city}</span>
                </div>
                <h3 className="text-base md:text-xl font-black uppercase leading-tight group-hover:text-gold transition-colors line-clamp-2">
                  {event.title}
                  {event.subtitle && <span className="hidden md:block text-white/50 text-sm mt-1">{event.subtitle}</span>}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
