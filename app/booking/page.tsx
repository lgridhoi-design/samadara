"use client"

import React, { useMemo, useState, useEffect, useRef } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Calendar, MapPin, X, Info, ChevronLeft, ChevronRight, Check
} from "lucide-react"

// 1. DATA CENTER: Kumpulkan semua data event di sini (Sync dengan detailEvent/page.tsx)
const ALL_EVENTS = [
  { 
    id: 1, 
    title: "BREAK THE NIGHT", 
    subtitle: "WITH UNA", 
    day: "SEL",
    date: "20 Jan",
    dateLong: "Selasa, 20 Jan 2026",
    time: "20:00 WIB",
    location: "Ambyar Superclub",
    city: "JAKARTA", 
    image: "/asset/WhatsApp-Image-2026-01-12-at-23.07.35.jpg"
  },
  { 
    id: 2, 
    title: "WTS FEAT. KEZIA", 
    subtitle: "SPECIAL PERFORMANCE",
    day: "RAB",
    date: "21 Jan",
    dateLong: "Rabu, 21 Jan 2026",
    time: "21:00 WIB",
    location: "Ambyar Superclub",
    city: "JAKARTA", 
    image: "/asset/WhatsApp-Image-2026-01-12-at-23.07.35.jpg"
  },
  { 
    id: 3, 
    title: "PENUH SESAK", 
    subtitle: "BARENG MELI3GP", 
    day: "KAM",
    date: "22 Jan",
    dateLong: "Kamis, 22 Jan 2026",
    time: "22:00 WIB",
    location: "Ambyar Lounge",
    city: "JAKARTA", 
    image: "/asset/WhatsApp-Image-2026-01-12-at-23.07.35.jpg"
  },
  { 
    id: 4, 
    title: "TOO HOT", 
    subtitle: "FOR TUESDAY", 
    day: "JUM",
    date: "23 Jan",
    dateLong: "Jumat, 23 Jan 2026",
    time: "20:00 WIB",
    location: "Ambyar Rooftop",
    city: "JAKARTA", 
    image: "/asset/WhatsApp-Image-2026-01-13-at-00.11.43.jpeg"
  },
]

const BRANDS = ["Helens Night Mart", "Ambyar Superclub", "Atlas Beach Club"]
const OUTLETS = ["HELEN'S NIGHT MART GADING SERPONG", "AMBYAR SUPERCLUB CIKINI", "ATLAS BEACH CLUB BALI"]

// Mock Data Meja
export const TABLES_DATA = [
  { id: "T1", name: "TABLE T1", pax: 6, price: 1000000, category: "T-Series" },
  { id: "T2", name: "TABLE T2", pax: 6, price: 1000000, category: "T-Series" },
  { id: "T3", name: "TABLE T3", pax: 6, price: 1000000, category: "T-Series" },
  { id: "T4", name: "TABLE T4", pax: 6, price: 1000000, category: "T-Series" },
  { id: "A1", name: "SOFA A1", pax: 6, price: 2500000, category: "Sofa" },
  { id: "A2", name: "SOFA A2", pax: 6, price: 2500000, category: "Sofa" },
  { id: "R1", name: "BAR R1", pax: 3, price: 500000, category: "Bar" },
]





import BookingConfirmationModal from "./detailBooking/detailBooking"

