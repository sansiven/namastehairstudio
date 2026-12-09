// The studio's details. Anything in [SQUARE BRACKETS] is a placeholder
// to replace before launch.

export const site = {
  name: "Namaste Hair Studio",
  tagline: "Look good. Feel great.",
  description:
    "A warm, unhurried hair studio for cuts, colour and skin care. Look good, feel great.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  copyrightYear: "2026", // update each January

  phone: "[PHONE]",
  phoneHref: "", // for example "tel:+9779800000000"
  address: "[YOUR ADDRESS]",
  socials: "[YOUR HANDLES]",

  // Booking phase 2: paste the hosted booking link here and every
  // Book button will open it.
  bookingUrl: "",
};

export const bookHref = site.bookingUrl || "/contact";
export const callHref = site.phoneHref || "/contact";

export const openingHours = [
  { days: "Monday to Friday", time: "[OPENING HOURS]" },
  { days: "Saturday", time: "[OPENING HOURS]" },
  { days: "Sunday", time: "[OPENING HOURS]" },
];

export const nav = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];
