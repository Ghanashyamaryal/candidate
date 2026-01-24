import { gql } from '@apollo/client';

// Fragment for blog post card
export const BLOG_POST_CARD_FRAGMENT = gql`
  fragment BlogPostCard on BlogPost {
    _id
    title
    slug {
      current
    }
    excerpt
    featuredImage {
      asset {
        url
      }
    }
    category
    publishedAt
    readTime
    featured
    author {
      _id
      name
      image {
        asset {
          url
        }
      }
    }
  }
`;

// Fragment for full blog post
export const BLOG_POST_DETAIL_FRAGMENT = gql`
  fragment BlogPostDetail on BlogPost {
    _id
    title
    slug {
      current
    }
    excerpt
    featuredImage {
      asset {
        url
      }
    }
    category
    publishedAt
    readTime
    contentRaw
    author {
      _id
      name
      bio
      image {
        asset {
          url
        }
      }
    }
  }
`;

// Get all blog posts
export const GET_ALL_BLOG_POSTS = gql`
  ${BLOG_POST_CARD_FRAGMENT}
  query GetAllBlogPosts {
    allBlogPost(sort: [{ publishedAt: DESC }]) {
      ...BlogPostCard
    }
  }
`;

// Get featured blog posts
export const GET_FEATURED_BLOG_POSTS = gql`
  ${BLOG_POST_CARD_FRAGMENT}
  query GetFeaturedBlogPosts {
    allBlogPost(
      where: { featured: { eq: true } }
      sort: [{ publishedAt: DESC }]
      limit: 3
    ) {
      ...BlogPostCard
    }
  }
`;

// Get latest blog posts
export const GET_LATEST_BLOG_POSTS = gql`
  ${BLOG_POST_CARD_FRAGMENT}
  query GetLatestBlogPosts($limit: Int = 3) {
    allBlogPost(sort: [{ publishedAt: DESC }], limit: $limit) {
      ...BlogPostCard
    }
  }
`;

// Get blog post by slug
export const GET_BLOG_POST_BY_SLUG = gql`
  ${BLOG_POST_DETAIL_FRAGMENT}
  query GetBlogPostBySlug($slug: String!) {
    allBlogPost(where: { slug: { current: { eq: $slug } } }, limit: 1) {
      ...BlogPostDetail
    }
  }
`;

// Get blog posts by category
export const GET_BLOG_POSTS_BY_CATEGORY = gql`
  ${BLOG_POST_CARD_FRAGMENT}
  query GetBlogPostsByCategory($category: String!) {
    allBlogPost(
      where: { category: { eq: $category } }
      sort: [{ publishedAt: DESC }]
    ) {
      ...BlogPostCard
    }
  }
`;

// Get all authors
export const GET_ALL_AUTHORS = gql`
  query GetAllAuthors {
    allAuthor {
      _id
      name
      slug {
        current
      }
      bio
      image {
        asset {
          url
        }
      }
    }
  }
`;
