import { cacheLife, cacheTag } from "next/cache";
import { faqs as fallbackFaqs, type Faq } from "@/data/faqs";
import { client } from "./client";
import {
  featuredServices as fallbackFeatured,
  serviceGroups as fallbackGroups,
  type Service,
  type ServiceGroup,
} from "@/data/services";
import { teamMembers as fallbackTeam, type TeamMember } from "@/data/team";
import {
  galleryItems as fallbackGallery,
  type GalleryItem,
} from "@/data/gallery";
import { openingHours as fallbackHours, site } from "@/data/site";

// Tag names must match the document type. In getFaqs the tag is "faq",
// which equals _type. Use the same rule for every query ("serviceGroup", "teamMember", "siteSettings").
export async function getFaqs(): Promise<Faq[]> {
  "use cache";
  cacheTag("faq"); // must match the document type, so the webhook can refresh it
  cacheLife("max"); // keep it until the webhook says it changed

  const result = await client.fetch<Faq[]>(
    `*[_type == "faq"] | order(order asc) { question, answer }`,
  );

  // Until the studio has content, keep showing the data file.
  return result.length > 0 ? result : fallbackFaqs;
}

export async function getFeaturedServices(): Promise<Service[]> {
  "use cache";
  cacheTag("featuredService");
  cacheLife("max");

  const result = await client.fetch<Omit<Service, "number">[]>(
    `*[_type == "featuredService"] | order(order asc) { title, description, price }`,
  );
  if (result.length === 0) return fallbackFeatured;

  // The number (01, 02, ...) comes from the position, so the owner never types it.
  return result.map((service, index) => ({
    ...service,
    number: String(index + 1).padStart(2, "0"),
  }));
}

export async function getServiceGroups(): Promise<ServiceGroup[]> {
  "use cache";
  cacheTag("serviceGroup");
  cacheLife("max");

  const result = await client.fetch<ServiceGroup[]>(
    `*[_type == "serviceGroup"] | order(order asc) {
      title,
      intro,
      "items": coalesce(items, [])
    }`,
  );
  return result.length > 0 ? result : fallbackGroups;
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  "use cache";
  cacheTag("teamMember");
  cacheLife("max");

  const result = await client.fetch<TeamMember[]>(
    `*[_type == "teamMember"] | order(order asc) { name, role, bio }`,
  );
  return result.length > 0 ? result : fallbackTeam;
}

export type SiteSettings = {
  phone: string;
  address: string;
  socials: string;
  bookHref: string;
  callHref: string;
  openingHours: { days: string; time: string }[];
};

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag("siteSettings");
  cacheLife("max");

  const raw = await client.fetch<{
    phone?: string | null;
    address?: string | null;
    socials?: string | null;
    bookingUrl?: string | null;
    hours?: { days: string; time: string }[] | null;
  } | null>(
    `*[_id == "siteSettings"][0] { phone, address, socials, bookingUrl, hours }`,
  );

  // Any field left empty in the studio falls back to the data file.
  const phone = raw?.phone || site.phone;
  const digits = phone.replace(/[^\d+]/g, "");

  return {
    phone,
    address: raw?.address || site.address,
    socials: raw?.socials || site.socials,
    bookHref: raw?.bookingUrl || site.bookingUrl || "/contact",
    // Becomes a tap-to-call link once there is a real number.
    callHref: /\d/.test(phone) ? `tel:${digits}` : "/contact",
    openingHours: raw?.hours?.length ? raw.hours : fallbackHours,
  };
}

export async function getServiceOptions(): Promise<string[]> {
  const services = await getFeaturedServices();
  return [...services.map((service) => service.title), "Something else"];
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  "use cache";
  cacheTag("galleryItem");
  cacheLife("max");

  const result = await client.fetch<GalleryItem[]>(
    `*[_type == "galleryItem"] | order(order asc) {
      label,
      category,
      "imageUrl": image.asset->url
    }`,
  );
  return result.length > 0 ? result : fallbackGallery;
}
