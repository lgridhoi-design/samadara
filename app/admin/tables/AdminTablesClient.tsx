"use client"

import React, { useState, useTransition } from "react"
import { adminCancelBooking, adminReleaseBooking, releaseExpiredBookings } from "@/lib/actions"
import {
  CheckCircle2,
  XCircle,
  Clock,
  CreditCard,
  RefreshCw,
  Users,
  DollarSign,
  AlertTriangle,
  Calendar,
  ChevronRight,
  User,
  Phone,
  LayoutGrid
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface BookingWithDetails {
  id: number
  orderId: string
  customerName: string
  customerPhone: string
  customerEmail: string
  totalAmount: number
  tableCount: number
  status: string
  expiresAt: Date | null
  createdAt: Date
  event: {
    title: string
    dateLabel: number
    monthLabel: string
  }
}

export default function AdminTablesClient({ initialBookings }: { initialBookings: BookingWithDetails[] }) {
  const [bookings, setBookings] = useState(initialBookings)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [filter, setFilter] = useState("ALL")

  const refresh = async () => {
    setIsRefreshing(true)
    await releaseExpiredBookings()
    window.location.reload()
  }

  const handleCancel = (id: number) => {
    if (confirm("Batalkan booking ini?")) {
      startTransition(async () => {
        await adminCancelBooking(id)
        window.location.reload()
      })
    }
  }

  const handleRelease = (orderId: string) => {
    if (confirm("Bebaskan booking ini?")) {
      startTransition(async () => {
        await adminReleaseBooking(orderId)
        window.location.reload()
      })
    }
  }

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === "PENDING").length,
    confirmed: bookings.filter(b => b.status === "CONFIRMED").length,
    cancelled: bookings.filter(b => b.status === "CANCELLED").length,
    totalTables: bookings.filter(b => b.status !== "CANCELLED").reduce((acc, b) => acc + b.tableCount, 0),
  }

  const filtered = filter === "ALL" ? bookings : bookings.filter(b => b.status === filter)

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans p-6 sm:p-10">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-zinc-950 p-8 rounded-3xl border border-zinc-800 shadow-2xl">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-2 h-8 bg-gold rounded-full shadow-[0_0_15px_rgba(212,175,55,0.4)]" />
              <h1 className="text-3xl font-black tracking-tight uppercase italic">Booking Dashboard</h1>
            </div>
            <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest pl-5">Reservasi Management System</p>
          </div>
          
          <Button 
            onClick={refresh}
            disabled={isRefreshing}
            className="bg-gold text-black hover:bg-white font-black uppercase tracking-widest h-14 px-8 rounded-2xl shadow-xl shadow-gold/10"
          >
            <RefreshCw className={`w-4 h-4 mr-3 ${isRefreshing ? "animate-spin" : ""}`} />
            Refresh Data
          </Button>
        </div>

        {/* QUICK STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Booking", value: stats.total, icon: Calendar, color: "text-zinc-400" },
            { label: "Meja Terisi", value: `${stats.totalTables}/150`, icon: LayoutGrid, color: "text-gold" },
            { label: "Menunggu Bayar", value: stats.pending, icon: Clock, color: "text-yellow-500" },
            { label: "Terkonfirmasi", value: stats.confirmed, icon: CheckCircle2, color: "text-emerald-500" },
          ].map((stat, i) => (
            <div key={i} className="bg-zinc-950 p-6 rounded-2xl border border-zinc-900 border-l-4 border-l-gold/20">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{stat.label}</p>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
              <p className="text-3xl font-black">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* FILTER BAR */}
        <div className="flex flex-wrap gap-3">
          {["ALL", "PENDING", "CONFIRMED", "CANCELLED"].map(t => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                filter === t ? "bg-gold border-gold text-black" : "bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-white"
              }`}
            >
              {t === "ALL" ? "Semua Booking" : t}
            </button>
          ))}
        </div>

        {/* BOOKING LIST */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="bg-zinc-950 p-20 rounded-3xl border border-zinc-900 text-center space-y-4">
              <XCircle className="w-12 h-12 text-zinc-800 mx-auto" />
              <p className="text-sm font-bold text-zinc-600 uppercase tracking-widest">Tidak ada record booking ditemukan</p>
            </div>
          ) : (
            filtered.map((booking) => (
              <div key={booking.id} className="group bg-zinc-950 border border-zinc-900 rounded-3xl p-6 hover:border-gold/30 transition-all">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8">
                  
                  {/* DETAIL INFO */}
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="bg-zinc-900 px-4 py-1.5 rounded-full border border-zinc-800">
                        <span className="text-[10px] font-black text-gold">#{booking.orderId.substring(0, 8)}</span>
                      </div>
                      <Badge variant={booking.status === "CONFIRMED" ? "default" : "secondary"} className={`uppercase font-black text-[9px] tracking-widest ${
                        booking.status === "CONFIRMED" ? "bg-emerald-500 text-white" : 
                        booking.status === "PENDING" ? "bg-yellow-500 text-black" : "bg-red-500/20 text-red-500"
                      }`}>
                        {booking.status}
                      </Badge>
                      <span className="text-[10px] text-zinc-600 font-bold uppercase">{new Date(booking.createdAt).toLocaleString()}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <User className="w-4 h-4 text-zinc-600" />
                          <div>
                            <p className="text-[9px] font-black uppercase text-zinc-600">Pelanggan</p>
                            <p className="text-sm font-bold text-white uppercase">{booking.customerName}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-zinc-600" />
                          <p className="text-xs font-medium text-zinc-400">{booking.customerPhone}</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <Calendar className="w-4 h-4 text-zinc-600" />
                          <div>
                            <p className="text-[9px] font-black uppercase text-zinc-600">Event</p>
                            <p className="text-sm font-bold text-gold uppercase">{booking.event.title}</p>
                          </div>
                        </div>
                        <p className="text-xs font-medium text-zinc-400 pl-7">{booking.event.dateLabel} {booking.event.monthLabel}</p>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <LayoutGrid className="w-4 h-4 text-zinc-600" />
                          <div>
                            <p className="text-[9px] font-black uppercase text-zinc-600">Alokasi</p>
                            <p className="text-sm font-bold text-white uppercase">{booking.tableCount} Meja</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <DollarSign className="w-4 h-4 text-zinc-600" />
                          <p className="text-sm font-bold text-emerald-500">IDR {booking.totalAmount.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex lg:flex-col justify-end gap-3 border-t lg:border-t-0 lg:border-l border-zinc-900 pt-6 lg:pt-0 lg:pl-10 min-w-[200px]">
                    {booking.status === "PENDING" && (
                      <Button 
                        variant="destructive"
                        onClick={() => handleCancel(booking.id)}
                        className="w-full bg-red-500 hover:bg-red-600 font-black uppercase text-[10px] tracking-widest h-12 rounded-xl"
                      >
                        Cancel Booking
                      </Button>
                    )}
                    {booking.status === "CONFIRMED" && (
                      <Button 
                        variant="outline"
                        onClick={() => handleRelease(booking.orderId)}
                        className="w-full border-zinc-800 text-zinc-400 hover:text-white font-black uppercase text-[10px] tracking-widest h-12 rounded-xl"
                      >
                        Release Slot
                      </Button>
                    )}
                    <Button 
                      variant="ghost"
                      className="w-full text-zinc-600 group-hover:text-gold transition-colors font-black uppercase text-[10px] tracking-widest h-12"
                    >
                      Detail Record <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}