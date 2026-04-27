import React from 'react'
import NewsForm from '@/components/admin/NewsForm'
import { getNewsById } from '@/lib/data'
import { notFound } from 'next/navigation'

export default async function EditNews({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const news = await getNewsById(parseInt(id))
  
  if (!news) {
    notFound()
  }

  return <NewsForm news={news} />
}
