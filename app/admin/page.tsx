"use client"

import React from "react"
import { 
  Card, CardContent, CardHeader, CardTitle 
} from "@/components/ui/card"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import { Badge } from "@/shadcn/ui/badge"
import { 
  LayoutDashboard, Users, CalendarDays, Camera, 
  Settings, LogOut, Search, TrendingUp 
} from "lucide-react"

export default function AdminDashboard() {
  const bookings = [
    { id: "BK-001", name: "Rizky Amelia", package: "Basic", date: "20 Jan 2024", time: "10:00", status: "Paid" },
    { id: "BK-002", name: "Budi Santoso", package: "Group", date: "20 Jan 2024", time: "11:00", status: "Pending" },
    { id: "BK-003", name: "Siti Sarah", package: "Basic", date: "21 Jan 2024", time: "13:00", status: "Confirmed" },
  ];

  return (
    <div className="flex min-h-screen bg-zinc-50/50">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-white p-6 hidden md:block">
        <div className="mb-10">
          <h2 className="text-sm font-bold tracking-[0.3em] uppercase">The Studio</h2>
          <p className="text-[10px] text-zinc-400 uppercase tracking-widest">Admin Panel</p>
        </div>
        
        <nav className="space-y-1">
          <NavItem icon={<LayoutDashboard size={18}/>} label="Overview" active />
          <NavItem icon={<CalendarDays size={18}/>} label="Bookings" />
          <NavItem icon={<Users size={18}/>} label="Customers" />
          <NavItem icon={<Camera size={18}/>} label="Studio Assets" />
          <div className="pt-10">
            <NavItem icon={<Settings size={18}/>} label="Settings" />
            <NavItem icon={<LogOut size={18}/>} label="Logout" color="text-red-500" />
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-xl font-semibold tracking-tight uppercase">Dashboard Overview</h1>
          <div className="relative w-64">
            <Search className="absolute left-3 top-2.5 text-zinc-400" size={16} />
            <input 
              placeholder="Search booking..." 
              className="w-full bg-white border border-zinc-200 rounded-none py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-black"
            />
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard title="Total Bookings" value="128" change="+12% from last week" />
          <StatCard title="Revenue" value="Rp 12.4M" change="+8% from last month" />
          <StatCard title="Active Sessions" value="5" subtext="In progress now" />
        </div>

        {/* Recent Bookings Table */}
        <Card className="rounded-none border-zinc-200 shadow-none bg-white">
          <CardHeader className="border-b border-zinc-100">
            <CardTitle className="text-sm font-medium uppercase tracking-widest">Recent Reservations</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-zinc-50/50">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-[10px] uppercase">ID</TableHead>
                  <TableHead className="text-[10px] uppercase">Customer</TableHead>
                  <TableHead className="text-[10px] uppercase">Package</TableHead>
                  <TableHead className="text-[10px] uppercase">Schedule</TableHead>
                  <TableHead className="text-[10px] uppercase">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.map((booking) => (
                  <TableRow key={booking.id} className="hover:bg-zinc-50 transition-colors">
                    <TableCell className="text-xs font-mono">{booking.id}</TableCell>
                    <TableCell className="text-xs font-medium">{booking.name}</TableCell>
                    <TableCell className="text-xs">{booking.package}</TableCell>
                    <TableCell className="text-xs">
                      <div className="flex flex-col">
                        <span>{booking.date}</span>
                        <span className="text-zinc-400 text-[10px]">{booking.time} WIB</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[10px] font-light rounded-none uppercase tracking-tighter
                        ${booking.status === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                          booking.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-100' : 
                          'bg-zinc-100 text-zinc-700'}`}>
                        {booking.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

/* --- Helper Components --- */

function NavItem({ icon, label, active = false, color = "text-zinc-600" }) {
  return (
    <div className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-all
      ${active ? 'bg-zinc-900 text-white' : `hover:bg-zinc-100 ${color}`}`}>
      {icon}
      <span className="text-xs font-medium uppercase tracking-wider">{label}</span>
    </div>
  )
}

function StatCard({ title, value, change, subtext }: any) {
  return (
    <Card className="rounded-none border-zinc-200 shadow-none">
      <CardContent className="p-6">
        <p className="text-[10px] uppercase tracking-widest text-zinc-400 mb-1">{title}</p>
        <h3 className="text-2xl font-light tracking-tight">{value}</h3>
        {change && (
          <p className="text-[10px] text-emerald-600 mt-2 flex items-center gap-1">
            <TrendingUp size={12}/> {change}
          </p>
        )}
        {subtext && <p className="text-[10px] text-zinc-400 mt-2">{subtext}</p>}
      </CardContent>
    </Card>
  )
}