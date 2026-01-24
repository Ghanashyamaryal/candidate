import { defineType, defineField } from 'sanity';

export const assetDeclaration = defineType({
  name: 'assetDeclaration',
  title: 'Asset Declaration',
  type: 'object',
  fields: [
    defineField({
      name: 'property',
      title: 'Property',
      type: 'string',
      description: 'e.g., Rs. 5 Crore',
    }),
    defineField({
      name: 'cash',
      title: 'Cash',
      type: 'string',
      description: 'e.g., Rs. 50 Lakh',
    }),
    defineField({
      name: 'investments',
      title: 'Investments',
      type: 'string',
      description: 'e.g., Rs. 2 Crore',
    }),
    defineField({
      name: 'vehicles',
      title: 'Vehicles',
      type: 'string',
      description: 'e.g., 2 Vehicles',
    }),
    defineField({
      name: 'loans',
      title: 'Loans',
      type: 'string',
      description: 'e.g., Rs. 1 Crore',
    }),
  ],
});
