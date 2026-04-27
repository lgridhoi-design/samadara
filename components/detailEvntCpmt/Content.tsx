"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, Share2, Instagram, Facebook, Twitter, Map } from "lucide-react"
import Link from "next/link"

export default function Content({ event }: any) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) {
      gsap.fromTo(ref.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 1, ease: "power3.out" }
      )
    }
  }, [event.id])

  return (
    <div ref={ref} className="flex flex-col pt-4">
      <div className="flex items-center gap-4 mb-8">
        <Badge variant="secondary" className="px-4 py-1 uppercase text-[10px] tracking-widest font-black rounded-full shadow-lg shadow-gold/5 bg-gold text-black hover:bg-gold/80">
          On Stage
        </Badge>
        <div className="w-10 h-[1px] bg-white/10" />
        <span className="text-[10px] uppercase text-white/40 tracking-[0.3em] font-bold">Tuesday Nightlife</span>
      </div>

      <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tight leading-[0.9] mb-12 max-w-2xl">
        {event.title} <br />
        <span className="text-gold italic">{event.subtitle}</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16 py-10 border-y border-white/5">
        <div className="space-y-4 group">
          <div className="flex items-center gap-3 text-white/30 mb-2">
            <Calendar className="w-4 h-4" />
            <span className="text-[10px] uppercase tracking-widest font-black group-hover:text-gold transition-colors">Date & Time</span>
          </div>
          <div>
            <p className="text-2xl font-bold">{event.dateLong}</p>
            <p className="text-sm text-white/50 flex items-center gap-2 mt-2 font-mono">
              <Clock className="w-4 h-4" /> {event.time}
            </p>
          </div>
        </div>

        <div className="space-y-4 group">
          <div className="flex items-center gap-3 text-white/30 mb-2">
            <MapPin className="w-4 h-4" />
            <span className="text-[10px] uppercase tracking-widest font-black group-hover:text-gold transition-colors">Venue</span>
          </div>
          <div>
            <p className="text-2xl font-bold uppercase tracking-tight">{event.location}</p>
            <Link href="https://maps.app.goo.gl/ksgAjCqKrawWsxvn6" className="flex items-center gap-2 mt-3 text-gold text-xs font-black uppercase tracking-widest hover:gap-4 transition-all">
              See Location <Map className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mb-16">
        <p className="text-xl text-white/70 leading-relaxed font-light mb-10 max-w-xl italic border-l-2 border-gold/40 pl-8">
          {event.description}
        </p>
        <p className="text-base text-white/40 leading-relaxed max-w-xl">
          Get ready to dance the night away in a mesmerizing event. Don't forget to mark your calendars for this extraordinary musical journey!
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 items-start">
        <Button asChild className="h-16 px-12 rounded-2xl bg-gold hover:bg-white text-black font-black uppercase tracking-widest transition-all duration-500 hover:scale-105 shadow-2xl shadow-gold/5 bg-[linear-gradient(45deg,#D4AF37,#E5D3B3)] border-none">
          <Link href="/booking">Pesan Sekarang</Link>
        </Button>
        <Button asChild variant="outline" className="h-16 px-12 rounded-2xl border-white/10 bg-transparent hover:bg-white/5 text-white font-bold uppercase tracking-widest transition-all">
          <Link href="/contact">Hubungi Kami</Link>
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
      </div>
    </div>
  )
}
