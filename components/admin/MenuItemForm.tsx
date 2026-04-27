'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createMenuItem, updateMenuItem, deleteMenuItem, uploadFile } from '@/lib/actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Trash2, Save, ShoppingBag, DollarSign, Image as ImageIcon, Upload } from 'lucide-react'
import Link from 'next/link'

export default function MenuItemForm({ item, categoryId }: { item?: any, categoryId?: number }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const isEdit = !!item

  const [formData, setFormData] = useState({
    name: item?.name || '',
    description: item?.description || '',
    price: item?.price || 0,
    image: item?.image || '',
    categoryId: item?.categoryId || categoryId || 0,
    isAvailable: item?.isAvailable ?? true,
  })

  const [uploading, setUploading] = useState(false)

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const uploadData = new FormData()
      uploadData.append('file', file)
      const url = await uploadFile(uploadData)
      setFormData(prev => ({ ...prev, image: url }))
    } catch (err) {
      console.error(err)
      alert('Failed to upload file')
    } finally {
      setUploading(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      if (isEdit) {
        await updateMenuItem(item.id, formData)
      } else {
        await createMenuItem(formData)
      }
      router.push('/admin/menu')
      router.refresh()
    } catch (err) {
      console.error(err)
      alert('Failed to save menu item')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this menu item?')) return
    setLoading(true)
    try {
      await deleteMenuItem(item.id)
      router.push('/admin/menu')
      router.refresh()
    } catch (err) {
      console.error(err)
      alert('Failed to delete menu item')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12 lg:p-16">
      <div className="max-w-4xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="space-y-2">
            <Link href="/admin/menu" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#EAB308] hover:translate-x-1 transition-transform mb-2">
              <ArrowLeft size={12} /> Back to Studio
            </Link>
            <h1 className="text-4xl font-black tracking-tighter uppercase italic leading-none">
              {isEdit ? 'Modify' : 'Create'} <span className="text-[#EAB308]">Product.</span>
            </h1>
          </div>
          
          <div className="flex gap-4">
             {isEdit && (
               <button
                 type="button"
                 onClick={handleDelete}
                 disabled={loading || uploading}
                 className="p-4 bg-white/5 border border-white/5 rounded-2xl text-red-500 hover:bg-red-500/10 hover:border-red-500/30 transition-all disabled:opacity-50"
               >
                 <Trash2 size={20} />
               </button>
             )}
             <button
                form="item-form"
                type="submit"
                disabled={loading || uploading}
                className="flex items-center gap-4 px-8 py-4 bg-[#EAB308] text-black text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-[0_10px_30px_rgba(234,179,8,0.2)] disabled:opacity-50"
              >
                <Save size={18} /> {loading ? 'Saving...' : uploading ? 'Uploading...' : 'Publish Product'}
              </button>
          </div>
        </header>

        <form id="item-form" onSubmit={handleSubmit} className="space-y-10">
          <Section label="Product Essence" icon={<ShoppingBag size={14} />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputGroup label="Product Name" required>
                <input
                  required
                  placeholder="e.g., Signature Cold Brew"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all"
                />
              </InputGroup>
              <InputGroup label="Unit Price (K)" required icon={<DollarSign size={12} />}>
                <input
                  type="number"
                  required
                  placeholder="35"
                  value={formData.price || ''}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value === '' ? 0 : Math.round(Number(e.target.value)) })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all font-serif italic font-bold"
                />
              </InputGroup>
            </div>

            <InputGroup label="Flavor Narrative">
              <textarea
                rows={3}
                placeholder="Evoke the taste of this creation..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all resize-none"
              />
            </InputGroup>
          </Section>

          <Section label="Visual & Availability" icon={<ImageIcon size={14} />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <InputGroup label="Local File Upload">
                <div className="relative group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    disabled={uploading}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10 disabled:cursor-not-allowed"
                  />
                  <div className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm flex items-center gap-3 group-hover:border-[#EAB308]/50 transition-all">
                    <Upload size={16} className="text-[#EAB308]" />
                    <span className="text-zinc-500">{uploading ? 'Uploading...' : 'Choose local image...'}</span>
                  </div>
                </div>
              </InputGroup>
              <InputGroup label="Product Image Asset URL">
                <input
                  placeholder="https://assets.samadara.com/menu/item.jpg"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all"
                />
              </InputGroup>
            </div>
            <label className="flex items-center gap-4 group cursor-pointer p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-[#EAB308]/30 transition-all mt-6">
              <input
                type="checkbox"
                checked={formData.isAvailable}
                onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                className="w-5 h-5 accent-[#EAB308]"
              />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] italic text-[#EAB308]">Direct Availability</span>
            </label>
          </Section>

          <input type="hidden" value={formData.categoryId} />
        </form>
      </div>
    </div>
  )
}

function Section({ label, icon, children }: { label: string, icon: React.ReactNode, children: React.ReactNode }) {
  return (
    <Card className="rounded-[2.5rem] border-white/5 shadow-none bg-[#0a0a0a] overflow-hidden">
      <CardHeader className="border-b border-white/5 bg-[#111]/30 p-8 flex flex-row items-center gap-3">
        <div className="p-2 bg-[#EAB308]/10 text-[#EAB308] rounded-lg">{icon}</div>
        <CardTitle className="text-xs font-black uppercase tracking-widest text-zinc-400 italic">{label}</CardTitle>
      </CardHeader>
      <CardContent className="p-8 space-y-8">
        {children}
      </CardContent>
    </Card>
  )
}

function InputGroup({ label, children, required, icon }: { label: string, children: React.ReactNode, required?: boolean, icon?: React.ReactNode }) {
  return (
    <div className="space-y-2.5">
      <label className="text-[10px] uppercase font-black tracking-[0.2em] text-zinc-500 pl-1 flex items-center gap-2">
        {icon}
        {label} {required && <span className="text-[#EAB308]">*</span>}
      </label>
      {children}
    </div>
  )
}
