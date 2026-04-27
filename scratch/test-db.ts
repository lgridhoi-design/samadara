import { PrismaClient } from '@prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import 'dotenv/config'

async function testConnection() {
  console.log("Testing connection with URL:", process.env.DATABASE_URL)
  
  const adapter = new PrismaMariaDb(process.env.DATABASE_URL!)
  const prisma = new PrismaClient({ adapter })

  try {
    const count = await prisma.event.count()
    console.log("Connection successful! Event count:", count)
  } catch (error) {
    console.error("Connection failed:", error)
  } finally {
    await prisma.$disconnect()
  }
}

testConnection()
