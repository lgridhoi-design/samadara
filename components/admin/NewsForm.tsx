'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createNews, updateNews, deleteNews, uploadFile } from '@/lib/actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Trash2, Save, Newspaper, Globe, Star, Hash, Calendar, Upload } from 'lucide-react'
import Link from 'next/link'

export default function NewsForm({ news }: { news?: any }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const isEdit = !!news

  const [formData, setFormData] = useState({
    title: news?.title || '',
    description: news?.description || '',
    image: news?.image || '',
    link: news?.link || '',
    tag: news?.tag || 'NEWS',
    publishedAt: news?.publishedAt ? new Date(news.publishedAt).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10),
    displayDate: news?.displayDate || '',
    isFeatured: news?.isFeatured ?? false,
    isActive: news?.isActive ?? true,
    displayOrder: news?.displayOrder || 0,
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
      const payload = {
        ...formData,
        publishedAt: new Date(formData.publishedAt),
      }
      
      if (isEdit) {
        await updateNews(news.id, payload)
      } else {
        await createNews(payload)
      }
      router.push('/admin/news')
      router.refresh()
    } catch (err) {
      console.error(err)
      alert('Failed to save article')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this article?')) return
    setLoading(true)
    try {
      await deleteNews(news.id)
      router.push('/admin/news')
      router.refresh()
    } catch (err) {
      console.error(err)
      alert('Failed to delete article')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12 lg:p-16">
      <div className="max-w-4xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="space-y-2">
            <Link href="/admin/news" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#EAB308] hover:translate-x-1 transition-transform mb-2">
              <ArrowLeft size={12} /> Back to Journal
            </Link>
            <h1 className="text-4xl font-black tracking-tighter uppercase italic leading-none">
              {isEdit ? 'Revision' : 'Draft'} <span className="text-[#EAB308]">Article.</span>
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
                form="news-form"
                type="submit"
                disabled={loading || uploading}
                className="flex items-center gap-4 px-8 py-4 bg-[#EAB308] text-black text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-[0_10px_30px_rgba(234,179,8,0.2)] disabled:opacity-50"
              >
                <Save size={18} /> {loading ? 'Saving...' : uploading ? 'Uploading...' : 'Publish Story'}
              </button>
          </div>
        </header>

        <form id="news-form" onSubmit={handleSubmit} className="space-y-10">
          <Section label="Editorial Content" icon={<Newspaper size={14} />}>
            <InputGroup label="Headline Message" required>
              <input
                required
                placeholder="The Dawn of a New Aesthetic Era"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all font-bold tracking-tight"
              />
            </InputGroup>

            <InputGroup label="Story Content" required>
              <textarea
                required
                rows={6}
                placeholder="Weave the narrative of your story..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all resize-none leading-relaxed"
              />
            </InputGroup>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputGroup label="Classification Tag" required>
                <input
                  required
                  placeholder="STORY"
                  value={formData.tag}
                  onChange={(e) => setFormData({ ...formData, tag: e.target.value.toUpperCase() })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all font-mono tracking-widest uppercase"
                />
              </InputGroup>
              <InputGroup label="External Reference (URL)" icon={<Globe size={12} />}>
                <input
                  placeholder="https://press.site.com/featured-story"
                  value={formData.link}
                  onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all"
                />
              </InputGroup>
            </div>
          </Section>

          <Section label="Timeline & Presentation" icon={<Calendar size={14} />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
              <InputGroup label="Local Image Upload">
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
              <InputGroup label="Hero Image Asset URL" required>
                <input
                  required
                  placeholder="https://assets.samadara.com/news/main.jpg"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all"
                />
              </InputGroup>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputGroup label="Historical Timestamp" required>
                <input
                  type="date"
                  required
                  value={formData.publishedAt}
                  onChange={(e) => setFormData({ ...formData, publishedAt: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all"
                />
              </InputGroup>
              <InputGroup label="Legacy Date Label" required>
                <input
                  required
                  placeholder="FEB 15, 2024"
                  value={formData.displayDate}
                  onChange={(e) => setFormData({ ...formData, displayDate: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all uppercase tracking-widest font-black"
                />
              </InputGroup>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center pt-4">
              <label className="flex items-center gap-4 group cursor-pointer p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-[#EAB308]/30 transition-all">
                <input
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="w-5 h-5 accent-[#EAB308]"
                />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] italic text-[#EAB308] flex items-center gap-2">
                  <Star size={10} className={formData.isFeatured ? 'fill-[#EAB308]' : ''} />
                  Featured Story
                </span>
              </label>

              <label className="flex items-center gap-4 group cursor-pointer p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/30 transition-all">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="w-5 h-5 accent-white"
                />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] italic text-white/50 group-hover:text-white transition-colors">Visible to Public</span>
              </label>

              <InputGroup label="Editorial Priority" icon={<Hash size={12} />}>
                <input
                  type="number"
                  value={formData.displayOrder}
                  onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all text-center"
                />
              </InputGroup>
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
