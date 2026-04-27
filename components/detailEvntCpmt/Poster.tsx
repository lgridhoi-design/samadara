"use client"
import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import { getImagePath } from "../../lib/utils"

export default function Poster({ image, id }: any) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) {
      gsap.fromTo(ref.current,
        { opacity: 0, x: -60, scale: 0.98 },
        { opacity: 1, x: 0, scale: 1, duration: 1.4, ease: "power3.out" }
      )
    }
  }, [id])

  return (
    <div ref={ref} className="sticky top-28 opacity-0">
      <div className="relative w-full rounded-[2.5rem] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.6)] border border-white/5 ring-1 ring-white/10 bg-white/5">
        <Image
          src={getImagePath(image)}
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
  )
}
