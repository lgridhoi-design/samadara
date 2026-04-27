import prisma from "@/lib/prisma"

export async function getEvents() {
  return await prisma.event.findMany({
    orderBy: { startDate: 'desc' }
  })
}

export async function getMenuCategories() {
  return await prisma.menuCategory.findMany({
    include: { items: true },
    orderBy: { displayOrder: 'asc' }
  }) 
}

export async function getNews() {
  return await prisma.news.findMany({
    orderBy: { publishedAt: 'desc' }
  })
}

export async function getEventById(id: number) {
  if (!id || isNaN(id)) return null
  return await prisma.event.findUnique({ where: { id } })
}

export async function getMenuCategoryById(id: number) {
  if (!id || isNaN(id)) return null
  return await prisma.menuCategory.findUnique({ 
    where: { id },
    include: { items: true }
  })
}

export async function getMenuItemById(id: number) {
  if (!id || isNaN(id)) return null
  return await prisma.menuItem.findUnique({ where: { id } })
}

export async function getNewsById(id: number) {
  if (!id || isNaN(id)) return null
  return await prisma.news.findUnique({ where: { id } })
}

export async function getBookings() {
  return await prisma.booking.findMany({
    include: {
      event: true,
    },
    orderBy: { createdAt: 'desc' }
  })
}

