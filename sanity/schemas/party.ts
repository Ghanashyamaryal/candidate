import { defineType, defineField } from 'sanity';

export const party = defineType({
  name: 'party',
  title: 'Political Party',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Party Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shortName',
      title: 'Short Name / Abbreviation',
      type: 'string',
      validation: (Rule) => Rule.required().max(15),
      description: 'e.g., NC, UML, RSP',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'shortName', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Party Logo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'color',
      title: 'Party Color (Tailwind)',
      type: 'string',
      description: 'Tailwind class e.g., bg-red-500, bg-blue-600',
    }),
    defineField({
      name: 'hexColor',
      title: 'Party Color (Hex)',
      type: 'string',
      description: 'Hex color e.g., #DC2626',
    }),
    defineField({
      name: 'ideology',
      title: 'Political Ideology',
      type: 'string',
      description: 'e.g., Democratic Socialism, Liberal Democracy',
    }),
    defineField({
      name: 'founded',
      title: 'Year Founded',
      type: 'string',
    }),
    defineField({
      name: 'headquarters',
      title: 'Headquarters',
      type: 'string',
    }),
    defineField({
      name: 'president',
      title: 'Party President/Chairman',
      type: 'string',
    }),
    defineField({
      name: 'seats',
      title: 'Parliament Seats',
      type: 'number',
      description: 'Current number of seats in parliament',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'website',
      title: 'Official Website',
      type: 'url',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'shortName',
      media: 'logo',
    },
  },
  orderings: [
    {
      title: 'Seats (High to Low)',
      name: 'seatsDesc',
      by: [{ field: 'seats', direction: 'desc' }],
    },
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
});
