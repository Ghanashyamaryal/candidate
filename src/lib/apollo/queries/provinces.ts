import { gql } from '@apollo/client';

// Fragment for province
export const PROVINCE_FRAGMENT = gql`
  fragment ProvinceData on Province {
    _id
    name
    slug {
      current
    }
    capital
    districts
    federalSeats
    provincialSeats
    order
  }
`;

// Get all provinces
export const GET_ALL_PROVINCES = gql`
  ${PROVINCE_FRAGMENT}
  query GetAllProvinces {
    allProvince(sort: [{ order: ASC }]) {
      ...ProvinceData
    }
  }
`;

// Get provinces for filter dropdown (minimal data)
export const GET_PROVINCES_FOR_FILTER = gql`
  query GetProvincesForFilter {
    allProvince(sort: [{ order: ASC }]) {
      _id
      name
      districts
    }
  }
`;

// Get single province by slug
export const GET_PROVINCE_BY_SLUG = gql`
  ${PROVINCE_FRAGMENT}
  query GetProvinceBySlug($slug: String!) {
    allProvince(where: { slug: { current: { eq: $slug } } }, limit: 1) {
      ...ProvinceData
    }
  }
`;