export default function BookingPage() {
  // State management
  const [selectedBrand, setSelectedBrand] = useState(BRANDS[0])
  const [selectedOutlet, setSelectedOutlet] = useState(OUTLETS[0])
  const [selectedDate, setSelectedDate] = useState(ALL_EVENTS[1]) // Default ke hari Rabu (id: 2)
  const [selectedTables, setSelectedTables] = useState<typeof TABLES_DATA>([])
  const [isModalOpen, setIsModalOpen] = useState(false)

  const leftColRef = useRef<HTMLDivElement>(null)
  const rightColRef = useRef<HTMLDivElement>(null)

  // Entrance Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left Column Stagger
      if (leftColRef.current) {
        gsap.from(leftColRef.current.children, {
          opacity: 0,
          y: 40,
          stagger: 0.2,
          duration: 1.2,
          ease: "power4.out",
          delay: 0.3
        })
      }

      // Right Column Reveal
      if (rightColRef.current) {
        gsap.from(rightColRef.current, {
          opacity: 0,
          x: 40,
          duration: 1.5,
          ease: "power3.out",
          delay: 0.8
        })
      }
    })

    return () => ctx.revert()
  }, [])
  const totalMinCharge = useMemo(() => 
    selectedTables.reduce((sum, table) => sum + table.price, 0), 
  [selectedTables])

  const handleTableClick = (table: typeof TABLES_DATA[0]) => {
    const isSelected = selectedTables.find(t => t.id === table.id)
    
    if (isSelected) {
      setSelectedTables(selectedTables.filter(t => t.id !== table.id))
    } else {
      if (selectedTables.length >= 3) {
        alert("Maksimal pemilihan adalah 3 meja")
        return
      }
      setSelectedTables([...selectedTables, table])
    }
  }

  const handlePaymentClick = () => {
    setIsModalOpen(true)
  }

  const handleConfirmPayment = () => {
    // Logic payment confirm
    alert("Proceeding to payment gateway...")
    setIsModalOpen(false)
  }

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12">
        
        {/* CONFIRMATION MODAL */}
        <BookingConfirmationModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onConfirm={handleConfirmPayment}
          data={{
            brand: selectedBrand,
            outlet: selectedOutlet,
            date: selectedDate.dateLong,
            tables: selectedTables,
            totalMinCharge: totalMinCharge,
            eventImage: selectedDate.image
          }}
        />
        {/* LEFT COLUMN */}
        <div ref={leftColRef} className="space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* SELECT BRAND */}
            <div className="space-y-4">
              <h2 className="text-4xl font-black uppercase tracking-tighter">PILIH BRAND</h2>
              <div className="relative group">
                <select 
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-6 py-4 text-xs font-bold appearance-none cursor-pointer focus:border-gold outline-none transition-all"
                >
                  {BRANDS.map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-white/20">
                   <ChevronRight className="w-4 h-4 rotate-90" />
                </div>
              </div>
            </div>

            {/* SELECT OUTLET */}
            <div className="space-y-4">
              <h2 className="text-4xl font-black uppercase tracking-tighter">PILIH OUTLET</h2>
              <div className="relative group">
                <select 
                  value={selectedOutlet}
                  onChange={(e) => setSelectedOutlet(e.target.value)}
                  className="w-full bg-[#111111] border border-white/10 rounded-xl px-6 py-4 text-xs font-bold appearance-none cursor-pointer focus:border-gold outline-none transition-all"
                >
                  {OUTLETS.map(outlet => (
                    <option key={outlet} value={outlet}>{outlet}</option>
                  ))}
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-white/20">
                   <ChevronRight className="w-4 h-4 rotate-90" />
                </div>
              </div>
            </div>
          </div>

          {/* REDESIGNED DATE SELECTION */}
          <div className="space-y-6">
            <h2 className="text-4xl font-black uppercase tracking-tighter">PILIH TANGGAL</h2>
            
            <div className="relative flex items-center">
              {/* Left Arrow */}
              <button className="absolute -left-12 z-10 w-8 h-8 rounded-full bg-gold flex items-center justify-center transition-all hover:scale-110 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                <ChevronLeft className="w-4 h-4 text-black stroke-[3]" />
              </button>

              <div className="flex gap-4 overflow-x-auto no-scrollbar py-2 px-1 w-full">
                {ALL_EVENTS.map((item) => (
                  <div 
                    key={item.id}
                    onClick={() => setSelectedDate(item)}
                    className={`min-w-[280px] relative p-6 rounded-2xl border-2 cursor-pointer transition-all overflow-hidden flex items-center gap-5 ${
                      selectedDate.id === item.id ? "bg-gold/5 border-gold shadow-[0_0_20px_rgba(212,175,55,0.1)]" : "bg-white/5 border-white/5 grayscale opacity-60 hover:grayscale-0 hover:opacity-100"
                    }`}
                  >
                    {/* Event Image Mini */}
                    <div className="w-14 h-14 rounded-xl overflow-hidden relative shrink-0">
                      <Image 
                        src={item.image} 
                        alt={item.title} 
                        fill 
                        className="object-cover"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-black uppercase ${selectedDate.id === item.id ? "text-gold" : "text-white/60"}`}>
                          {item.day}, {item.date}
                        </span>
                        {selectedDate.id === item.id && <div className="w-1 h-1 rounded-full bg-gold" />}
                      </div>
                      <p className="text-[10px] font-bold uppercase tracking-tight leading-tight">
                        {item.title} 
                        <br />
                        <span className="text-white/40 text-[9px] font-normal">{item.location}</span>
                      </p>
                    </div>

                    {/* Checkmark for Selected */}
                    {selectedDate.id === item.id && (
                      <div className="absolute top-3 right-3">
                         <div className="w-5 h-5 rounded-full bg-gold flex items-center justify-center">
                            <Check className="w-3 h-3 text-black font-black" />
                         </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Right Arrow */}
              <button className="absolute -right-12 z-10 w-8 h-8 rounded-full bg-gold flex items-center justify-center transition-all hover:scale-110 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                <ChevronRight className="w-4 h-4 text-black stroke-[3]" />
              </button>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-4xl font-black uppercase tracking-tighter">PILIH TEMPAT PILIHAN ANDA</h2>
            <p className="text-white/40 text-sm -mt-4">Anda dapat memilih hingga 3 meja table(s) dalam satu pemesanan</p>
            
            <button className="px-8 py-3 rounded-full border border-gold text-gold text-[10px] font-black uppercase hover:bg-gold hover:text-black transition-all">
              HNM Ground Floor
            </button>
            
            {/* Legend Area */}
            <div className="flex gap-8 items-center justify-center pt-2">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-[#40C18E]/60 border border-[#40C18E]" />
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Tersedia</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-[#FF4B4B]/60 border border-[#FF4B4B]" />
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Kosong</span>
              </div>
            </div>

            {/* INTERACTIVE FLOOR PLAN (SIMPLIFIED) */}
            <div className="relative bg-[#0a0a0a] border border-white/5 rounded-[3rem] p-12 min-h-[500px] flex flex-col items-center justify-center gap-12 overflow-hidden shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]">
               {/* Background Glow */}
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-purple-500/5 blur-[100px]" />
               
               {/* Stage Area */}
               <div className="w-64 h-14 bg-white/5 border-x border-b border-white/10 rounded-b-2xl flex items-center justify-center mb-10">
                  <span className="text-[10px] font-black tracking-[0.6em] text-white/10 uppercase">Stage / Screen</span>
               </div>

               {/* T-Series Grid (Middle Area) */}
               <div className="grid grid-cols-4 gap-4">
                  {TABLES_DATA.filter(t => t.category === "T-Series").map((table) => (
                    <button
                      key={table.id}
                      onClick={() => handleTableClick(table)}
                      className={`w-16 h-16 rounded-lg border-2 flex flex-col items-center justify-center transition-all ${
                        selectedTables.find(t => t.id === table.id)
                        ? "bg-gold border-gold text-black shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-110"
                        : "border-purple-500/40 text-purple-200 hover:border-purple-400"
                      }`}
                    >
                      <span className="text-[10px] font-black">{table.id}</span>
                      <span className="text-[8px] opacity-60">{table.pax}P</span>
                    </button>
                  ))}
               </div>

               {/* Sofa/A-Series (Bottom Area) */}
               <div className="flex gap-6 mt-8">
                  {TABLES_DATA.filter(t => t.category === "Sofa").map((table) => (
                    <button
                      key={table.id}
                      onClick={() => handleTableClick(table)}
                      className={`w-24 h-16 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${
                        selectedTables.find(t => t.id === table.id)
                        ? "bg-gold border-gold text-black shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                        : "border-blue-500/40 text-blue-200 hover:border-blue-400"
                      }`}
                    >
                      <span className="text-xs font-black">{table.id}</span>
                      <span className="text-[9px] opacity-60">SOFA {table.pax} PAX</span>
                    </button>
                  ))}
               </div>


            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SUMMARY */}
        <div ref={rightColRef} className="h-fit lg:sticky lg:top-28">
          <div className="bg-[#111111] border border-gold/20 rounded-[2.5rem] p-8 space-y-8 shadow-2xl relative overflow-hidden">
            {/* Dekorasi kartu */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl -z-10" />

            <div className="space-y-2">
              <h3 className="text-xl font-black uppercase italic tracking-tighter">PEMESANAN ANDA</h3>
              <div className="h-1 w-12 bg-gold rounded-full" />
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0" />
                <span className="text-xs font-bold leading-tight uppercase">Helen's Night Mart Gading Serpong</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gold shrink-0" />
                <span className="text-xs font-bold uppercase">{selectedDate.day}, {selectedDate.date} 2026</span>
              </div>
            </div>

            {/* SELECTED TABLES LIST */}
            <div className="space-y-4 pt-6 border-t border-white/5">
              <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Informasi Pilihan Tempat</p>
              
              {selectedTables.length === 0 ? (
                <p className="text-xs text-white/20 italic">Belum ada meja yang dipilih...</p>
              ) : (
                <div className="space-y-3">
                  {selectedTables.map((table) => (
                    <div key={table.id} className="flex justify-between items-center group bg-white/5 p-3 rounded-xl border border-white/5">
                      <div>
                        <p className="text-xs font-black text-gold">{table.name}</p>
                        <p className="text-[9px] text-white/40">{table.pax} People • Min. Charge Rp {table.price.toLocaleString()}</p>
                      </div>
                      <button onClick={() => handleTableClick(table)} className="text-white/20 hover:text-red-500 transition-colors">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* CALCULATION */}
            <div className="pt-6 border-t border-white/5 space-y-4">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase text-white/40">
                <span>Total Minimum Charge</span>
                <span className="text-white font-mono">IDR {totalMinCharge.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-xs font-black uppercase">Total Down Payment</span>
                <div className="text-right">
                  <p className="text-lg font-black text-gold font-mono leading-none">IDR {totalMinCharge.toLocaleString()}</p>
                  <p className="text-[9px] text-white/30 mt-1 uppercase italic">*Bayar Sekarang</p>
                </div>
              </div>
            </div>

            <Button 
              disabled={selectedTables.length === 0}
              onClick={handlePaymentClick}
              className={`w-full h-16 rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl shadow-gold/10 ${
                selectedTables.length > 0 
                ? "bg-gold hover:bg-white text-black" 
                : "bg-white/10 text-white/20 cursor-not-allowed"
              }`}
            >
              PEMBAYARAN - IDR {totalMinCharge.toLocaleString()}
            </Button>

            <div className="flex items-center gap-2 justify-center pt-2">
               <Info className="w-3 h-3 text-white/20" />
               <span className="text-[9px] text-white/20 uppercase font-bold">Kebijakan pembatalan berlaku</span>
            </div>
          </div>
        </div>
      </div>
  )
}
