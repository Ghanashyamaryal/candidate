const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'aqkcfs7h';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01';

const endpoint = `https://${projectId}.api.sanity.io/v${apiVersion}/graphql/${dataset}/default`;

export function fetcher<TData, TVariables extends Record<string, unknown>>(
  query: string,
  variables?: TVariables,
  options?: RequestInit['headers']
): () => Promise<TData> {
  return async () => {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(options as Record<string, string>),
      },
      body: JSON.stringify({
        query,
        variables,
      }),
      next: { revalidate: 60 }, // Cache for 60 seconds
    });

    const json = await response.json();

    if (json.errors) {
      const { message } = json.errors[0] || {};
      throw new Error(message || 'Error fetching data');
    }

    return json.data;
  };
}
