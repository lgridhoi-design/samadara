'use client';

import React from "react";
import Link from "next/link";
import { 
  Card, CardContent 
} from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/shadcn/ui/badge";
import { 
  LayoutDashboard, CalendarDays, Camera, 
  Settings, LogOut, Search, Bell,
  Menu as MenuIcon, ChevronRight
} from "lucide-react";
import Sidebar from "@/components/admin/AdminNavItem";

interface AdminClientProps {
  bookings: any[]
}

export default function AdminClient({ bookings }: AdminClientProps) {
  return (
    <div className="flex min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-[#EAB308] selection:text-black">
      {/* Sidebar */}
      

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 lg:p-16 max-w-[1600px] mx-auto w-full">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tighter uppercase italic leading-none">
              Dashboard <span className="text-[#EAB308]">Overview.</span>
            </h1>
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest">
              Welcome back, Admin. <span className="text-white/40">Today is {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
            </p>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-72">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
              <input 
                placeholder="Search bookings..." 
                className="w-full bg-[#111] border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-xs focus:outline-none focus:border-[#EAB308] transition-all placeholder:text-zinc-600"
              />
            </div>
            <button className="p-3 bg-[#111] border border-white/5 rounded-2xl relative hover:border-[#EAB308] transition-all">
              <Bell size={18} className="text-zinc-400" />
              <span className="absolute top-3 right-3 w-2 h-2 bg-[#EAB308] rounded-full border-2 border-black" />
            </button>
          </div>
        </header>

        {/* Recent Reservations Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="w-1 h-6 bg-[#EAB308] rounded-full" />
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] italic">Latest Reservations</h3>
            </div>
            <button className="text-[10px] font-black uppercase tracking-widest text-[#EAB308] border-b border-[#EAB308]/20 pb-0.5 hover:border-[#EAB308] transition-all">Refresh List</button>
          </div>

          <Card className="rounded-[2.5rem] border-white/5 shadow-none bg-[#0a0a0a] overflow-hidden">
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-[#111]/50 border-b border-white/5">
                  <TableRow className="hover:bg-transparent border-none">
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6 pl-10">Order ID</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6">Customer</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6">Event</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6">Tables</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6">Arrival</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6 pr-10">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookings.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="py-20 text-center text-zinc-500 text-xs italic uppercase tracking-[0.2em]">
                        Belum ada pemesanan masuk.
                      </TableCell>
                    </TableRow>
                  ) : (
                    bookings.map((booking) => (
                      <TableRow key={booking.id} className="hover:bg-white/[0.02] border-b border-white/5 transition-colors group">
                        <TableCell className="py-6 pl-10 text-[10px] font-mono text-zinc-400">{booking.orderId}</TableCell>
                        <TableCell className="py-6">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-sm font-bold tracking-tight text-white">{booking.customerName}</span>
                            <span className="text-[9px] text-zinc-500">{booking.customerPhone}</span>
                          </div>
                        </TableCell>
                        <TableCell className="py-6 text-xs text-[#EAB308] font-black uppercase tracking-tighter truncate max-w-[150px]">
                           {booking.event?.title}
                        </TableCell>
                        <TableCell className="py-6">
                          <div className="flex flex-wrap gap-1">
                            {booking.items?.map((item: any, i: number) => (
                              <span key={i} className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-white/60">
                                {item.table?.name}
                              </span>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell className="py-6 text-xs">
                          <div className="flex flex-col gap-0.5">
                            <span className="font-bold text-white/80 tracking-wide">
                              {new Date(booking.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                            </span>
                            <span className="text-[#EAB308] text-[9px] font-black uppercase tracking-widest opacity-60">{booking.arrivalTime} WIB</span>
                          </div>
                        </TableCell>
                        <TableCell className="py-6 pr-10">
                          <Badge 
                            className={`text-[9px] font-black rounded-full uppercase tracking-widest px-4 py-1.5 border-none
                              ${booking.status === 'CONFIRMED' ? 'bg-emerald-500/10 text-emerald-500' : 
                                booking.status === 'PENDING' ? 'bg-[#EAB308]/10 text-[#EAB308]' : 
                                'bg-red-500/10 text-red-500'}`}>
                            {booking.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

function NavItem({ icon, label, active = false, color = "text-zinc-500" }: { icon: React.ReactNode, label: string, active?: boolean, color?: string }) {
  return (
    <div className={`flex items-center justify-between group px-5 py-4 rounded-2xl cursor-pointer transition-all duration-500
      ${active ? 'bg-[#EAB308] text-black shadow-[0_10px_30px_rgba(234,179,8,0.2)]' : `hover:bg-white/[0.03] ${color} hover:text-white`}`}>
      <div className="flex items-center gap-4">
        <div className={`${active ? 'text-black' : 'group-hover:text-[#EAB308] transition-colors'}`}>
          {icon}
        </div>
        <span className="text-[11px] font-black uppercase tracking-[0.2em] italic">{label}</span>
      </div>
      {active && <ChevronRight size={14} className="opacity-40" />}
    </div>
  )
}
