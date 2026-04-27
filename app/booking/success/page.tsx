import prisma from "@/lib/prisma"
import Link from "next/link"
import { CheckCircle, MessageCircle } from "lucide-react"

type Props = {
  searchParams: Promise<{ order_id?: string }>
}

export default async function SuccessPage({ searchParams }: Props) {
  const params = await searchParams
  const rawOrderId = params.order_id

  const orderId = rawOrderId?.replace(/-\d+$/, "")

  if (!orderId) {
    return <div className="p-10 text-white">Order tidak ditemukan</div>
  }

  const booking = await prisma.booking.findUnique({
    where: { orderId },
    include: {
      payments: true,
      event: true,
    },
  })

  if (!booking) {
    return <div className="p-10 text-white">Booking tidak ditemukan</div>
  }

  const payment = booking.payments[0]
  const tableInfo = `${booking.tableCount} Meja`
  const tableDetails = `• ${booking.tableCount} Meja — Total Rp ${booking.totalAmount.toLocaleString("id-ID")}`

  const message = `Halo Samadara! 👋 Saya ingin mengonfirmasi pembayaran saya.

━━━━━━━━━━━━━━━━━━━━
📋 *DETAIL PESANAN*
━━━━━━━━━━━━━━━━━━━━
🔖 Order ID: ${booking.orderId}
🎉 Event: ${booking.event.title}
📅 Tanggal: ${booking.event.dateLabel} ${booking.event.monthLabel}
🕐 Waktu Kedatangan: ${booking.arrivalTime} WIB

━━━━━━━━━━━━━━━━━━━━
🪑 *MEJA YANG DIPESAN*
━━━━━━━━━━━━━━━━━━━━
${tableDetails}

━━━━━━━━━━━━━━━━━━━━
💳 *DATA PEMBAYARAN*
━━━━━━━━━━━━━━━━━━━━
Status Pembayaran: ${payment?.status ?? "-"}
Metode: ${payment?.paymentType ?? "-"}
Transaction ID: ${payment?.transactionId ?? "-"}
Total: Rp ${booking.totalAmount.toLocaleString("id-ID")}

━━━━━━━━━━━━━━━━━━━━
👤 *DATA PEMESAN*
━━━━━━━━━━━━━━━━━━━━
Nama: ${booking.customerName}
No. WA: ${booking.customerPhone}
Email: ${booking.customerEmail}
Catatan: ${booking.notes || "-"}

Mohon konfirmasi pesanan saya. Terima kasih! 🙏`

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6282333071033"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

  return (
    <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white px-6">
      <div className="max-w-lg w-full space-y-8 text-center">

        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-24 h-24 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-gold" />
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-4xl font-black uppercase tracking-tighter">
            Pembayaran <span className="text-gold">Berhasil</span> 🎉
          </h1>
          <p className="text-white/40 text-sm">Terima kasih! Pesanan kamu telah kami terima.</p>
        </div>

        {/* Summary Card */}
        <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6 text-left space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-white/40">Order ID</span>
            <span className="font-mono font-bold text-gold">{booking.orderId}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/40">Event</span>
            <span className="font-bold">{booking.event.title}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/40">Meja</span>
            <span className="font-bold text-right max-w-[60%]">{tableInfo}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/40">Total</span>
            <span className="font-mono font-bold text-gold">
              Rp {booking.totalAmount.toLocaleString("id-ID")}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/40">Status Booking</span>
            <span className="font-bold">{booking.status}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/40">Status Payment</span>
            <span className="font-bold text-green-400">{payment?.status ?? "-"}</span>
          </div>
        </div>

        {/* WA Button */}
        <Link
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 w-full h-16 rounded-full bg-green-500 hover:bg-green-400 text-white font-black uppercase tracking-widest transition-all shadow-xl shadow-green-500/20"
        >
          <MessageCircle className="w-5 h-5" />
          Konfirmasi via WhatsApp
        </Link>

        <p className="text-white/30 text-xs">
          Klik tombol di atas untuk mengirim detail pesanan ke WhatsApp Samadara dan mendapat konfirmasi.
        </p>
      </div>
    </main>
  )
}