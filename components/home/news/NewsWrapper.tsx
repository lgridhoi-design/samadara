import NewsSection from "./news"
import { getNews } from "../../../lib/data"

export default async function NewsWrapper() {
  const news = await getNews()
  
  // Map Prisma model to frontend expectations if needed
  const formattedNews = news.map((item: any) => ({
    id: item.id,
    date: item.displayDate,
    title: item.title,
    description: item.description,
    image: item.image,
    link: item.link,
    tag: item.tag
  }))

  return <NewsSection initialNews={formattedNews} />
}
