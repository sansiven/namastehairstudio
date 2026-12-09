"use client";

import { useState } from "react";
import CategoryFilter, {
  type CategoryChoice,
} from "@/components/gallery/CategoryFilter";
import GalleryTile from "@/components/shared/GalleryTile";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { galleryCategories, galleryItems } from "@/data/gallery";

const choices: CategoryChoice[] = ["All", ...galleryCategories];

// The full gallery with a category filter. Client component because the
// filter remembers which category is selected.
export default function GalleryGrid() {
  const [selected, setSelected] = useState<CategoryChoice>("All");

  const visibleItems =
    selected === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selected);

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
