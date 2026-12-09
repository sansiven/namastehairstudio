import type { PriceItem } from "@/data/services";

// One line of a price list: name and description on the left, price on the right.
export default function PriceRow({ item }: { item: PriceItem }) {
  return (
    <li className="flex items-baseline justify-between gap-6 border-b border-sand-300 py-4 last:border-0">
      <div>
        <p className="font-medium text-ink">{item.name}</p>
        <p className="text-[15px]">{item.description}</p>
      </div>
      <p className="shrink-0 font-medium text-gold-text">{item.price}</p>
    </li>
  );
}
