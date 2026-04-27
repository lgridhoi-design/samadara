import React from 'react'
import MenuItemForm from '@/components/admin/MenuItemForm'
import { getMenuItemById } from '@/lib/data'
import { notFound } from 'next/navigation'

export default async function EditMenuItem({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const item = await getMenuItemById(parseInt(id))
  
  if (!item) {
    notFound()
  }

  return <MenuItemForm item={item} />
}
