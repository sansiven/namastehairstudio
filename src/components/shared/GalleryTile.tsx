import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";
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
  // Tiles in the same row appear one after another (0, 100, 200, 300 ms).
  const delay = (position % 4) * 100;

  return (
    <Reveal delay={delay}>
      <PhotoSlot
        label={item.label}
        tone={tone}
        className={`aspect-[3/4] transition-all duration-700 ease-soft hover:-translate-y-1 hover:scale-[1.03] hover:shadow-xl hover:shadow-gold/25 ${shape}`}
      />
    </Reveal>
  );
}
