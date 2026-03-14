import { defineField, defineType } from "sanity";

export const category = defineType({
    name: 'category',
    title: 'Category',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Category Title',
            type: 'string',
        }),
        defineField({
            name: 'slug',
            title: 'Category Slug',
            type: 'slug',
            options: { source: 'title' },
        }),
    ]
})