import React from "react"
import { getMenuCategories } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"
import { Plus, ArrowLeft, UtensilsCrossed, Edit3 } from "lucide-react"

export default async function ManageMenu() {
  const categories = await getMenuCategories()

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12 lg:p-16">
      <div className="max-w-[1600px] mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="space-y-2">
            <Link href="/admin" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#EAB308] hover:translate-x-1 transition-transform mb-2">
              <ArrowLeft size={12} /> Return to Dashboard
            </Link>
            <h1 className="text-4xl font-black tracking-tighter uppercase italic leading-none">
              Menu <span className="text-[#EAB308]">Studio.</span>
            </h1>
          </div>
          <Link href="/admin/menu/categories/new" className="group flex items-center gap-4 px-8 py-4 bg-[#EAB308] text-black text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-[0_10px_30px_rgba(234,179,8,0.2)]">
            <Plus size={18} /> New Category
          </Link>
        </header>

        <div className="space-y-12">
          {categories.map((category: any) => (
            <div key={category.id} className="space-y-6">
              <div className="flex items-center justify-between px-4">
                <div className="flex items-center gap-4">
                  <div className="w-1.5 h-8 bg-[#EAB308] rounded-full" />
                  <div>
                    <h2 className="text-2xl font-black tracking-tighter uppercase italic">{category.title}</h2>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold font-mono">{category.code}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <Link href={`/admin/menu/categories/${category.id}`} className="text-[10px] font-black uppercase tracking-widest text-[#EAB308] border-b border-[#EAB308]/20 pb-0.5 hover:border-[#EAB308] transition-all flex items-center gap-1.5">
                    <Edit3 size={12} /> Edit Category
                  </Link>
                  <Link href={`/admin/menu/items/new?categoryId=${category.id}`} className="text-[10px] font-black uppercase tracking-widest text-white border-b border-white/20 pb-0.5 hover:border-white transition-all flex items-center gap-1.5">
                    <Plus size={12} /> Add Item
                  </Link>
                </div>
              </div>

              <Card className="rounded-[2.5rem] border-white/5 shadow-none bg-[#0a0a0a] overflow-hidden">
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-[#111]/50 border-b border-white/5">
                      <TableRow className="hover:bg-transparent border-none">
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6 pl-10">Item Nomenclature</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6">Value (K)</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-zinc-500 py-6 pr-10 text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {category.items.map((item: any) => (
                        <TableRow key={item.id} className="hover:bg-white/[0.02] border-b border-white/5 transition-colors group">
                          <TableCell className="py-8 pl-10">
                            <span className="text-base font-bold tracking-tight text-white block group-hover:translate-x-1 transition-transform">{item.name}</span>
                            <span className="text-[9px] text-zinc-500 uppercase tracking-[0.2em] font-medium block mt-1">{item.description || 'No description provided'}</span>
                          </TableCell>
                          <TableCell className="py-8">
                            <span className="text-base font-serif italic font-black text-[#EAB308]">{item.price.toLocaleString()}</span>
                          </TableCell>
                          <TableCell className="py-8 pr-10 text-right">
                            <Link href={`/admin/menu/items/${item.id}`} className="inline-flex items-center gap-2 px-6 py-2 bg-white/5 text-white text-[9px] font-black uppercase tracking-widest rounded-full hover:bg-[#EAB308] hover:text-black transition-all">
                              Edit Product
                            </Link>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
