import { gql } from '@apollo/client';

// Fragment for party card
export const PARTY_CARD_FRAGMENT = gql`
  fragment PartyCard on Party {
    _id
    name
    shortName
    slug {
      current
    }
    logo {
      asset {
        url
      }
    }
    color
    hexColor
    ideology
    seats
    description
  }
`;

// Fragment for full party details
export const PARTY_DETAIL_FRAGMENT = gql`
  fragment PartyDetail on Party {
    _id
    name
    shortName
    slug {
      current
    }
    logo {
      asset {
        url
      }
    }
    color
    hexColor
    ideology
    founded
    headquarters
    president
    seats
    description
    website
  }
`;

// Get all parties
export const GET_ALL_PARTIES = gql`
  ${PARTY_CARD_FRAGMENT}
  query GetAllParties {
    allParty(sort: [{ order: ASC }, { seats: DESC }]) {
      ...PartyCard
    }
  }
`;

// Get single party by slug
export const GET_PARTY_BY_SLUG = gql`
  ${PARTY_DETAIL_FRAGMENT}
  query GetPartyBySlug($slug: String!) {
    allParty(where: { slug: { current: { eq: $slug } } }, limit: 1) {
      ...PartyDetail
    }
  }
`;

// Get parties for filter dropdown (minimal data)
export const GET_PARTIES_FOR_FILTER = gql`
  query GetPartiesForFilter {
    allParty(sort: [{ seats: DESC }]) {
      _id
      name
      shortName
    }
  }
`;
