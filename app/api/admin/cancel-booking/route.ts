// app/api/admin/cancel-booking/route.ts

import prisma from "@/lib/prisma"
import { NextRequest } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { orderId } = await req.json()

    const booking = await prisma.booking.findUnique({
      where: { orderId },
    })

    if (!booking) {
      return Response.json({ error: "Booking tidak ditemukan" }, { status: 404 })
    }

    // Cancel booking
    await prisma.booking.update({
      where: { orderId },
      data: { status: "CANCELLED", expiresAt: null },
    })

    // Update payment
    await prisma.payment.updateMany({
      where: { bookingId: booking.id, status: "PENDING" },
      data: { status: "CANCELLED" },
    })

    return Response.json({ success: true })
  } catch (error: any) {
    return Response.json({ error: error?.message }, { status: 500 })
  }
}