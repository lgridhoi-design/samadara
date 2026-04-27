import NewsEventSlider from "./event";
import { getEvents } from "../../../lib/data";

export default async function EventWrapper() {
  const events = await getEvents();
  
  const formattedEvents = events.map((event: any) => ({
    id: event.id,
    title: event.title,
    description: event.description,
    date: event.dateLabel.toString(),
    day: event.dayLabel,
    month: event.monthLabel,
    time: event.timeLabel,
    media: event.mediaUrl,
    type: event.mediaType.toLowerCase() as "image" | "video",
    category: event.category.replace('_', ' '),
    location: event.location,
    color: "#EAB308" // Default color or can be derived
  }));

  return <NewsEventSlider initialEvents={formattedEvents} />;
}
