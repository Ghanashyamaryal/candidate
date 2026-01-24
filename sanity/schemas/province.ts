import { defineType, defineField } from 'sanity';

export const province = defineType({
  name: 'province',
  title: 'Province',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Province Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'e.g., Koshi, Madhesh, Bagmati, Gandaki, Lumbini, Karnali, Sudurpashchim',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'capital',
      title: 'Capital City',
      type: 'string',
    }),
    defineField({
      name: 'districts',
      title: 'Districts',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'List of all districts in this province',
    }),
    defineField({
      name: 'federalSeats',
      title: 'Federal Seats',
      type: 'number',
      description: 'Number of federal parliament seats',
    }),
    defineField({
      name: 'provincialSeats',
      title: 'Provincial Seats',
      type: 'number',
      description: 'Number of provincial assembly seats',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Province number (1-7)',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'capital',
    },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle: subtitle ? `Capital: ${subtitle}` : '',
      };
    },
  },
  orderings: [
    {
      title: 'Province Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
});
