import MenuGrid from "./MenuGrid";
import { getMenuCategories } from "../../../lib/data";

export default async function MenuWrapper() {
  const categories = await getMenuCategories();
  
  const formattedCategories = categories.map((cat: any, idx: number) => ({
    id: (idx + 1).toString().padStart(2, '0'),
    title: cat.title,
    subtitle: cat.subtitle,
    description: cat.description,
    image: cat.image
  }));

  return (
    <section 
      className="py-20 md:py-40 bg-[#080808] text-champagne relative overflow-hidden"
      suppressHydrationWarning
    >
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full -z-10" />
      <MenuGrid initialCategories={formattedCategories} />
    </section>
  );
}
