import React from 'react'
import MenuCategoryForm from '@/components/admin/MenuCategoryForm'
import { getMenuCategoryById } from '@/lib/data'
import { notFound } from 'next/navigation'

export default async function EditCategory({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const category = await getMenuCategoryById(parseInt(id))
  
  if (!category) {
    notFound()
  }

  return <MenuCategoryForm category={category} />
}
