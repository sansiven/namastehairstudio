"use client";

import { useState } from "react";
import CategoryFilter, {
  type CategoryChoice,
} from "@/components/gallery/CategoryFilter";
import GalleryTile from "@/components/shared/GalleryTile";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import type { GalleryItem } from "@/data/gallery";

// The full gallery with a category filter. Client component because the
// filter remembers which category is selected.
export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [selected, setSelected] = useState<CategoryChoice>("All");

  // Only offer categories that have at least one photo.
  const categories = [...new Set(items.map((item) => item.category))];
  const choices: CategoryChoice[] = ["All", ...categories];

  const visibleItems =
    selected === "All"
      ? items
      : items.filter((item) => item.category === selected);

  return (
    <Section className="pt-0 md:pt-0">
      <Container>
        <CategoryFilter
          categories={choices}
          selected={selected}
          onSelect={setSelected}
        />
        <ul className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-6">
          {visibleItems.map((item, index) => (
            <li key={item.label}>
              <GalleryTile item={item} position={index} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
