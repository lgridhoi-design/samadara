// app/api/payment/webhook/route.ts
import prisma from "@/lib/prisma"
import { NextRequest } from "next/server"
import crypto from "crypto"

export async function POST(req: NextRequest) {
  console.log("MIDTRANS WEBHOOK HIT")

  try {
    const body = await req.json()
    console.log("BODY:", body)

    const {
      order_id,
      status_code,
      gross_amount,
      signature_key,
      transaction_status,
      payment_type,
      transaction_id,
      fraud_status,
    } = body

    // 1️⃣ Verify signature Midtrans
    const serverKey = process.env.MIDTRANS_SERVER_KEY!
    const expectedSignature = crypto
      .createHash("sha512")
      .update(`${order_id}${status_code}${gross_amount}${serverKey}`)
      .digest("hex")

    if (signature_key !== expectedSignature) {
      console.log("INVALID SIGNATURE")
      return Response.json({ error: "Invalid signature" }, { status: 403 })
    }

    // 2️⃣ Ambil booking
    // Midtrans order_id dikirim sebagai `${orderId}-${Date.now()}` untuk keunikan
    // Strip suffix timestamp agar bisa query DB dengan orderId asli
    const realOrderId = order_id?.replace(/-\d+$/, "")

    const booking = await prisma.booking.findUnique({
      where: { orderId: realOrderId },
      include: { payments: true },
    })

    // if (!booking) {
    //   console.log("BOOKING NOT FOUND:", order_id)
    //   return Response.json({ error: "Booking not found" }, { status: 404 })
    // }
    if (!booking) {
  console.log("Unknown order (kemungkinan test Midtrans):", order_id)
  return Response.json({ received: true })
}

    // 3️⃣ Mapping status
    let paymentStatus: "PENDING" | "PAID" | "EXPIRED" | "FAILED" | "CANCELLED" = "PENDING"
    let bookingStatus: "PENDING" | "CONFIRMED" | "CANCELLED" = booking.status

    if (transaction_status === "capture" || transaction_status === "settlement") {
      if (fraud_status === "accept" || !fraud_status) {
        paymentStatus = "PAID"
        bookingStatus = "CONFIRMED"
      } else {
        paymentStatus = "FAILED"
        bookingStatus = "CANCELLED"
      }
    } else if (transaction_status === "pending") {
      paymentStatus = "PENDING"
    } else if (transaction_status === "deny" || transaction_status === "cancel") {
      paymentStatus = "CANCELLED"
      bookingStatus = "CANCELLED"
    } else if (transaction_status === "expire") {
      paymentStatus = "EXPIRED"
      bookingStatus = "CANCELLED"
    }

    // 4️⃣ Update payment
    const existingPayment = booking.payments[0]
    if (existingPayment) {
      await prisma.payment.update({
        where: { id: existingPayment.id },
        data: {
          status: paymentStatus,
          paymentType: payment_type,
          transactionId: transaction_id,
          fraudStatus: fraud_status ?? null,
        },
      })
    }

    // 5️⃣ Update booking
    await prisma.booking.update({
      where: { orderId: realOrderId },
      data: { status: bookingStatus, expiresAt: null },
    })

    // 6️⃣ Booking dibatalkan — tidak perlu rilis meja individual
    // (tableCount-based, bukan per-table locking)

    return Response.json({ received: true })
  } catch (error: any) {
    console.error("[MIDTRANS WEBHOOK ERROR]", error)
    return Response.json({ error: error?.message }, { status: 500 })
  }
} 

