"use client";

import { Plus, ShoppingBag } from "lucide-react";
import { Dish, formatPrice } from "@/data/menu";
import { useOrderBag } from "@/components/OrderBagProvider";
import { MagneticSticker } from "@/components/motion/primitives";

export function DishDetailActions({ dish }: { dish: Dish }) {
  const { addItem, setOpen } = useOrderBag();

  return (
    <div className="flex flex-wrap items-center gap-4 pt-4">
      <MagneticSticker
        onClick={() => addItem(dish)}
        rotate={-3}
        className="bg-[var(--yuzu)] text-[var(--sumi)] hover:bg-[var(--washi)] gap-2"
      >
        <Plus className="w-4 h-4" />
        Add to Bowl — {formatPrice(dish.price)}
      </MagneticSticker>
      <button
        onClick={() => {
          addItem(dish);
          setOpen(true);
        }}
        className="inline-flex items-center gap-2 h-14 px-7 rounded-full border border-white/25 text-[var(--washi)] font-bold uppercase text-sm tracking-wider hover:border-[var(--yuzu)] hover:text-[var(--yuzu)] active:scale-95 transition-[background-color,color,border-color,transform] duration-200"
      >
        <ShoppingBag className="w-4 h-4" />
        Order Now
      </button>
    </div>
  );
}
