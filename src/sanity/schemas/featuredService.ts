import { defineField, defineType } from "sanity";

export const featuredService = defineType({
  name: "featuredService",
  title: "Home page service",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({
      name: "price",
      type: "string",
      title: "Price, for example From $15",
    }),
    defineField({ name: "order", type: "number", title: "Order on the page" }),
  ],
});
