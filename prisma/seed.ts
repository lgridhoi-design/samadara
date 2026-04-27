import { PrismaClient, MediaType, EventCategory, EventStatus } from '@prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import "dotenv/config";

const url = process.env.DATABASE_URL
if (!url) throw new Error("DATABASE_URL is not defined")
const adapter = new PrismaMariaDb(url)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Seeding data...')

  await prisma.booking.deleteMany()
  await prisma.news.deleteMany()
  await prisma.menuItem.deleteMany()
  await prisma.menuCategory.deleteMany()
  await prisma.event.deleteMany()

  // Seed Events
  await prisma.event.createMany({
    data: [
      {
        title: 'Omar Siarief Live',
        slug: 'omar-siarief-live',
        description: 'An exclusive live performance by Omar Siarief. Don\'t miss this special night of soulful music.',
        startDate: new Date('2026-03-20T20:00:00Z'),
        dayLabel: 'FRI',
        dateLabel: 20,
        monthLabel: 'MAR',
        timeLabel: '20:00 - 23:00',
        mediaUrl: '/asset/event-acoustic.jpg',
        mediaType: MediaType.IMAGE,
        category: EventCategory.LIVE_MUSIC,
        location: 'Samadara Main Hall',
        status: EventStatus.PUBLISHED,
        isFeatured: true,
        pricePerTable: 50000,
      },
      {
        title: 'Break The Night with Una',
        slug: 'break-the-night-una',
        description: 'Get ready for an energetic night with Una. A fusion of electronic beats and pop.',
        startDate: new Date('2026-03-25T21:00:00Z'),
        dayLabel: 'WED',
        dateLabel: 25,
        monthLabel: 'MAR',
        timeLabel: '21:00 - 01:00',
        mediaUrl: '/asset/event-acoustic.jpg',
        mediaType: MediaType.IMAGE,
        category: EventCategory.LIVE_MUSIC,
        location: 'Samadara Space',
        status: EventStatus.PUBLISHED,
        isFeatured: false,
      }
    ]
  })


  // Seed Menu Categories & Items
  await prisma.menuCategory.create({
    data: {
      code: 'COFFEE',
      title: 'Our Signature Coffee',
      subtitle: 'Premium Beans',
      description: 'Carefully selected beans from across Indonesia.',
      image: '/asset/coffee-hero.jpg',
      displayOrder: 1,
      items: {
        create: [
          {
            name: 'Samadara Latte',
            description: 'Our signature house-blend latte with a secret twist.',
            price: 35000,
            image: '/asset/coffee-hero.jpg',
          },
          {
            name: 'V60 Manual Brew',
            description: 'Single origin beans brewed to perfection.',
            price: 40000,
            image: '/asset/coffee-hero.jpg',
          }
        ]
      }
    }
  })

  await prisma.menuCategory.create({
    data: {
      code: 'FOOD',
      title: 'Delectable Bites',
      subtitle: 'Authentic Flavor',
      description: 'Satisfying meals prepared with fresh ingredients.',
      image: '/asset/menujos.jpeg',
      displayOrder: 2,
      items: {
        create: [
          {
            name: 'Truffle Fries',
            description: 'Crispy fries tossed in truffle oil and parmesan.',
            price: 45000,
            image: '/asset/menujos.jpeg',
          },
          {
            name: 'Samadara Fried Rice',
            description: 'Traditional fried rice with chicken, egg, and crackers.',
            price: 55000,
            image: '/asset/menujos.jpeg',
          }
        ]
      }
    }
  })

  // Seed News
  await prisma.news.createMany({
    data: [
      {
        title: 'Samadara Expands to New Location',
        description: 'We are excited to announce our second branch opening next month.',
        image: '/asset/news-featured.jpg',
        link: '/news/expansion',
        tag: 'ANNIVERSARY',
        publishedAt: new Date('2024-02-15'),
        displayDate: 'FEB 15, 2024',
        isFeatured: true,
      },
      {
        title: 'How We Source Our Beans',
        description: 'A deep dive into our direct-trade partnership with local farmers.',
        image: '/asset/news.jpeg',
        link: '/news/sourcing',
        tag: 'STORY',
        publishedAt: new Date('2024-02-10'),
        displayDate: 'FEB 10, 2024',
        isFeatured: false,
      }
    ]
  })

  console.log('Seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
