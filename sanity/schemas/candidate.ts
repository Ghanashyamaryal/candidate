import { defineType, defineField } from 'sanity';

export const candidate = defineType({
  name: 'candidate',
  title: 'Candidate',
  type: 'document',
  groups: [
    { name: 'basic', title: 'Basic Info', default: true },
    { name: 'location', title: 'Location' },
    { name: 'political', title: 'Political' },
    { name: 'personal', title: 'Personal' },
    { name: 'contact', title: 'Contact' },
    { name: 'content', title: 'Content' },
    { name: 'financial', title: 'Financial' },
    { name: 'display', title: 'Display' },
  ],
  fields: [
    // Basic Info
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      group: 'basic',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'basic',
      options: { source: 'name', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Profile Image',
      type: 'image',
      group: 'basic',
      options: { hotspot: true },
    }),

    // Location
    defineField({
      name: 'province',
      title: 'Province',
      type: 'reference',
      to: [{ type: 'province' }],
      group: 'location',
    }),
    defineField({
      name: 'district',
      title: 'District',
      type: 'string',
      group: 'location',
    }),
    defineField({
      name: 'constituency',
      title: 'Constituency',
      type: 'string',
      group: 'location',
      description: 'e.g., Kathmandu-1, Lalitpur-2',
    }),

    // Political
    defineField({
      name: 'party',
      title: 'Political Party',
      type: 'reference',
      to: [{ type: 'party' }],
      group: 'political',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'position',
      title: 'Current Position',
      type: 'string',
      group: 'political',
      options: {
        list: [
          { title: 'Prime Minister', value: 'Prime Minister' },
          { title: 'Former Prime Minister', value: 'Former Prime Minister' },
          { title: 'Deputy Prime Minister', value: 'Deputy Prime Minister' },
          { title: 'Minister', value: 'Minister' },
          { title: 'Member of Parliament', value: 'Member of Parliament' },
          { title: 'Provincial Assembly Member', value: 'Provincial Assembly Member' },
          { title: 'Party President', value: 'Party President' },
          { title: 'Party Chairman', value: 'Party Chairman' },
          { title: 'Political Leader', value: 'Political Leader' },
          { title: 'Candidate', value: 'Candidate' },
        ],
      },
    }),
    defineField({
      name: 'politicalHistory',
      title: 'Political History',
      type: 'array',
      group: 'political',
      of: [{ type: 'politicalHistoryItem' }],
    }),

    // Personal
    defineField({
      name: 'age',
      title: 'Age',
      type: 'number',
      group: 'personal',
    }),
    defineField({
      name: 'dob',
      title: 'Date of Birth',
      type: 'date',
      group: 'personal',
    }),
    defineField({
      name: 'education',
      title: 'Education',
      type: 'string',
      group: 'personal',
      description: 'Highest degree e.g., PhD in Political Science',
    }),
    defineField({
      name: 'experience',
      title: 'Experience',
      type: 'string',
      group: 'personal',
      description: 'e.g., 25+ years in politics',
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'string',
      group: 'personal',
    }),

    // Contact
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'website',
      title: 'Website',
      type: 'url',
      group: 'contact',
    }),
    defineField({
      name: 'facebook',
      title: 'Facebook',
      type: 'url',
      group: 'contact',
    }),
    defineField({
      name: 'twitter',
      title: 'Twitter/X',
      type: 'url',
      group: 'contact',
    }),

    // Content
    defineField({
      name: 'bio',
      title: 'Biography',
      type: 'text',
      group: 'content',
      rows: 6,
    }),
    defineField({
      name: 'manifesto',
      title: 'Manifesto / Key Promises',
      type: 'array',
      group: 'content',
      of: [{ type: 'string' }],
      description: 'List of election promises and policy positions',
    }),
    defineField({
      name: 'achievements',
      title: 'Key Achievements',
      type: 'array',
      group: 'content',
      of: [{ type: 'string' }],
    }),

    // Financial
    defineField({
      name: 'assetDeclaration',
      title: 'Asset Declaration',
      type: 'assetDeclaration',
      group: 'financial',
    }),
    defineField({
      name: 'criminalRecord',
      title: 'Criminal Record',
      type: 'string',
      group: 'financial',
      initialValue: 'None',
      description: 'Criminal record status or "None"',
    }),

    // Display
    defineField({
      name: 'featured',
      title: 'Featured Candidate',
      type: 'boolean',
      group: 'display',
      initialValue: false,
      description: 'Show on homepage featured section',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'display',
      description: 'Lower numbers appear first',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'party.name',
      media: 'image',
      position: 'position',
    },
    prepare({ title, subtitle, media, position }) {
      return {
        title,
        subtitle: `${subtitle || ''} ${position ? `• ${position}` : ''}`.trim(),
        media,
      };
    },
  },
  orderings: [
    {
      title: 'Name A-Z',
      name: 'nameAsc',
      by: [{ field: 'name', direction: 'asc' }],
    },
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
    {
      title: 'Featured First',
      name: 'featuredFirst',
      by: [{ field: 'featured', direction: 'desc' }],
    },
  ],
});
