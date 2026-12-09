import PhotoSlot from "@/components/ui/PhotoSlot";
import type { GalleryItem } from "@/data/gallery";

// Four shapes and four tints that repeat down the gallery.
const shapes = ["shape-dome", "shape-leaf", "shape-bowl", "shape-leaf-reverse"];
const tones = ["medium", "light", "deep", "medium"] as const;

export default function GalleryTile({
  item,
  position,
}: {
  item: GalleryItem;
  position: number; // 0-based place in the grid, picks the shape
}) {
  const shape = shapes[position % shapes.length];
  const tone = tones[position % tones.length];

  return (
    <PhotoSlot
      label={item.label}
      tone={tone}
      className={`aspect-[3/4] ${shape}`}
    />
  );
}
