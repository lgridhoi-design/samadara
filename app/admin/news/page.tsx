import React from "react"
import { getNews } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/shadcn/ui/badge"
import Link from "next/link"
import { Plus, ArrowLeft, Newspaper, Edit, Star } from "lucide-react"

export default async function ManageNews() {
  const news = await getNews()

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12 lg:p-16">
      <div className="max-w-[1600px] mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="space-y-2">
            <Link href="/admin" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#EAB308] hover:translate-x-1 transition-transform mb-2">
              <ArrowLeft size={12} /> Return to Dashboard
            </Link>
            <h1 className="text-4xl font-black tracking-tighter uppercase italic leading-none">
              Press <span className="text-[#EAB308]">Journal.</span>
            </h1>
          </div>
          <Link href="/admin/news/new" className="group flex items-center gap-4 px-8 py-4 bg-[#EAB308] text-black text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-[0_10px_30px_rgba(234,179,8,0.2)]">
            <Plus size={18} /> New Article
          </Link>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
           <div className="lg:col-span-1 space-y-6">
              <div className="p-8 bg-[#0a0a0a] border border-white/5 rounded-[2rem]">
                  <Newspaper size={32} className="text-[#EAB308] mb-4" />
                  <h3 className="text-xl font-black tracking-tighter uppercase italic mb-2">Total Stories</h3>
                  <p className="text-4xl font-light text-[#EAB308]">{news.length}</p>
              </div>
           </div>

           <div className="lg:col-span-3">
              <Card className="rounded-[2.5rem] border-white/5 shadow-none bg-[#0a0a0a] overflow-hidden">
                <CardHeader className="border-b border-white/5 bg-[#111]/50 p-8">
                  <CardTitle className="text-xs font-black uppercase tracking-widest text-[#EAB308] italic">Editorial Content</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-[#111]/30">
                      <TableRow className="hover:bg-transparent border-none">
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6 pl-10">Headline</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6">Classification</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6">Release Date</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6 pr-10 text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {news.map((item: any) => (
                        <TableRow key={item.id} className="hover:bg-white/[0.02] border-b border-white/5 transition-colors group">
                          <TableCell className="py-8 pl-10">
                            <div className="flex items-center gap-3">
                              {item.isFeatured && <Star size={12} className="text-[#EAB308] fill-[#EAB308]" />}
                              <span className="text-base font-bold tracking-tight text-white group-hover:text-[#EAB308] transition-colors">{item.title}</span>
                            </div>
                          </TableCell>
                          <TableCell className="py-8">
                            <Badge variant="outline" className="text-[9px] font-black rounded-sm uppercase tracking-widest px-3 py-1 bg-zinc-900 text-zinc-400 border-white/5">
                                {item.tag}
                            </Badge>
                          </TableCell>
                          <TableCell className="py-8 text-xs font-medium text-white/60">
                            {item.displayDate}
                          </TableCell>
                          <TableCell className="py-8 pr-10 text-right">
                            <Link href={`/admin/news/${item.id}`} className="inline-flex items-center gap-2 px-6 py-2 bg-white/5 text-white text-[9px] font-black uppercase tracking-widest rounded-full hover:bg-white hover:text-black transition-all">
                              Edit Article
                            </Link>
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
