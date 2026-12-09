import type { GalleryCategory } from "@/data/gallery";

export type CategoryChoice = GalleryCategory | "All";

type Props = {
  categories: CategoryChoice[];
  selected: CategoryChoice;
  onSelect: (category: CategoryChoice) => void;
};

// Row of buttons for narrowing the gallery to one category.
export default function CategoryFilter({ categories, selected, onSelect }: Props) {
  return (
    <ul className="mb-10 flex flex-wrap justify-center gap-2.5">
      {categories.map((category) => {
        const isSelected = category === selected;
        return (
          <li key={category}>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(category)}
              className={`min-h-11 rounded-full border-2 px-6 font-medium transition-colors ${
                isSelected
                  ? "border-gold-deep bg-gold-deep text-ivory"
                  : "border-gold text-ink hover:bg-cream"
              }`}
            >
              {category}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
