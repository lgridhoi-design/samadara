"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import { Link, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"


interface TableData {
  id: string
  name: string
  pax: number
  price: number
  category: string
}

interface BookingConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  data: {
      brand: string
      outlet: string
      date: string
      tables: TableData[]
      totalMinCharge: number
    eventImage: string
}
}

export default function BookingConfirmationModal({ 
    isOpen, 
    onClose, 
    onConfirm, 
    data 
}: BookingConfirmationModalProps) {
  const router = useRouter();
  const [shouldRender, setShouldRender] = useState(isOpen)
  const backdropRef = useRef<HTMLDivElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  const contentItemsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true)
    } else if (shouldRender) {
      // Hide animation before unmounting
      const tl = gsap.timeline({
        onComplete: () => setShouldRender(false)
      })
      tl.to(modalRef.current, { opacity: 0, scale: 0.9, y: 20, duration: 0.4, ease: "power2.in" })
        .to(backdropRef.current, { opacity: 0, duration: 0.3 }, "-=0.2")
    }
  }, [isOpen])

  useEffect(() => {
    if (shouldRender && isOpen) {
      const tl = gsap.timeline()
      
      tl.fromTo(backdropRef.current, 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.5 }
      )
      .fromTo(modalRef.current, 
        { opacity: 0, scale: 0.9, y: 30 }, 
        { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "back.out(1.2)" },
        "-=0.3"
      )
      .fromTo(".modal-detail-item", 
        { opacity: 0, x: -20 }, 
        { opacity: 1, x: 0, stagger: 0.1, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      )
    }
  }, [shouldRender, isOpen])

  if (!shouldRender) return null

  const tableNames = data.tables.map(t => t.name).join(", ")
  const totalPax = data.tables.reduce((sum, t) => sum + t.pax, 0)

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        ref={backdropRef}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div ref={modalRef} className="relative w-full max-w-4xl bg-[#1A1A1A] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-10 md:p-14">
          <div className="space-y-2 mb-10">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">KONFIRMASI PEMESANAN</h2>
            <p className="text-red-500/80 text-sm font-bold uppercase tracking-wide">
              Anda tidak dapat mengubah atau menambahkan jadwal setelah meninggalkan halaman ini.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-12 items-start">
            {/* Poster/Image */}
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
              <Image 
                src={data.eventImage || "/asset/WhatsApp-Image-2026-01-12-at-23.07.35.jpg"} 
                alt="Event" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            {/* Details */}
            <div className="space-y-8">
              <h3 className="text-xl font-bold">Apakah Anda yakin dengan jadwal yang dipilih?</h3>
              
              <div className="space-y-4">
                <div className="flex gap-2 text-sm modal-detail-item">
                  <span className="text-white/40 font-bold uppercase min-w-[140px]">Outlet:</span>
                  <span className="text-gold font-black uppercase">{data.outlet}</span>
                </div>
                
                <div className="flex gap-2 text-sm modal-detail-item">
                  <span className="text-white/40 font-bold uppercase min-w-[140px]">Tanggal:</span>
                  <span className="text-gold font-black uppercase">{data.date}</span>
                </div>

                <div className="flex gap-2 text-sm modal-detail-item">
                  <span className="text-white/40 font-bold uppercase min-w-[140px]">Tempat Duduk:</span>
                  <span className="text-gold font-black uppercase">{tableNames || "-"}</span>
                </div>

                <div className="flex gap-2 text-sm modal-detail-item">
                  <span className="text-white/40 font-bold uppercase min-w-[140px]">Kapasitas Orang:</span>
                  <span className="text-gold font-black uppercase">{totalPax} Orang + 0 standing</span>
                </div>

                <div className="flex gap-2 text-sm modal-detail-item">
                  <span className="text-white/40 font-bold uppercase min-w-[140px]">Down Payment:</span>
                  <span className="text-gold font-black uppercase underline decoration-2 underline-offset-4">IDR {data.totalMinCharge.toLocaleString()}</span>
                </div>

                <div className="flex gap-2 text-sm modal-detail-item">
                  <span className="text-white/40 font-bold uppercase min-w-[140px]">Minimum Charge:</span>
                  <span className="text-gold font-black uppercase underline decoration-2 underline-offset-4">IDR {data.totalMinCharge.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
            <Button
              variant="outline"
              onClick={onClose}
              className="h-16 rounded-full border-white/10 bg-transparent text-white font-black uppercase tracking-widest hover:bg-white/5"
            >
              UBAH JADWAL
            </Button>
            <Button
              onClick={() => router.push("/booking/payment")}
              className="h-16 rounded-full bg-[#FFCB05] hover:bg-[#FFCB05]/90 text-black font-black uppercase tracking-widest shadow-xl shadow-yellow-500/10"
            >
              LANJUTKAN KE PEMBAYARAN
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
