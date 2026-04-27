// app/admin/tables/page.tsx
import { getBookingsWithStatus } from "@/lib/actions"
import AdminTablesClient from "./AdminTablesClient"

export const dynamic = "force-dynamic"
export const revalidate = 0

export default async function AdminTablesPage() {
  const bookings = await getBookingsWithStatus()
  return <AdminTablesClient initialBookings={bookings} />
}