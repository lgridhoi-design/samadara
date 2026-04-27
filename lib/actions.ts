'use server'

import prisma from './prisma'
import { revalidatePath } from 'next/cache'
import { EventStatus, MediaType, EventCategory } from '@prisma/client'
import { MAX_TABLES_PER_BOOKING, MIN_TABLES_PER_BOOKING } from './config'

// --- Event Actions ---
export async function createEvent(data: any) {
  const event = await prisma.event.create({ data })
  revalidatePath('/admin/events')
  revalidatePath('/')
  revalidatePath('/detailEvent')
  return event
}

export async function updateEvent(id: number, data: any) {
  const event = await prisma.event.update({ where: { id }, data })
  revalidatePath('/admin/events')
  revalidatePath('/')
  revalidatePath('/detailEvent')
  return event
}

export async function deleteEvent(id: number) {
  await prisma.event.delete({ where: { id } })
  revalidatePath('/admin/events')
  revalidatePath('/')
  revalidatePath('/detailEvent')
}

// --- Menu Actions ---
export async function createMenuCategory(data: any) {
  const category = await prisma.menuCategory.create({ data })
  revalidatePath('/admin/menu')
  revalidatePath('/menu')
  return category
}

export async function updateMenuCategory(id: number, data: any) {
  const category = await prisma.menuCategory.update({ where: { id }, data })
  revalidatePath('/admin/menu')
  revalidatePath('/menu')
  return category
}

export async function deleteMenuCategory(id: number) {
  await prisma.menuItem.deleteMany({ where: { categoryId: id } })
  await prisma.menuCategory.delete({ where: { id } })
  revalidatePath('/admin/menu')
  revalidatePath('/menu')
}

export async function createMenuItem(data: any) {
  const item = await prisma.menuItem.create({ data })
  revalidatePath('/admin/menu')
  revalidatePath('/menu')
  return item
}

export async function updateMenuItem(id: number, data: any) {
  const item = await prisma.menuItem.update({ where: { id }, data })
  revalidatePath('/admin/menu')
  revalidatePath('/menu')
  return item
}

export async function deleteMenuItem(id: number) {
  await prisma.menuItem.delete({ where: { id } })
  revalidatePath('/admin/menu')
  revalidatePath('/menu')
}

// --- News Actions ---
export async function createNews(data: any) {
  const news = await prisma.news.create({ data })
  revalidatePath('/admin/news')
  revalidatePath('/')
  return news
}

export async function updateNews(id: number, data: any) {
  const news = await prisma.news.update({ where: { id }, data })
  revalidatePath('/admin/news')
  revalidatePath('/')
  return news
}

export async function deleteNews(id: number) {
  await prisma.news.delete({ where: { id } })
  revalidatePath('/admin/news')
  revalidatePath('/')
}

// --- Upload Action ---
export async function uploadFile(formData: FormData) {
  const { writeFile } = await import('fs/promises')
  const { join } = await import('path')
  const { existsSync, mkdirSync } = await import('fs')

  const file = formData.get('file') as File
  if (!file) {
    throw new Error('No file uploaded')
  }

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const isVideo = file.type.startsWith('video')
  const folder = isVideo ? 'videos' : 'images'
  const fileName = `${Date.now()}-${file.name.replace(/\s+/g, '_')}`
  
  const uploadDir = join(process.cwd(), 'public', 'upload', folder)
  
  if (!existsSync(uploadDir)) {
    mkdirSync(uploadDir, { recursive: true })
  }

  const path = join(uploadDir, fileName)
  await writeFile(path, buffer)
  
  return `/upload/${folder}/${fileName}`
}


// ─────────────────────────────────────────────────────────────
// BOOKING ACTIONS
// ─────────────────────────────────────────────────────────────

const PENDING_EXPIRY_MINUTES = 10

