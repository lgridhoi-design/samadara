// app/api/payment/route.ts
import Midtrans from "midtrans-client"
import prisma  from "@/lib/prisma"
import { NextRequest } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { bookingId } = await req.json()
    console.log("Processing payment for bookingId:", bookingId)

    // 1. Ambil data booking dari DB beserta relasi yang dibutuhkan
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        event: true,
      },
    })

    if (!booking) {
      console.log("Booking not found:", bookingId)
      return Response.json({ error: "Booking tidak ditemukan" }, { status: 404 })
    }

    const serverKey = (process.env.MIDTRANS_SERVER_KEY || "").trim()
    const clientKey = (process.env.MIDTRANS_CLIENT_KEY || "").trim()
    // const isSandbox = serverKey.startsWith("SB-")
    const isProduction = process.env.MIDTRANS_IS_PRODUCTION === "true"

    console.log("Initializing Midtrans with:", { isProduction, serverKeyPrefix: serverKey.slice(0, 7) })

    // 2. Inisialisasi Midtrans Snap
    const snap = new Midtrans.Snap({
      isProduction: isProduction, 
      clientKey: clientKey,
      serverKey: serverKey,
    })

    // 3. Susun item_details dari booking
    const itemDetails = [
      {
        id: String(booking.id),
        price: booking.totalAmount,
        quantity: 1,
        name: `${booking.event.title} — ${booking.tableCount} Meja`,
        category: "Booking",
      },
    ]

    // 4. Susun parameter transaksi sesuai schema Booking & Customer
    const parameter = {
      transaction_details: {
        order_id: `${booking.orderId}-${Date.now()}`, // Tambahkan timestamp agar selalu unik di Midtrans
        gross_amount: booking.totalAmount,
      },
      customer_details: {
        first_name: booking.customerName,
        email: booking.customerEmail,
        phone: booking.customerPhone,
      },
      item_details: itemDetails,
      callbacks: {
        finish: `${process.env.NEXT_PUBLIC_BASE_URL}/booking/success?order_id=${booking.orderId}`,
        error: `${process.env.NEXT_PUBLIC_BASE_URL}/booking/error`,
        pending: `${process.env.NEXT_PUBLIC_BASE_URL}/booking/pending`,
      },
    }

    console.log("Creating Midtrans transaction...")
    const transaction = await snap.createTransaction(parameter)
    console.log("Transaction created:", transaction.token)

    // 6. Simpan snapToken ke tabel Payment (upsert)
    console.log("Upserting payment records...")
    await prisma.payment.upsert({
      where: {
        // cari berdasarkan bookingId yang sudah ada
        id: (
          await prisma.payment.findFirst({ where: { bookingId: booking.id } })
        )?.id ?? "new",
      },
      update: {
        snapToken: transaction.token,
        amount: booking.totalAmount,
        status: "PENDING",
      },
      create: {
        bookingId: booking.id,
        snapToken: transaction.token,
        amount: booking.totalAmount,
        status: "PENDING",
      },
    })

    return Response.json(
      {
        token: transaction.token,
        orderId: booking.orderId,
        redirect_url: transaction.redirect_url,
      },
      { status: 200 }
    )
  } catch (error: any) {
    console.error("[CRITICAL Midtrans Error]", error)
    return Response.json(
      { error: error?.message ?? "Terjadi kesalahan pada payment gateway" },
      { status: 500 }
    )
  }
}
