import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "phone", type: "string", title: "Phone" }),
    defineField({ name: "address", type: "string", title: "Address" }),
    defineField({ name: "socials", type: "string", title: "Social handles" }),
    defineField({ name: "bookingUrl", type: "url", title: "Booking link (leave empty until online booking starts)" }),
    defineField({
      name: "hours",
      title: "Opening hours",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "days", type: "string", title: "Days" },
            { name: "time", type: "string", title: "Time, or Closed" },
          ],
          preview: { select: { title: "days", subtitle: "time" } },
        },
      ],
    }),
  ],
});