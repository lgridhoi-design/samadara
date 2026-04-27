'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createMenuCategory, updateMenuCategory, deleteMenuCategory, uploadFile } from '@/lib/actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Trash2, Save, Tags, Layout, Hash, Upload } from 'lucide-react'
import Link from 'next/link'

export default function MenuCategoryForm({ category }: { category?: any }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const isEdit = !!category

  const [formData, setFormData] = useState({
    code: category?.code || '',
    title: category?.title || '',
    subtitle: category?.subtitle || '',
    description: category?.description || '',
    image: category?.image || '',
    isActive: category?.isActive ?? true,
    displayOrder: category?.displayOrder || 0,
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
        await updateMenuCategory(category.id, formData)
      } else {
        await createMenuCategory(formData)
      }
      router.push('/admin/menu')
      router.refresh()
    } catch (err) {
      console.error(err)
      alert('Failed to save category')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this category? All items in it will also be affected.')) return
    setLoading(true)
    try {
      await deleteMenuCategory(category.id)
      router.push('/admin/menu')
      router.refresh()
    } catch (err) {
      console.error(err)
      alert('Failed to delete category')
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
              {isEdit ? 'Refine' : 'Define'} <span className="text-[#EAB308]">Category.</span>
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
                form="category-form"
                type="submit"
                disabled={loading || uploading}
                className="flex items-center gap-4 px-8 py-4 bg-[#EAB308] text-black text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-[0_10px_30px_rgba(234,179,8,0.2)] disabled:opacity-50"
              >
                <Save size={18} /> {loading ? 'Saving...' : uploading ? 'Uploading...' : 'Publish Category'}
              </button>
          </div>
        </header>

        <form id="category-form" onSubmit={handleSubmit} className="space-y-10">
          <Section label="Classification Core" icon={<Tags size={14} />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputGroup label="Category Title" required>
                <input
                  required
                  placeholder="e.g., Signature Cocktails"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all"
                />
              </InputGroup>
              <InputGroup label="System Code" required>
                <input
                  required
                  placeholder="cocktails-sig"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all font-mono uppercase"
                />
              </InputGroup>
            </div>
            
            <InputGroup label="Editorial Subtitle" required>
              <input
                required
                placeholder="Exquisite blends for fine moments"
                value={formData.subtitle}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all italic"
              />
            </InputGroup>

            <InputGroup label="Aesthetic Description" required>
              <textarea
                required
                rows={3}
                placeholder="Describe the essence of this category..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all resize-none"
              />
            </InputGroup>
          </Section>

          <Section label="Display & Presentation" icon={<Layout size={14} />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
              <InputGroup label="Banner Asset URL" required>
                <input
                  required
                  placeholder="https://assets.samadara.com/menu/banner.jpg"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all"
                />
              </InputGroup>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-2">
              <InputGroup label="Sequence Order" icon={<Hash size={12} />}>
                <input
                  type="number"
                  required
                  value={formData.displayOrder}
                  onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all text-center"
                />
              </InputGroup>
              <label className="flex items-center gap-4 group cursor-pointer p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-[#EAB308]/30 transition-all mt-6">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="w-5 h-5 accent-[#EAB308]"
                />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] italic text-[#EAB308]">Active in Public Menu</span>
              </label>
            </div>
          </Section>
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
