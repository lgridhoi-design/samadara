"use client"

import React from "react"
import { MAX_TABLES_PER_BOOKING } from "@/lib/config"
import { Info, Minus, Plus } from "lucide-react"

interface TableGridProps {
  tableCount: number
  occupiedCount: number
  maxTablesPerBooking: number
  onTableCountChange: (count: number) => void
  onConfirm: () => void
}

export default function FlorPlant({ 
  tableCount, 
  occupiedCount, 
  maxTablesPerBooking,
  onTableCountChange, 
  onConfirm 
}: TableGridProps) {
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])
  if (!mounted) return null

  const totalCapacity = maxTablesPerBooking || MAX_TABLES_PER_BOOKING
  const remainingTables = Math.max(0, totalCapacity - occupiedCount)

  const QUICK_SELECTS_ROW1 = [1, 2, 3, 4, 5]
  const QUICK_SELECTS_ROW2 = [10, 20, 50]

  const handleIncrement = () => {
    if (tableCount < remainingTables) {
      onTableCountChange(tableCount + 1)
    }
  }

  const handleDecrement = () => {
    if (tableCount > 0) {
      onTableCountChange(tableCount - 1)
    }
  }

  const handleQuickSelect = (num: number) => {
    if (num > remainingTables) return
    onTableCountChange(num === tableCount ? 0 : num)
  }

  const availabilityPercent = (remainingTables / totalCapacity) * 100

  return (
    <div className="w-full max-w-[640px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">

      {/* ── TITLE ── */}
      <div className="text-center space-y-2">
        <h2
          className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.95]"
          style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}
        >
          Tentukan<br />
          <span className="text-gold">Jumlah Meja</span>
        </h2>
        <p className="text-[11px] font-bold text-white/30 uppercase tracking-[0.4em]">
          Pilihan Anda
        </p>
      </div>

      {/* ── COUNTER ── */}
      <div className="flex items-center justify-center gap-3">
        {/* Minus */}
        <button
          onClick={handleDecrement}
          disabled={tableCount <= 0}
          className="w-14 h-14 rounded-xl border-2 border-white/10 bg-white/5 flex items-center justify-center
                     text-white/60 hover:border-gold/40 hover:text-gold active:scale-95
                     disabled:opacity-20 disabled:cursor-not-allowed transition-all"
        >
          <Minus className="w-5 h-5" strokeWidth={3} />
        </button>

        {/* Number */}
        <div className="w-24 h-[72px] bg-zinc-900 border border-white/10 rounded-2xl flex items-center justify-center
                        shadow-[inset_0_4px_20px_rgba(0,0,0,0.6)]">
          <span className="text-5xl font-black text-white tabular-nums leading-none">
            {tableCount}
          </span>
        </div>

        {/* Plus */}
        <div className="flex flex-col items-center gap-1">
          <button
            onClick={handleIncrement}
            disabled={tableCount >= remainingTables}
            className="w-14 h-14 rounded-xl border-2 border-white/10 bg-white/5 flex items-center justify-center
                       text-white/60 hover:border-gold/40 hover:text-gold active:scale-95
                       disabled:opacity-20 disabled:cursor-not-allowed transition-all"
          >
            <Plus className="w-5 h-5" strokeWidth={3} />
          </button>
          <span className="text-[10px] font-black text-white/25 uppercase tracking-widest">
            Meja
          </span>
        </div>
      </div>

      {/* ── QUICK SELECT CHIPS ── */}
      <div className="flex flex-col items-center gap-2">
        {/* Row 1 */}
        <div className="flex flex-wrap justify-center gap-2">
          {QUICK_SELECTS_ROW1.map(num => (
            <button
              key={num}
              disabled={num > remainingTables}
              onClick={() => handleQuickSelect(num)}
              className={`
                px-5 py-2.5 rounded-full text-xs font-bold border transition-all duration-200
                ${tableCount === num
                  ? "bg-gold border-gold text-black shadow-[0_4px_16px_rgba(212,175,55,0.25)] scale-105"
                  : num > remainingTables
                    ? "bg-white/5 border-white/5 text-white/10 cursor-not-allowed"
                    : "bg-white/5 border-white/10 text-white/50 hover:border-white/25 hover:text-white/70"
                }
              `}
            >
              {num} Meja
            </button>
          ))}
        </div>
        {/* Row 2 */}
        <div className="flex flex-wrap justify-center gap-2">
          {QUICK_SELECTS_ROW2.map(num => (
            <button
              key={num}
              disabled={num > remainingTables}
              onClick={() => handleQuickSelect(num)}
              className={`
                px-5 py-2.5 rounded-full text-xs font-bold border transition-all duration-200
                ${tableCount === num
                  ? "bg-gold border-gold text-black shadow-[0_4px_16px_rgba(212,175,55,0.25)] scale-105"
                  : num > remainingTables
                    ? "bg-white/5 border-white/5 text-white/10 cursor-not-allowed"
                    : "bg-white/5 border-white/10 text-white/50 hover:border-white/25 hover:text-white/70"
                }
              `}
            >
              {num} Meja
            </button>
          ))}
        </div>
      </div>

      {/* ── AVAILABILITY CARD ── */}
      <div className="bg-[#111111] border border-white/10 rounded-2xl p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.25em]">
              Ketersediaan
            </p>
            <h4 className="text-lg font-black">Sisa Meja</h4>
          </div>
          <div className="text-right">
            <p className="text-3xl font-black text-gold leading-none">{remainingTables}</p>
            <p className="text-[10px] font-medium text-white/25 mt-0.5">
              dari {totalCapacity}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gold rounded-full transition-all duration-700 ease-out"
            style={{ width: `${availabilityPercent}%` }}
          />
        </div>

        {/* Info */}
        <div className="flex gap-2.5 items-start pt-1">
          <Info className="w-3.5 h-3.5 text-white/25 mt-0.5 shrink-0" />
          <p className="text-[11px] text-white/35 leading-relaxed">
            Sistem booking terbaru kami mengutamakan kemudahan. Anda cukup memilih
            total meja yang diinginkan (Max. {totalCapacity}). Tim kami akan
            memastikan posisi terbaik tersedia untuk Anda.
          </p>
        </div>
      </div>

      {/* ── KONFIRMASI BUTTON ── */}
      <button
        disabled={tableCount === 0}
        onClick={onConfirm}
        className={`
          w-full h-14 rounded-full text-sm font-black uppercase tracking-widest transition-all duration-300
          ${tableCount > 0
            ? "bg-gradient-to-r from-[#8B6914] to-[#C9A13B] text-white hover:from-[#A07B1A] hover:to-[#D4AF37] shadow-[0_8px_30px_rgba(180,140,40,0.25)] active:scale-[0.98]"
            : "bg-white/5 text-white/15 cursor-not-allowed"
          }
        `}
      >
        Konfirmasi
      </button>
    </div>
  )
}
