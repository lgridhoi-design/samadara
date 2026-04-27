// app/api/cron/release-expired/route.ts
// Panggil endpoint ini setiap menit via cron job (Vercel Cron, cron-job.org, dsb)
// Vercel: tambahkan di vercel.json:
// {
//   "crons": [{ "path": "/api/cron/release-expired", "schedule": "* * * * *" }]
// }

import { releaseExpiredBookings } from "@/lib/actions"
import { NextRequest } from "next/server"

export async function GET(req: NextRequest) {
  // Proteksi dengan secret token agar tidak bisa dipanggil sembarang orang
  const authHeader = req.headers.get("authorization")
  const cronSecret = process.env.CRON_SECRET

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }

  const result = await releaseExpiredBookings()
  return Response.json({ success: true, ...result })
}