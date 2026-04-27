"use client"

import React, { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Send, User, Phone, Mail, FileText, Clock, Calendar, MapPin } from "lucide-react"
import { getImagePath } from "@/lib/utils"
import { createBooking } from "@/lib/actions"
import { useSession } from "next-auth/react"


export default function FromlengkapPembayaran() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [bookingData, setBookingData] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    note: "",
    arrivalTime: "20:00"
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  // 1. Load data from localStorage
  useEffect(() => {
    try {
      const savedData = localStorage.getItem("pendingBooking")
      if (savedData) {
        setBookingData(JSON.parse(savedData))
      } else {
        router.push("/booking")
      }
    } catch (error) {
      console.error("Booking error:", error)
      router.push("/booking")
    }
  }, [router])

  // 2. Handle Session & Profile Completion Gate
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push(`/login?from=/booking/FromlengkapPembayaran`)
    } else if (status === "authenticated") {
      const user = session?.user as any
      
      // Auto-fill form
      setFormData(prev => ({
        ...prev,
        name: prev.name || user?.name || "",
        email: prev.email || user?.email || "",
        phone: prev.phone || user?.phoneNumber || ""
      }))

      // Gate for profile completion
      if (!user?.isProfileComplete) {
        router.push(`/complete-profile?from=/booking/FromlengkapPembayaran`)
      }
    }
  }, [status, session, router])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // 1. Simpan booking ke DB via server action
      const booking = await createBooking({
        customerName: formData.name,
        customerPhone: formData.phone,
        customerEmail: formData.email,
        notes: formData.note,
        arrivalTime: formData.arrivalTime,
        eventId: bookingData.eventId,
        totalAmount: bookingData.totalMinCharge,
        tableCount: bookingData.tableCount,
      })

      // 2. Minta Snap Token dari API
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId: booking.id }),
      })

      const { token, error } = await res.json()

      if (!res.ok || !token) {
        throw new Error(error ?? "Gagal mendapatkan token pembayaran")
      }

      // 3. Clear localStorage sebelum buka Snap
      localStorage.removeItem("pendingBooking")

      // 4. Buka Midtrans Snap popup
      if (typeof window !== "undefined" && window.snap) {
        window.snap.pay(token, {
          onSuccess: (result: any) => {
            router.push(`/booking/success?order_id=${result.order_id}`)
          },
          onPending: (result: any) => {
            router.push(`/booking/pending?order_id=${result.order_id}`)
          },
          onError: () => {
            alert("Pembayaran gagal.")
          },
        })
      } else {
        alert("Midtrans belum siap. Refresh halaman.")
      }
    } catch (error: any) {
      console.error("Booking error:", error)
      alert(error?.message ?? "Terjadi kesalahan. Silakan coba lagi.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (status === "loading" || !bookingData) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-gold/20 border-t-gold rounded-full animate-spin" />
        <p className="text-gold/50 text-xs uppercase tracking-widest animate-pulse">Initializing Checkout...</p>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-20 px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
      <div className="fixed -top-[10%] -left-[10%] w-[60%] h-[60%] bg-gold/5 blur-[120px] rounded-full -z-10" />
      <div className="fixed -bottom-[20%] -right-[10%] w-[70%] h-[70%] bg-purple-900/10 blur-[150px] rounded-full -z-10" />

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-12 relative z-10">
        
        <div className="space-y-10">
          {/* Header */}
          <div className="flex items-center gap-6">
            <button 
              onClick={() => router.back()}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="space-y-1">
              <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">DATA <span className="text-gold">PEMESAN</span></h1>
              <p className="text-white/40 text-xs uppercase tracking-[0.3em]">Complete your reservation details</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8 bg-white/5 border border-white/10 p-8 md:p-10 rounded-[2.5rem] backdrop-blur-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Name */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] flex items-center gap-2">
                  <User className="w-3 h-3 text-gold" /> Nama Lengkap
                </label>
                <input 
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Masukkan nama sesuai KTP"
                  className="w-full bg-white/5 border border-white/10 h-14 px-6 rounded-2xl focus:border-gold/50 focus:outline-none transition-all placeholder:text-white/10 text-sm font-bold"
                />
              </div>

              {/* Phone */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Phone className="w-3 h-3 text-gold" /> Nomor WhatsApp
                </label>
                <input 
                  required
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Contoh: 081234567890"
                  className="w-full bg-white/5 border border-white/10 h-14 px-6 rounded-2xl focus:border-gold/50 focus:outline-none transition-all placeholder:text-white/10 text-sm font-bold"
                />
              </div>

              {/* Email */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Mail className="w-3 h-3 text-gold" /> Alamat Email
                </label>
                <input 
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className="w-full bg-white/5 border border-white/10 h-14 px-6 rounded-2xl focus:border-gold/50 focus:outline-none transition-all placeholder:text-white/10 text-sm font-bold"
                />
              </div>

              {/* Arrival Time */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Clock className="w-3 h-3 text-gold" /> Waktu Kedatangan
                </label>
                <select 
                  name="arrivalTime"
                  value={formData.arrivalTime}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 h-14 px-6 rounded-2xl focus:border-gold/50 focus:outline-none transition-all text-sm font-bold appearance-none cursor-pointer"
                >
                  <option value="19:00" className="bg-[#1a1a1a]">19:00 WIB</option>
                  <option value="20:00" className="bg-[#1a1a1a]">20:00 WIB</option>
                  <option value="21:00" className="bg-[#1a1a1a]">21:00 WIB</option>
                  <option value="22:00" className="bg-[#1a1a1a]">22:00 WIB</option>
                </select>
              </div>
            </div>

            {/* Note */}
            <div className="space-y-3">
              <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] flex items-center gap-2">
                <FileText className="w-3 h-3 text-gold" /> Catatan Khusus (Opsional)
              </label>
              <textarea 
                name="note"
                value={formData.note}
                onChange={handleInputChange}
                rows={4}
                placeholder="Misal: Request area tenang, sedang merayakan ulang tahun, dll."
                className="w-full bg-white/5 border border-white/10 p-6 rounded-[1.5rem] focus:border-gold/50 focus:outline-none transition-all placeholder:text-white/10 text-sm font-bold resize-none"
              />
            </div>

            <Button 
              type="submit"
              disabled={isSubmitting}
              className="w-full h-16 rounded-full bg-gold hover:bg-white text-black font-black uppercase tracking-widest transition-all shadow-xl shadow-gold/10 flex items-center justify-center gap-3"
            >
              {isSubmitting ? "MEMPROSES..." : "PEMBAYARAN"}
            </Button>
          </form>
        </div>

        {/* Sidebar Summary */}
        <div className="space-y-8">
           <div className="bg-[#0c0c0c] border border-gold/20 rounded-[2.5rem] p-8 space-y-8 backdrop-blur-xl">
              <div className="space-y-2">
                <h3 className="text-lg font-black uppercase tracking-tighter italic">RINGKASAN PESANAN</h3>
                <div className="h-1 w-12 bg-gold" />
              </div>

              <div className="space-y-6">
                {/* Event Info */}
                <div className="space-y-4">
                  <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/5">
                    <Image src={getImagePath(bookingData.eventImage)} alt="Event" fill className="object-cover" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-black text-gold uppercase underline underline-offset-4">{bookingData.eventTitle || "SPECIAL EVENT"}</p>
                    <div className="flex items-center gap-2 text-[10px] text-white/60 font-bold">
                      <Calendar className="w-3 h-3" /> {bookingData.date}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-white/60 font-bold">
                      <MapPin className="w-3 h-3" /> Samadara Space
                    </div>
                  </div>
                </div>

                {/* Table Count Summary */}
                <div className="space-y-3 pt-6 border-t border-white/5">
                  <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Detail Meja</p>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-white/80">Jumlah Meja</span>
                      <span className="font-mono text-gold">{bookingData.tableCount} Meja</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-white/80">Harga / Meja</span>
                      <span className="font-mono text-gold">Rp {(bookingData.pricePerTable ?? 50000).toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                </div>

                {/* Total */}
                <div className="pt-6 border-t border-white/5 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase text-white/40">Total Amount</span>
                    <span className="text-xl font-black text-gold font-mono">IDR {bookingData.totalMinCharge.toLocaleString()}</span>
                  </div>
                  <div className="bg-gold/5 p-4 rounded-xl border border-gold/10">
                    <p className="text-[8px] text-white/40 uppercase tracking-widest leading-relaxed">
                      *Minimum charge akan dikonversi menjadi saldo belanja saat Anda datang.
                    </p>
                  </div>
                </div>
              </div>
           </div>
        </div>

      </div>
    </main>
  )
}
