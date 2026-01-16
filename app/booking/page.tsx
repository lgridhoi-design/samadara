"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence, Variants } from "framer-motion"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronRight, Camera, Users, Clock, ArrowLeft, CheckCircle2 } from "lucide-react"

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.8, ease: [0.215, 0.61, 0.355, 1] },
  }),
}

const LivingBackground = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: (e.clientX / window.innerWidth) - 0.5, y: (e.clientY / window.innerHeight) - 0.5 })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <motion.div 
        animate={{ x: mousePos.x * 60, y: mousePos.y * 60 }}
        className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#C5A059]/10 blur-[150px] rounded-full"
      />
      <motion.div 
        animate={{ x: mousePos.x * -40, y: mousePos.y * -40 }}
        className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#C5A059]/5 blur-[120px] rounded-full"
      />
    </div>
  )
}

export default function BookingPage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [selectedPackage, setSelectedPackage] = useState<string | null>("Basic")
  const [isSent, setIsSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const timeSlots = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1800))
    setLoading(false)
    setIsSent(true)
  }

  return (
    <div className="min-h-screen bg-[#020202] text-white font-sans antialiased selection:bg-[#C5A059]/30 relative overflow-hidden">
      <LivingBackground />
      <div className="fixed inset-0 pointer-events-none z-[60] opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Navbar Minimalis */}
      <nav className="px-6 py-6 flex justify-between items-center fixed top-0 w-full z-[70] backdrop-blur-sm bg-black/20">
        <Button 
          variant="ghost" 
          className="text-[10px] uppercase tracking-[0.3em] text-white/50 hover:text-[#C5A059] transition-colors"
          onClick={() => window.location.href = '/'}
        >
          <ArrowLeft className="mr-2" size={14} /> Back to Home
        </Button>
      </nav>

      <main className="max-w-6xl mx-auto pt-32 pb-20 px-6 relative z-10">
        <header className="mb-20 text-center">
          <motion.div custom={0} initial="hidden" animate="visible" variants={fadeUp}>
            <span className="inline-block px-4 py-1.5 border border-[#C5A059]/20 rounded-full text-[10px] uppercase tracking-[0.3em] text-[#C5A059] mb-8 bg-[#C5A059]/5 backdrop-blur-md">
              Reservation
            </span>
            <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-serif italic leading-none tracking-tighter mb-4 text-[#C5A059]">
              Book Your Experience
            </h1>
            <p className="text-white/40 text-xs uppercase tracking-[0.4em] font-light">Samadara Slow Bar Malang</p>
          </motion.div>
        </header>

        <AnimatePresence mode="wait">
          {!isSent ? (
            <motion.div 
              key="booking-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-16"
            >
              
              {/* Sisi Kiri: Pilihan Paket & Form */}
              <div className="lg:col-span-7 space-y-16">
                
                {/* Step 1: Pilih Paket */}
                <section>
                  <h2 className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] mb-8 font-bold flex items-center gap-4">
                    <span className="w-8 h-[1px] bg-[#C5A059]/30"></span>
                    01. Select Session
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { name: "Basic", price: "80k", desc: "15 Mins · 1 Print", icon: <Camera size={18}/> },
                      { name: "Group", price: "120k", desc: "25 Mins · 2 Prints", icon: <Users size={18}/> }
                    ].map((pkg) => (
                      <motion.div
                        key={pkg.name}
                        whileHover={{ y: -5 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedPackage(pkg.name)}
                        className={`cursor-pointer transition-all duration-500 border rounded-2xl overflow-hidden ${
                          selectedPackage === pkg.name 
                          ? "bg-[#C5A059]/10 border-[#C5A059] shadow-[0_0_30px_rgba(197,160,89,0.1)]" 
                          : "bg-white/[0.02] border-white/10 hover:border-white/20"
                        }`}
                      >
                        <div className="p-8">
                          <div className="flex justify-between items-start mb-6">
                            <div className={`p-3 rounded-xl ${selectedPackage === pkg.name ? "bg-[#C5A059] text-black" : "bg-white/5 text-[#C5A059]"}`}>
                              {pkg.icon}
                            </div>
                            <span className="text-2xl font-light tracking-tight">Rp {pkg.price}</span>
                          </div>
                          <h3 className="text-lg font-medium mb-1">{pkg.name}</h3>
                          <p className="text-xs text-white/30 uppercase tracking-widest">{pkg.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </section>

                {/* Step 2: Informasi Kontak */}
                <section>
                  <h2 className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] mb-8 font-bold flex items-center gap-4">
                    <span className="w-8 h-[1px] bg-[#C5A059]/30"></span>
                    02. Your Information
                  </h2>
                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                    <div className="relative z-0 w-full group">
                      <input type="text" name="name" required className="block py-4 px-0 w-full text-lg text-white bg-transparent border-0 border-b border-white/10 appearance-none focus:outline-none focus:ring-0 focus:border-[#C5A059] peer transition-all duration-500" placeholder=" " />
                      <label className="peer-focus:font-medium absolute text-sm text-white/30 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#C5A059] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-8 uppercase tracking-[0.2em]">Full Name</label>
                    </div>
                    <div className="relative z-0 w-full group">
                      <input type="tel" name="whatsapp" required className="block py-4 px-0 w-full text-lg text-white bg-transparent border-0 border-b border-white/10 appearance-none focus:outline-none focus:ring-0 focus:border-[#C5A059] peer transition-all duration-500" placeholder=" " />
                      <label className="peer-focus:font-medium absolute text-sm text-white/30 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#C5A059] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-8 uppercase tracking-[0.2em]">WhatsApp Number</label>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={loading || !selectedSlot}
                      className="md:col-span-2 relative mt-10 inline-flex items-center justify-center px-12 py-5 overflow-hidden font-medium transition-all bg-[#C5A059] rounded-xl group disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <span className="absolute inset-0 border-0 group-hover:border-[40px] ease-linear duration-100 transition-all border-black/10 rounded-xl"></span>
                      <span className="relative w-full text-black text-[12px] uppercase tracking-[0.3em] font-bold">
                        {loading ? "Processing..." : "Confirm Reservation"}
                      </span>
                    </button>
                  </form>
                </section>
              </div>

              {/* Sisi Kanan: Kalender & Waktu */}
              <div className="lg:col-span-5">
                <div className="sticky top-32 space-y-8 bg-white/[0.03] border border-white/10 p-8 rounded-3xl backdrop-blur-xl shadow-2xl overflow-hidden relative group">
                  <div className="absolute top-0 right-0 p-8 opacity-[0.05] pointer-events-none">
                    <Clock size={120} className="text-[#C5A059]" />
                  </div>
                  
                  <h2 className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] mb-4 font-bold flex items-center gap-3">
                    <Clock size={14}/> 03. Schedule
                  </h2>
                  
                  <div className="custom-calendar dark">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      className="rounded-2xl border-white/5 bg-transparent p-4"
                    />
                  </div>

                  <div className="mt-8">
                    <h3 className="text-[10px] uppercase tracking-[0.4em] text-white/30 mb-6 font-medium">Select Time Slot</h3>
                    <div className="grid grid-cols-4 gap-3">
                      {timeSlots.map((slot) => (
                        <motion.button
                          key={slot}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className={`py-3 text-[11px] rounded-lg border transition-all duration-300 ${
                            selectedSlot === slot 
                            ? "bg-[#C5A059] border-[#C5A059] text-black font-bold shadow-[0_0_20px_rgba(197,160,89,0.2)]" 
                            : "bg-white/5 border-white/5 text-white/50 hover:border-white/20 hover:text-white"
                          }`}
                          onClick={() => setSelectedSlot(slot)}
                        >
                          {slot}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto h-[500px] flex flex-col items-center justify-center text-center space-y-8 border border-[#C5A059]/20 rounded-3xl bg-[#C5A059]/5 backdrop-blur-xl relative overflow-hidden"
            >
              <div className="absolute top-[-20%] right-[-10%] w-60 h-60 bg-[#C5A059]/20 blur-[100px] rounded-full" />
              <CheckCircle2 size={80} className="text-[#C5A059] animate-pulse" />
              <div className="space-y-4">
                <h3 className="text-4xl font-serif italic text-[#C5A059]">Reservation Successful</h3>
                <p className="text-white/40 text-sm tracking-widest uppercase">We'll contact you shortly via WhatsApp</p>
              </div>
              <button 
                onClick={() => setIsSent(false)} 
                className="px-8 py-3 bg-[#C5A059]/10 border border-[#C5A059]/20 rounded-full text-[10px] tracking-widest uppercase hover:bg-[#C5A059]/20 transition-all"
              >
                Back to booking
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      <footer className="py-20 text-center border-t border-white/5 mt-20 relative z-10">
        <p className="text-[10px] uppercase tracking-[0.5em] text-white/20">© 2026 Samadara Slow Bar Malang</p>
      </footer>

      <style jsx global>{`
        .custom-calendar .rdp {
          --rdp-cell-size: 40px;
          --rdp-accent-color: #C5A059;
          --rdp-background-color: rgba(197, 160, 89, 0.1);
          margin: 0;
        }
        .custom-calendar .rdp-day_selected {
          background-color: var(--rdp-accent-color) !important;
          color: black !important;
          font-weight: bold;
        }
        .custom-calendar .rdp-button:hover:not([disabled]):not(.rdp-day_selected) {
          background-color: rgba(255, 255, 255, 0.05);
        }
        .custom-calendar .rdp-head_cell {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: rgba(255, 255, 255, 0.3);
          font-weight: 500;
        }
        .custom-calendar .rdp-month {
          color: white;
        }
      `}</style>
    </div>
  )
}
