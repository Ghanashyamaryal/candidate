// Sanity Image Asset
export interface SanityImage {
  asset: {
    url: string;
  } | null;
}

// Sanity Slug
export interface SanitySlug {
  current: string;
}

// Political Party
export interface Party {
  _id: string;
  name: string;
  shortName: string;
  slug: SanitySlug;
  logo: SanityImage | null;
  color: string | null;
  hexColor: string | null;
  ideology: string | null;
  founded: string | null;
  headquarters: string | null;
  president: string | null;
  seats: number | null;
  description: string | null;
  website: string | null;
  order: number | null;
}

// Province
export interface Province {
  _id: string;
  name: string;
  slug: SanitySlug;
  capital: string | null;
  districts: string[] | null;
  federalSeats: number | null;
  provincialSeats: number | null;
  order: number | null;
}

// Political History Entry
export interface PoliticalHistoryEntry {
  year: string;
  position: string;
  description: string | null;
}

// Asset Declaration
export interface AssetDeclaration {
  property: string | null;
  cash: string | null;
  investments: string | null;
  vehicles: string | null;
  loans: string | null;
}

// Candidate (Card View - minimal data)
export interface CandidateCard {
  _id: string;
  name: string;
  slug: SanitySlug;
  image: SanityImage | null;
  position: string | null;
  education: string | null;
  experience: string | null;
  constituency: string | null;
  district: string | null;
  party: Pick<Party, '_id' | 'name' | 'shortName' | 'color' | 'hexColor'> | null;
  province: Pick<Province, '_id' | 'name'> | null;
}

// Candidate (Full Detail)
export interface Candidate extends CandidateCard {
  age: number | null;
  dob: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  facebook: string | null;
  twitter: string | null;
  bio: string | null;
  manifesto: string[] | null;
  achievements: string[] | null;
  criminalRecord: string | null;
  featured: boolean | null;
  assetDeclaration: AssetDeclaration | null;
  politicalHistory: PoliticalHistoryEntry[] | null;
  party: Party | null;
}

// Author
export interface Author {
  _id: string;
  name: string;
  slug: SanitySlug | null;
  image: SanityImage | null;
  bio: string | null;
}

// Blog Post (Card View)
export interface BlogPostCard {
  _id: string;
  title: string;
  slug: SanitySlug;
  excerpt: string | null;
  featuredImage: SanityImage | null;
  category: string | null;
  publishedAt: string | null;
  readTime: string | null;
  featured: boolean | null;
  author: Pick<Author, '_id' | 'name' | 'image'> | null;
}

// Blog Post (Full Detail)
export interface BlogPost extends BlogPostCard {
  contentRaw: unknown; // Portable Text content
  author: Author | null;
}

// Query Response Types
export interface GetAllCandidatesResponse {
  allCandidate: CandidateCard[];
}

export interface GetCandidateBySlugResponse {
  allCandidate: Candidate[];
}

export interface GetFeaturedCandidatesResponse {
  allCandidate: CandidateCard[];
}

export interface GetAllPartiesResponse {
  allParty: Party[];
}

export interface GetPartyBySlugResponse {
  allParty: Party[];
}

export interface GetPartiesForFilterResponse {
  allParty: Pick<Party, '_id' | 'name' | 'shortName'>[];
}

export interface GetAllProvincesResponse {
  allProvince: Province[];
}

export interface GetProvincesForFilterResponse {
  allProvince: Pick<Province, '_id' | 'name' | 'districts'>[];
}

export interface GetAllBlogPostsResponse {
  allBlogPost: BlogPostCard[];
}

export interface GetBlogPostBySlugResponse {
  allBlogPost: BlogPost[];
}

export interface GetLatestBlogPostsResponse {
  allBlogPost: BlogPostCard[];
}
