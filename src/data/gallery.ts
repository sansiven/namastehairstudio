export type GalleryCategory = "Cuts" | "Colour" | "Skin" | "Studio";

export type GalleryItem = {
  label: string;
  category: GalleryCategory;
  imageUrl?: string | null; // set when the photo comes from Sanity
};

export const galleryCategories: GalleryCategory[] = ["Cuts", "Skin", "Studio"];

// Placeholder tiles. Each becomes a real photo later.
export const galleryItems: GalleryItem[] = [
  { label: "Cut and style", category: "Cuts" },
  { label: "Facial and skin", category: "Skin" },
  { label: "Studio interior", category: "Studio" },
  { label: "Layered cut", category: "Cuts" },
  { label: "Brow shaping", category: "Skin" },
  { label: "Reception", category: "Studio" },
  { label: "Blow dry", category: "Cuts" },
  { label: "Hydrating facial", category: "Skin" },
  { label: "Styling station", category: "Studio" },
];

// The home page shows the first four tiles.
export const galleryPreview = galleryItems.slice(0, 4);
