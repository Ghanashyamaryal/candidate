import { gql } from '@apollo/client';

// Fragment for candidate card (list view)
export const CANDIDATE_CARD_FRAGMENT = gql`
  fragment CandidateCard on Candidate {
    _id
    name
    slug {
      current
    }
    image {
      asset {
        url
      }
    }
    position
    education
    experience
    constituency
    district
    party {
      _id
      name
      shortName
      color
      hexColor
    }
    province {
      _id
      name
    }
  }
`;

// Fragment for full candidate details
export const CANDIDATE_DETAIL_FRAGMENT = gql`
  fragment CandidateDetail on Candidate {
    _id
    name
    slug {
      current
    }
    image {
      asset {
        url
      }
    }
    position
    education
    experience
    constituency
    district
    age
    dob
    address
    phone
    email
    website
    facebook
    twitter
    bio
    manifesto
    achievements
    criminalRecord
    featured
    assetDeclaration {
      property
      cash
      investments
      vehicles
      loans
    }
    politicalHistory {
      year
      position
      description
    }
    party {
      _id
      name
      shortName
      color
      hexColor
      logo {
        asset {
          url
        }
      }
    }
    province {
      _id
      name
    }
  }
`;

// Get all candidates (with optional filters)
export const GET_ALL_CANDIDATES = gql`
  ${CANDIDATE_CARD_FRAGMENT}
  query GetAllCandidates {
    allCandidate(sort: [{ order: ASC }, { name: ASC }]) {
      ...CandidateCard
    }
  }
`;

// Get featured candidates
export const GET_FEATURED_CANDIDATES = gql`
  ${CANDIDATE_CARD_FRAGMENT}
  query GetFeaturedCandidates {
    allCandidate(where: { featured: { eq: true } }, sort: [{ order: ASC }], limit: 4) {
      ...CandidateCard
    }
  }
`;

// Get single candidate by slug
export const GET_CANDIDATE_BY_SLUG = gql`
  ${CANDIDATE_DETAIL_FRAGMENT}
  query GetCandidateBySlug($slug: String!) {
    allCandidate(where: { slug: { current: { eq: $slug } } }, limit: 1) {
      ...CandidateDetail
    }
  }
`;

// Get candidates filtered by party
export const GET_CANDIDATES_BY_PARTY = gql`
  ${CANDIDATE_CARD_FRAGMENT}
  query GetCandidatesByParty($partyId: ID!) {
    allCandidate(
      where: { party: { _id: { eq: $partyId } } }
      sort: [{ order: ASC }, { name: ASC }]
    ) {
      ...CandidateCard
    }
  }
`;

// Get candidates filtered by province
export const GET_CANDIDATES_BY_PROVINCE = gql`
  ${CANDIDATE_CARD_FRAGMENT}
  query GetCandidatesByProvince($provinceId: ID!) {
    allCandidate(
      where: { province: { _id: { eq: $provinceId } } }
      sort: [{ order: ASC }, { name: ASC }]
    ) {
      ...CandidateCard
    }
  }
`;

// Get candidates for comparison
export const GET_CANDIDATES_FOR_COMPARE = gql`
  ${CANDIDATE_DETAIL_FRAGMENT}
  query GetCandidatesForCompare($ids: [ID!]!) {
    allCandidate(where: { _id: { in: $ids } }) {
      ...CandidateDetail
    }
  }
`;
