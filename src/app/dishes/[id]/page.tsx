import { DISHES } from "@/data/dishes";
import { DishDetail } from "./DishDetail";

// F5 Dish detail. All dish pages are generated at build time.
export function generateStaticParams() {
  return DISHES.map((dish) => ({ id: dish.id }));
}

export default async function DishPage({ params }: PageProps<"/dishes/[id]">) {
  const { id } = await params;
  return <DishDetail dishId={id} />;
}
