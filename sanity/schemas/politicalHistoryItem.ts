import { defineType, defineField } from 'sanity';

export const politicalHistoryItem = defineType({
  name: 'politicalHistoryItem',
  title: 'Political History Item',
  type: 'object',
  fields: [
    defineField({
      name: 'year',
      title: 'Year/Period',
      type: 'string',
    }),
    defineField({
      name: 'position',
      title: 'Position',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
    }),
  ],
  preview: {
    select: {
      title: 'position',
      subtitle: 'year',
    },
  },
});
