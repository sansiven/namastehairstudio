import Image from "next/image";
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

  const motion =
    "transition-all duration-700 ease-soft hover:-translate-y-1 hover:scale-[1.03] hover:shadow-xl hover:shadow-gold/25";

  return (
    <Reveal delay={delay}>
      {item.imageUrl ? (
        <div
          className={`relative aspect-[3/4] overflow-hidden ${motion} ${shape}`}
        >
          <Image
            src={`${item.imageUrl}?w=600&h=800&fit=crop&auto=format`}
            alt={item.label}
            fill
            sizes="(min-width: 768px) 25vw, 50vw"
            className="object-cover"
          />
        </div>
      ) : (
        <PhotoSlot
          label={item.label}
          tone={tone}
          className={`aspect-[3/4] ${motion} ${shape}`}
        />
      )}
    </Reveal>
  );
}