// ─────────────────────────────────────────────────────────────
// 1. CREATE BOOKING
// ─────────────────────────────────────────────────────────────
export async function createBooking({
  customerName,
  customerPhone,
  customerEmail,
  notes,
  arrivalTime,
  eventId,
  totalAmount,
  tableCount,
}: {
  customerName: string
  customerPhone: string
  customerEmail: string
  notes?: string
  arrivalTime: string
  eventId: number
  totalAmount: number
  tableCount: number
}) {
  const event = await prisma.event.findUnique({
    where: { id: eventId },
    select: { maxTablesPerBooking: true }
  })

  if (!event) throw new Error("Event tidak ditemukan")

  const maxTables = event.maxTablesPerBooking || MAX_TABLES_PER_BOOKING

  if (tableCount < MIN_TABLES_PER_BOOKING || tableCount > maxTables) {
    throw new Error(`Jumlah meja harus antara ${MIN_TABLES_PER_BOOKING} dan ${maxTables}`)
  }

  const expiresAt = new Date(Date.now() + PENDING_EXPIRY_MINUTES * 60 * 1000)

  const booking = await prisma.booking.create({
    data: {
      customerName,
      customerPhone,
      customerEmail,
      notes,
      arrivalTime,
      eventId,
      totalAmount,
      tableCount,
      expiresAt,
      status: "PENDING",
    },
    select: {
      id: true,
      orderId: true,
      totalAmount: true,
      tableCount: true,
      customerName: true,
      customerEmail: true,
      customerPhone: true,
      expiresAt: true,
      status: true,
    }
  })

  revalidatePath("/booking")
  revalidatePath("/admin")
  revalidatePath("/admin/tables")

  return booking
}


// ─────────────────────────────────────────────────────────────
// 2. RELEASE EXPIRED BOOKINGS
// ─────────────────────────────────────────────────────────────
export async function releaseExpiredBookings() {
  const now = new Date()

  const expiredBookings = await prisma.booking.findMany({
    where: {
      status: "PENDING",
      expiresAt: { lte: now },
    },
  })

  if (expiredBookings.length === 0) return { released: 0 }

  const expiredOrderIds = expiredBookings.map((b) => b.orderId)

  await prisma.booking.updateMany({
    where: { orderId: { in: expiredOrderIds } },
    data: { status: "CANCELLED", expiresAt: null },
  })

  await prisma.payment.updateMany({
    where: {
      booking: { orderId: { in: expiredOrderIds } },
      status: "PENDING",
    },
    data: { status: "EXPIRED" },
  })

  revalidatePath("/booking")
  revalidatePath("/admin/tables")

  return { released: expiredBookings.length }
}

// ─────────────────────────────────────────────────────────────
// 3. GET OCCUPANCY — Hitung sisa meja untuk event tertentu
// ─────────────────────────────────────────────────────────────
export async function getBookingOccupancy(eventId: number) {
  if (!eventId) return 0
  const bookings = await prisma.booking.findMany({
    where: {
      eventId,
      status: { in: ["PENDING", "CONFIRMED"] },
    },
    select: { tableCount: true },
  })

  const occupied = bookings.reduce((acc, b) => acc + b.tableCount, 0)
  return occupied
}


// ─────────────────────────────────────────────────────────────
// 4. ADMIN — Get all bookings dengan status
// ─────────────────────────────────────────────────────────────
export async function getBookingsWithStatus() {
  const now = new Date()

  // Auto-release expired pending bookings
  await prisma.booking.updateMany({
    where: { status: "PENDING", expiresAt: { lte: now } },
    data: { status: "CANCELLED", expiresAt: null },
  })

  return prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      event: {
        select: { title: true, dateLabel: true, monthLabel: true },
      },
      payments: {
        select: { status: true, amount: true },
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  })
}


// ─────────────────────────────────────────────────────────────
// 5. ADMIN — Batalkan booking
// ─────────────────────────────────────────────────────────────
export async function adminCancelBooking(bookingId: number) {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
  })
  if (!booking) throw new Error("Booking tidak ditemukan")

  await prisma.booking.update({
    where: { id: bookingId },
    data: { status: "CANCELLED", expiresAt: null },
  })

  await prisma.payment.updateMany({
    where: { bookingId, status: { not: "CANCELLED" } },
    data: { status: "CANCELLED" },
  })

  revalidatePath("/admin/tables")
  revalidatePath("/booking")
}


// ─────────────────────────────────────────────────────────────
// 6. ADMIN — Bebaskan booking yang sudah PAID/CONFIRMED
// ─────────────────────────────────────────────────────────────
export async function adminReleaseBooking(orderId: string) {
  const booking = await prisma.booking.findUnique({
    where: { orderId },
  })
  if (!booking) throw new Error("Booking tidak ditemukan")

  await prisma.booking.update({
    where: { orderId },
    data: { status: "CANCELLED", expiresAt: null },
  })

  await prisma.payment.updateMany({
    where: { bookingId: booking.id, status: { not: "CANCELLED" } },
    data: { status: "CANCELLED" },
  })

  revalidatePath("/admin/tables")
  revalidatePath("/booking")
}
