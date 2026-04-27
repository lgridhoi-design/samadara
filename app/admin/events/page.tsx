import React from "react"
import { getEvents } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/shadcn/ui/badge"
import Link from "next/link"
import { Plus, ArrowLeft, CalendarDays, ExternalLink } from "lucide-react"

export default async function ManageEvents() {
  const events = await getEvents()

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12 lg:p-16">
      <div className="max-w-[1600px] mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="space-y-2">
            <Link href="/admin" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#EAB308] hover:translate-x-1 transition-transform mb-2">
              <ArrowLeft size={12} /> Return to Dashboard
            </Link>
            <h1 className="text-4xl font-black tracking-tighter uppercase italic leading-none">
              Events <span className="text-[#EAB308]">Manager.</span>
            </h1>
          </div>
          <Link href="/admin/events/new" className="group flex items-center gap-4 px-8 py-4 bg-[#EAB308] text-black text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-[0_10px_30px_rgba(234,179,8,0.2)]">
            <Plus size={18} /> New Event
          </Link>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-8">
           <div className="lg:col-span-1 space-y-4">
              <div className="p-8 bg-[#0a0a0a] border border-white/5 rounded-[2rem]">
                  <CalendarDays size={32} className="text-[#EAB308] mb-4" />
                  <h3 className="text-xl font-black tracking-tighter uppercase italic mb-2">Total Events</h3>
                  <p className="text-4xl font-light text-[#EAB308]">{events.length}</p>
              </div>
           </div>

           <div className="lg:col-span-3">
              <Card className="rounded-[2.5rem] border-white/5 shadow-none bg-[#0a0a0a] overflow-hidden">
                <CardHeader className="border-b border-white/5 bg-[#111]/50 p-8">
                  <CardTitle className="text-xs font-black uppercase tracking-widest text-[#EAB308] italic">Scheduled Productions</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-[#111]/30">
                      <TableRow className="hover:bg-transparent border-none">
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6 pl-10 leading-none">Event Title</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6 leading-none">Category</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6 leading-none">Date</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6 leading-none text-right pr-10">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {events.map((event: any) => (
                        <TableRow key={event.id} className="hover:bg-white/[0.02] border-b border-white/5 transition-colors group cursor-pointer">
                          <TableCell className="py-8 pl-10">
                            <Link href={`/admin/events/${event.id}`} className="block group-hover:translate-x-1 transition-transform">
                              <span className="text-base font-bold tracking-tight text-white block">{event.title}</span>
                              <span className="text-[9px] text-[#EAB308] uppercase tracking-widest font-black opacity-60 flex items-center gap-1 mt-1">
                                Click to Edit <ExternalLink size={8} />
                              </span>
                            </Link>
                          </TableCell>
                          <TableCell className="py-8">
                            <Badge variant="outline" className="text-[9px] font-black rounded-sm uppercase tracking-widest px-3 py-1 bg-zinc-900 text-zinc-400 border-white/5">
                                {event.category.replace('_', ' ')}
                            </Badge>
                          </TableCell>
                          <TableCell className="py-8 text-xs font-medium text-white/60">
                            {new Date(event.startDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                          </TableCell>
                          <TableCell className="py-8 text-right pr-10">
                            <Badge className={`text-[9px] font-black rounded-full uppercase tracking-widest px-4 py-1.5 border-none
                              ${event.status === 'PUBLISHED' ? 'bg-[#EAB308]/10 text-[#EAB308]' : 'bg-white/5 text-zinc-500'}`}>
                              {event.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
           </div>
        </div>
      </div>
    </div>
  )
}
