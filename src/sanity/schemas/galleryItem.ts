import { defineField, defineType } from "sanity";

export const galleryItem = defineType({
  name: "galleryItem",
  title: "Gallery photo",
  type: "document",
  fields: [
    defineField({
      name: "image",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "label",
      title: "Caption (also the photo description for screen readers)",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      type: "string",
      options: { list: ["Cuts", "Skin", "Studio"], layout: "radio" },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "order", type: "number", title: "Order on the page" }),
  ],
});
