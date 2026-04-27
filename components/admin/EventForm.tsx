'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createEvent, updateEvent, deleteEvent, uploadFile } from '@/lib/actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Trash2, Save, Sparkles, Image as ImageIcon, Calendar, Upload } from 'lucide-react'
import Link from 'next/link'

export default function EventForm({ event }: { event?: any }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const isEdit = !!event
  const [uploading, setUploading] = useState(false)

  const [formData, setFormData] = useState({
    title: event?.title || '',
    slug: event?.slug || '',
    description: event?.description || '',
    startDate: event?.startDate ? new Date(event.startDate).toISOString().slice(0, 16) : '',
    dayLabel: event?.dayLabel || '',
    dateLabel: event?.dateLabel || '',
    monthLabel: event?.monthLabel || '',
    timeLabel: event?.timeLabel || '',
    mediaUrl: event?.mediaUrl || '',
    mediaType: event?.mediaType || 'IMAGE',
    category: event?.category || 'LIVE_MUSIC',
    location: event?.location || '',
    status: event?.status || 'PUBLISHED',
    isFeatured: event?.isFeatured || false,
    pricePerTable: event?.pricePerTable || '50000',
    maxTablesPerBooking: event?.maxTablesPerBooking || '150',
  })

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const uploadData = new FormData()
      uploadData.append('file', file)
      const url = await uploadFile(uploadData)
      
      setFormData(prev => ({ 
        ...prev, 
        mediaUrl: url,
        mediaType: file.type.startsWith('video') ? 'VIDEO' : 'IMAGE'
      }))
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
        startDate: new Date(formData.startDate),
        pricePerTable: Math.round(Number(formData.pricePerTable)) || 50000,
        maxTablesPerBooking: Math.round(Number(formData.maxTablesPerBooking)) || 150,
        dateLabel: parseInt(formData.dateLabel as string),
      }

      if (isEdit) {
        await updateEvent(event.id, payload)
      } else {
        await createEvent(payload)
      }
      router.push('/admin/events')
      router.refresh()
    } catch (err) {
      console.error(err)
      alert('Failed to save event')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this event?')) return
    setLoading(true)
    try {
      await deleteEvent(event.id)
      router.push('/admin/events')
      router.refresh()
    } catch (err) {
      console.error(err)
      alert('Failed to delete event')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12 lg:p-16">
      <div className="max-w-4xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="space-y-2">
            <Link href="/admin/events" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#EAB308] hover:translate-x-1 transition-transform mb-2">
              <ArrowLeft size={12} /> Back to Listings
            </Link>
            <h1 className="text-4xl font-black tracking-tighter uppercase italic leading-none">
              {isEdit ? 'Edit' : 'New'} <span className="text-[#EAB308]">Event.</span>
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
                form="event-form"
                type="submit"
                disabled={loading || uploading}
                className="flex items-center gap-4 px-8 py-4 bg-[#EAB308] text-black text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-white transition-all shadow-[0_10px_30_rgba(234,179,8,0.2)] disabled:opacity-50"
              >
                <Save size={18} /> {loading ? 'Processing...' : uploading ? 'Uploading...' : 'Save Production'}
              </button>
          </div>
        </header>

        <form id="event-form" onSubmit={handleSubmit} className="space-y-10">
          <Section label="General Identity" icon={<Sparkles size={14} />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputGroup label="Event Title" required>
                <input
                  required
                  placeholder="e.g., Midnight Jazz Session"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all"
                />
              </InputGroup>
              <InputGroup label="Slug Identifier" required>
                <input
                  required
                  placeholder="midnight-jazz-session"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all font-mono"
                />
              </InputGroup>
            </div>

            <InputGroup label="Event Narrative" required>
              <textarea
                required
                rows={5}
                placeholder="Evoke the atmosphere of the event..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all resize-none"
              />
            </InputGroup>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputGroup label="Category">
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all appearance-none cursor-pointer"
                >
                  <option value="LIVE_MUSIC">Live Music</option>
                  <option value="TALKSHOW">Talkshow</option>
                  <option value="WORKSHOP">Workshop</option>
                  <option value="EXHIBITION">Exhibition</option>
                  <option value="OTHER">Other</option>
                </select>
              </InputGroup>
              <InputGroup label="Venue Location" required>
                <input
                  required
                  placeholder="Samadara Main Hall"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all"
                />
              </InputGroup>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputGroup label="Harga Per Meja (Rupiah)" required>
                <input
                  required
                  type="number"
                  min="0"
                  placeholder="50000"
                  value={formData.pricePerTable}
                  onChange={(e) => setFormData({ ...formData, pricePerTable: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all font-mono"
                />
              </InputGroup>
              <InputGroup label="Max Meja Per Booking" required>
                <input
                  required
                  type="number"
                  min="1"
                  max="150"
                  placeholder="150"
                  value={formData.maxTablesPerBooking}
                  onChange={(e) => setFormData({ ...formData, maxTablesPerBooking: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all font-mono"
                />
              </InputGroup>
            </div>
          </Section>

          <Section label="Chronology Details" icon={<Calendar size={14} />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputGroup label="Production Date" required>
                <input
                  type="datetime-local"
                  required
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all"
                />
              </InputGroup>
              <InputGroup label="Time Interval" required>
                <input
                  required
                  placeholder="20:00 - 23:00"
                  value={formData.timeLabel}
                  onChange={(e) => setFormData({ ...formData, timeLabel: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all"
                />
              </InputGroup>
            </div>

            <div className="grid grid-cols-3 gap-8">
              <InputGroup label="Day (ISO)" required>
                <input
                  required
                  placeholder="SAT"
                  value={formData.dayLabel}
                  onChange={(e) => setFormData({ ...formData, dayLabel: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all text-center uppercase"
                />
              </InputGroup>
              <InputGroup label="Date (DD)" required>
                <input
                  type="number"
                  required
                  placeholder="25"
                  value={formData.dateLabel}
                  onChange={(e) => setFormData({ ...formData, dateLabel: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all text-center"
                />
              </InputGroup>
              <InputGroup label="Month (MMM)" required>
                <input
                  required
                  placeholder="JAN"
                  value={formData.monthLabel}
                  onChange={(e) => setFormData({ ...formData, monthLabel: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all text-center uppercase"
                />
              </InputGroup>
            </div>
          </Section>

          <Section label="Aesthetic Media" icon={<ImageIcon size={14} />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputGroup label="Local File Upload">
                <div className="relative group">
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleFileUpload}
                    disabled={uploading}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10 disabled:cursor-not-allowed"
                  />
                  <div className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm flex items-center gap-3 group-hover:border-[#EAB308]/50 transition-all">
                    <Upload size={16} className="text-[#EAB308]" />
                    <span className="text-zinc-500">{uploading ? 'Uploading...' : 'Choose local file...'}</span>
                  </div>
                </div>
              </InputGroup>
              <InputGroup label="Asset Reference URL" required>
                <input
                  required
                  placeholder="https://assets.samadara.com/event.jpg"
                  value={formData.mediaUrl}
                  onChange={(e) => setFormData({ ...formData, mediaUrl: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all"
                />
              </InputGroup>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-4">
              <InputGroup label="Media Classification">
                <select
                  value={formData.mediaType}
                  onChange={(e) => setFormData({ ...formData, mediaType: e.target.value as any })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all appearance-none cursor-pointer"
                >
                  <option value="IMAGE">Image Portfolio</option>
                  <option value="VIDEO">Cinematic Video</option>
                </select>
              </InputGroup>
              <InputGroup label="Visibility Status">
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full bg-[#111] border border-white/5 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#EAB308] transition-all appearance-none cursor-pointer"
                >
                  <option value="PUBLISHED">Published</option>
                  <option value="DRAFT">Draft Archive</option>
                  <option value="CANCELLED">Voided</option>
                </select>
              </InputGroup>
              <label className="flex items-center gap-4 group cursor-pointer p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-[#EAB308]/30 transition-all mt-6">
                <input
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="w-5 h-5 accent-[#EAB308]"
                />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] italic text-[#EAB308]">Promote to Featured Section</span>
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

function InputGroup({ label, children, required }: { label: string, children: React.ReactNode, required?: boolean }) {
  return (
    <div className="space-y-2.5">
      <label className="text-[10px] uppercase font-black tracking-[0.2em] text-zinc-500 pl-1">
        {label} {required && <span className="text-[#EAB308]">*</span>}
      </label>
      {children}
    </div>
  )
}
