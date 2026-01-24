export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';

// Used for server-side fetching
export const token = process.env.SANITY_API_READ_TOKEN;

// Check if we're in a valid Sanity environment
export const useCdn = process.env.NODE_ENV === 'production';
