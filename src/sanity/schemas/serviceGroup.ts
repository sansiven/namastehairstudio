import { defineField, defineType } from "sanity";

export const serviceGroup = defineType({
  name: "serviceGroup",
  title: "Service group",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "intro", type: "string" }),
    defineField({ name: "order", type: "number", title: "Order on the page" }),
    defineField({
      name: "items",
      title: "Services",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "name", type: "string", title: "Name" },
            { name: "description", type: "string", title: "Description" },
            { name: "price", type: "string", title: "Price, for example From $15" },
          ],
          preview: { select: { title: "name", subtitle: "price" } },
        },
      ],
    }),
  ],
});