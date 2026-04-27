'use client'

import React, { Suspense } from 'react'
import MenuItemForm from '@/components/admin/MenuItemForm'
import { useSearchParams } from 'next/navigation'

function NewMenuItemContent() {
  const searchParams = useSearchParams()
  const categoryId = searchParams.get('categoryId')
  
  return <MenuItemForm categoryId={categoryId ? parseInt(categoryId) : 0} />
}

export default function NewMenuItem() {
  return (
    <Suspense fallback={<div className="p-8 uppercase text-xs font-bold tracking-widest text-zinc-400">Loading form...</div>}>
      <NewMenuItemContent />
    </Suspense>
  )
}
