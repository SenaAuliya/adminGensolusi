import {defineField, defineType} from 'sanity'

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Project Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Project Image',
      type: 'image',
      options: {hotspot: true}, // Sangat disarankan untuk desain responsif
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference', // Mengubah string menjadi referensi
      to: [{type: 'category'}], // Merujuk ke dokumen kategori di atas
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'desc',
      title: 'Short Description',
      type: 'text', // Menggunakan text untuk deskripsi yang lebih panjang
      rows: 3,
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'body',
      title: 'Project Details',
      type: 'array',
      of: [{type: 'block'}, {type: 'image'}],
    }),
  ],
})
