"use client"

import React, { useMemo, useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { 
  Calendar, MapPin, X, ChevronLeft, ChevronRight
} from "lucide-react"
import { useBookingAnimations } from "./gsap"
import { getImagePath } from "@/lib/utils"
import { MAX_TABLES_PER_BOOKING } from "@/lib/config"
import { getBookingOccupancy } from "@/lib/actions"

import FlorPlant from "@/components/booking/FlorPlant"
import BookingConfirmationModal from "./detailBooking/detailBooking"

interface BookingClientProps {
  events: any[]
}

export default function BookingClient({ events: ALL_EVENTS }: BookingClientProps) {
  // --- State management ---
  const [selectedDate, setSelectedDate] = useState(ALL_EVENTS[0] || {})
  const [tableCount, setTableCount] = useState(0)
  const [occupiedCount, setOccupiedCount] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [particles, setParticles] = useState<Array<React.CSSProperties>>([])

  const leftColRef = useRef<HTMLDivElement>(null)
  const rightColRef = useRef<HTMLDivElement>(null)
  const sliderRef = useRef<HTMLDivElement>(null)

  const premiumFontImport = `
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,700&family=Playfair+Display:ital,wght@1,900&display=swap');
  `

  // --- GSAP Animations Hook ---
  useBookingAnimations(leftColRef, rightColRef, sliderRef, currentIndex, ALL_EVENTS.length)

  // --- Generate Particles on Client Side ---
  useEffect(() => {
    const newParticles = [...Array(20)].map(() => ({
      width: Math.random() * 3 + 1 + 'px',
      height: Math.random() * 3 + 1 + 'px',
      top: Math.random() * 100 + '%',
      left: Math.random() * 100 + '%',
      filter: 'blur(1px)',
      opacity: Math.random() * 0.5 + 0.1
    }))
    setParticles(newParticles)
  }, [])

  // --- Fetch Occupancy when Event Changes ---
  useEffect(() => {
    if (selectedDate?.id) {
       getBookingOccupancy(selectedDate.id).then(setOccupiedCount)
    }
  }, [selectedDate])

  // --- Logic ---
  const pricePerTable = selectedDate?.pricePerTable ?? 50000

  const totalMinCharge = useMemo(() =>
    tableCount * pricePerTable,
  [tableCount, pricePerTable])

  const handleTableCountChange = (count: number) => {
    const totalCapacity = selectedDate?.maxTablesPerBooking ?? MAX_TABLES_PER_BOOKING
    const remaining = Math.max(0, totalCapacity - occupiedCount)
    if (count < 0 || count > totalCapacity) return // Basic range check
    if (count > remaining && remaining >= 0) {
      // If user tries to select more than remaining, we can either cap it or ignore
      // Let's cap it or just rely on the UI button being disabled.
    }
    setTableCount(count)
  }

  const handlePaymentClick = () => {
    setIsModalOpen(true)
  }

  const handleConfirmPayment = () => {
    setIsModalOpen(false)
  }

  const goToSlide = (index: number) => {
    if (index < 0 || index >= ALL_EVENTS.length) return
    setCurrentIndex(index)
    setSelectedDate(ALL_EVENTS[index])
    setTableCount(0) // Reset table choice when event changes
  }

  const nextSlide = () => {
    const nextIndex = currentIndex === ALL_EVENTS.length - 1 ? 0 : currentIndex + 1
    goToSlide(nextIndex)
  }

  const prevSlide = () => {
    const prevIndex = currentIndex === 0 ? ALL_EVENTS.length - 1 : currentIndex - 1
    goToSlide(prevIndex)
  }

  if (!ALL_EVENTS.length) return <div className="min-h-screen pt-32 text-center">No events available for booking.</div>

  return (
    <main className="min-h-screen text-white pt-32 pb-20 px-6 md:px-12 relative overflow-x-clip">
      {/* 0. Base Background Layer */}
      <div className="fixed inset-0 bg-[#0a0a0a] -z-[100]" />

      {/* --- PREMIUM BACKGROUND ELEMENTS --- */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none z-50" />
      <div className="fixed -top-[10%] -left-[10%] w-[60%] h-[60%] bg-gold/5 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="fixed -bottom-[20%] -right-[10%] w-[70%] h-[70%] bg-purple-900/10 blur-[150px] rounded-full pointer-events-none -z-10" />
      
      <div className="fixed inset-0 pointer-events-none -z-5">
        {particles.map((style, i) => (
          <div key={i} className="absolute rounded-full bg-gold/20" style={style} />
        ))}
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 relative z-10">
        
        {/* CONFIRMATION MODAL */}
        <BookingConfirmationModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onConfirm={handleConfirmPayment}
          data={{
            outlet: "Samadara Space",
            date: `${selectedDate.dayLabel}, ${selectedDate.dateLabel} ${selectedDate.monthLabel}`,
            tableCount: tableCount,
            totalMinCharge: totalMinCharge,
            pricePerTable: pricePerTable,
            eventImage: selectedDate.mediaUrl,
            eventTitle: selectedDate.title,
            eventId: selectedDate.id
          }}
        />

        {/* LEFT COLUMN */}
        <div ref={leftColRef} className="space-y-12">
          
          <div className="grid grid-cols-1 gap-8">
            <div className="space-y-4">
              <style dangerouslySetInnerHTML={{ __html: premiumFontImport }} />
              <div className="flex flex-col md:flex-row md:items-end gap-3 mb-2 justify-center md:justify-start">
                <h2 className="text-5xl md:text-7xl font-normal text-center md:text-left tracking-tighter" style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}>
                  Samadara <span className="text-gold">Space</span>
                </h2>
                <div className="h-1 w-12 bg-gold/50 rounded-full mb-4 hidden md:block" />
              </div>
            </div>
          </div>

          <div className="space-y-12 flex flex-col items-center">
            <div className="w-full text-center space-y-3">
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">
                PILIH <span className="text-gold">EVENT</span>
              </h2>
            </div>
            
            <div className="relative group w-full max-w-[600px] px-4 mx-auto">
              {/* Event slider logic remains same... */}
              <div className="relative aspect-[3/4] rounded-[3rem] overflow-hidden bg-[#0a0a0a] border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.5)]">
                <div 
                  ref={sliderRef}
                  className="flex h-full"
                  style={{ width: `${ALL_EVENTS.length * 100}%`, willChange: 'transform' }}
                >
                  {ALL_EVENTS.map((item, index) => (
                    <div 
                      key={item.id}
                      className="relative h-full"
                      style={{ width: `${100 / ALL_EVENTS.length}%` }}
                    >
                      <div className="relative h-full w-full overflow-hidden bg-black">
                        <Image src={getImagePath(item.mediaUrl)} alt="" fill className="object-cover blur-3xl opacity-20 scale-150" />
                        <div className="relative h-full w-full p-8 z-10 flex items-center justify-center">
                           <Image 
                            src={getImagePath(item.mediaUrl)} 
                            alt={item.title} 
                            width={1000}
                            height={1500}
                            className="h-full w-auto object-contain rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
                            priority={index === 0}
                          />
                        </div>
                        <div className="absolute top-8 left-8 z-20">
                          <div className="bg-gold/90 backdrop-blur-xl px-5 py-3 rounded-[1.5rem] shadow-2xl rotate-[-3deg] border border-white/20">
                            <p className="text-[10px] font-black text-black leading-none uppercase mb-1">{item.dayLabel}</p>
                            <p className="text-2xl font-black text-black leading-none">{item.dateLabel}</p>
                          </div>
                        </div>
                        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
                          <Button 
                            className={`h-12 px-8 rounded-full font-black uppercase tracking-widest transition-all ${
                              selectedDate.id === item.id 
                              ? "bg-gold text-black shadow-[0_0_30px_rgba(212,175,55,0.4)] scale-110" 
                              : "bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-gold hover:text-black"
                            }`}
                            onClick={() => setSelectedDate(item)}
                          >
                            {selectedDate.id === item.id ? "TERPILIH" : "PILIH EVENT"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={prevSlide} className="absolute -left-12 md:-left-20 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full flex items-center justify-center transition-all border-2 z-30 group/btn border-gold/30 bg-[#0a0a0a] hover:bg-gold hover:text-black"><ChevronLeft className="w-6 h-6" /></button>
              <button onClick={nextSlide} className="absolute -right-12 md:-right-20 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full flex items-center justify-center transition-all border-2 z-30 group/btn border-gold/30 bg-[#0a0a0a] hover:bg-gold hover:text-black"><ChevronRight className="w-6 h-6" /></button>
            </div>
          </div>

          <FlorPlant 
            tableCount={tableCount}
            occupiedCount={occupiedCount}
            maxTablesPerBooking={selectedDate?.maxTablesPerBooking ?? MAX_TABLES_PER_BOOKING}
            onTableCountChange={handleTableCountChange}
            onConfirm={handlePaymentClick}
          />
        </div>

        {/* RIGHT COLUMN */}
        <div ref={rightColRef} className="relative">
          <div className="lg:sticky lg:top-32 bg-[#0c0c0c] border border-gold/20 rounded-[3rem] p-10 space-y-8 shadow-[0_0_50px_rgba(212,175,55,0.1)] backdrop-blur-xl">
            <h3 className="text-xl font-black uppercase italic tracking-tighter">PEMESANAN ANDA</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3"><MapPin className="w-5 h-5 text-gold shrink-0" /><span className="text-xs font-bold uppercase">Samadara Space</span></div>
              <div className="flex items-center gap-3"><Calendar className="w-5 h-5 text-gold shrink-0" /><span className="text-xs font-bold uppercase">{selectedDate.dayLabel}, {selectedDate.dateLabel} {selectedDate.monthLabel}</span></div>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/5">
              <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Pilihan Meja</p>
              {tableCount === 0 ? (
                <p className="text-xs text-white/20 italic">Belum ada meja yang dipilih...</p>
              ) : (
                <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5">
                  <div>
                    <p className="text-xs font-black text-gold">{tableCount} Meja</p>
                    <p className="text-[9px] text-white/40">@ Rp {pricePerTable.toLocaleString('id-ID')} / meja</p>
                  </div>
                  <button onClick={() => setTableCount(0)} className="text-white/20 hover:text-red-500">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="pt-8 border-t border-white/5 space-y-6">
              <div className="flex justify-between items-center bg-gold/5 p-4 rounded-2xl border border-gold/10">
                <span className="text-xs font-black uppercase text-gold/80">Total Payment</span>
                <p className="text-2xl font-black text-gold font-mono leading-none">IDR {totalMinCharge.toLocaleString()}</p>
              </div>
            </div>

            <Button 
              disabled={tableCount === 0}
              onClick={handlePaymentClick}
              className={`w-full h-16 rounded-2xl font-black uppercase tracking-widest transition-all ${tableCount > 0 ? "bg-gold text-black hover:bg-white" : "bg-white/10 text-white/20"}`}
            >
              PEMBAYARAN - IDR {totalMinCharge.toLocaleString()}
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
