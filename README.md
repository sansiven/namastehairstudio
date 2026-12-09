# Namaste Hair Studio website

Next.js (App Router), TypeScript and Tailwind CSS. All pages currently use placeholder content.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

## Pages

| Page | Address | Page file |
|---|---|---|
| Home | `/` | `src/app/page.tsx` |
| Services | `/services` | `src/app/services/page.tsx` |
| About | `/about` | `src/app/about/page.tsx` |
| Gallery | `/gallery` | `src/app/gallery/page.tsx` |
| FAQ | `/faq` | `src/app/faq/page.tsx` |
| Contact | `/contact` | `src/app/contact/page.tsx` |

A page file only arranges components. The content and the pieces live elsewhere (below), so each file stays short.

## How the code is organised

```
src/
  app/                 Pages, layout, sitemap, robots, and the form API
  components/
    ui/                Small building blocks used everywhere (Button, Section, Wave...)
    layout/            Header, mobile menu, footer, logo
    shared/            Pieces used on more than one page (ServiceCard, BookingBanner...)
    home/              Sections of the home page
    services/          Price list pieces
    about/             Story, values, team
    gallery/           Filterable gallery
    faq/               Questions list
    contact/           Contact section and appointment form
  data/                All the words and numbers (edit content here)
  lib/                 Form checking and email sending
```

Rules the code follows:
- **Content lives in `src/data/`.** Prices, services, team, FAQs, gallery items, hours and contact details are edited there, not inside components.
- **Colours and shapes have names** in `src/app/globals.css`: `bg-cream`, `text-gold-deep`, `shape-card`, `shape-arch`. Use these instead of raw colour codes.
- **One component, one job.** A component is a short file with a clear name. If a file grows long, split it.
- **Only two kinds of component run in the browser:** the mobile menu, and the gallery filter and appointment form. Everything else is built ahead of time.

## Editing content

| To change | Edit |
|---|---|
| Phone, address, hours, booking link, menu | `src/data/site.ts` |
| Services and prices | `src/data/services.ts` |
| Stylists and values | `src/data/team.ts` |
| FAQ | `src/data/faqs.ts` |
| Gallery tiles | `src/data/gallery.ts` |
| Colours, fonts, shapes | `src/app/globals.css` |

## Before launch

1. Replace every `[PLACEHOLDER]` (search the project for `[`).
2. Swap each `PhotoSlot` for a real photo with `next/image`, keeping the same shape class.
3. Copy `.env.example` to `.env.local`, fill it in, and add the same values in Vercel.
4. Update `copyrightYear` in `src/data/site.ts` each January.
5. Add phone and address to the structured data in `src/app/page.tsx`.

## Booking (phase 2)

Paste the hosted booking link into `bookingUrl` in `src/data/site.ts`. Every Book button then opens it.

## Known to do

- The request form's spam protection is a hidden field only. Add rate limiting or a captcha before heavy traffic.
