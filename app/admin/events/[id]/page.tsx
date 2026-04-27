import React from 'react'
import EventForm from '@/components/admin/EventForm'
import { getEventById } from '@/lib/data'
import { notFound } from 'next/navigation'

export default async function EditEvent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const event = await getEventById(parseInt(id))
  
  if (!event) {
    notFound()
  }

  return <EventForm event={event} />
}
