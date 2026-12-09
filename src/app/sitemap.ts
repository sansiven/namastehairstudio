import type { MetadataRoute } from "next";
import { nav, site } from "@/data/site";

// Lists the home page and every page in the main menu.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", ...nav.map((item) => item.href)];
  return pages.map((path) => ({ url: `${site.url}${path}` }));
}
