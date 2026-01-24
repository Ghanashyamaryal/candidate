import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client/core';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const apiVersion = '2024-01-01';

// Sanity GraphQL endpoint
const SANITY_GRAPHQL_ENDPOINT = `https://${projectId}.api.sanity.io/v${apiVersion}/graphql/${dataset}/default`;

const httpLink = new HttpLink({
  uri: SANITY_GRAPHQL_ENDPOINT,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apolloClient = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          allCandidate: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
          allParty: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
          allProvince: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
          allBlogPost: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
        },
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
    },
    query: {
      fetchPolicy: 'cache-first',
    },
  },
});

// For server-side usage (no cache)
export function createServerApolloClient() {
  return new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache(),
    defaultOptions: {
      query: {
        fetchPolicy: 'no-cache',
      },
    },
  });
}
