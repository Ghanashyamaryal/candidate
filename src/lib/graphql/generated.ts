import { useQuery, useSuspenseQuery, UseQueryOptions, UseSuspenseQueryOptions } from '@tanstack/react-query';
import { fetcher } from './fetcher';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Date: { input: any; output: any; }
  DateTime: { input: any; output: any; }
  JSON: { input: any; output: any; }
};

export type AssetDeclaration = {
  __typename?: 'AssetDeclaration';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  /** e.g., Rs. 50 Lakh */
  cash?: Maybe<Scalars['String']['output']>;
  /** e.g., Rs. 2 Crore */
  investments?: Maybe<Scalars['String']['output']>;
  /** e.g., Rs. 1 Crore */
  loans?: Maybe<Scalars['String']['output']>;
  /** e.g., Rs. 5 Crore */
  property?: Maybe<Scalars['String']['output']>;
  /** e.g., 2 Vehicles */
  vehicles?: Maybe<Scalars['String']['output']>;
};

export type AssetDeclarationFilter = {
  _key?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  cash?: InputMaybe<StringFilter>;
  investments?: InputMaybe<StringFilter>;
  loans?: InputMaybe<StringFilter>;
  property?: InputMaybe<StringFilter>;
  vehicles?: InputMaybe<StringFilter>;
};

export type AssetDeclarationSorting = {
  _key?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  cash?: InputMaybe<SortOrder>;
  investments?: InputMaybe<SortOrder>;
  loans?: InputMaybe<SortOrder>;
  property?: InputMaybe<SortOrder>;
  vehicles?: InputMaybe<SortOrder>;
};

export type Author = Document & {
  __typename?: 'Author';
  /** Date the document was created */
  _createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** Document ID */
  _id?: Maybe<Scalars['ID']['output']>;
  _key?: Maybe<Scalars['String']['output']>;
  /** Current document revision */
  _rev?: Maybe<Scalars['String']['output']>;
  /** Document type */
  _type?: Maybe<Scalars['String']['output']>;
  /** Date the document was last modified */
  _updatedAt?: Maybe<Scalars['DateTime']['output']>;
  bio?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Image>;
  name?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Slug>;
};

export type AuthorFilter = {
  /** Apply filters on document level */
  _?: InputMaybe<Sanity_DocumentFilter>;
  _createdAt?: InputMaybe<DatetimeFilter>;
  _id?: InputMaybe<IdFilter>;
  _key?: InputMaybe<StringFilter>;
  _rev?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  _updatedAt?: InputMaybe<DatetimeFilter>;
  bio?: InputMaybe<StringFilter>;
  image?: InputMaybe<ImageFilter>;
  name?: InputMaybe<StringFilter>;
  slug?: InputMaybe<SlugFilter>;
};

export type AuthorSorting = {
  _createdAt?: InputMaybe<SortOrder>;
  _id?: InputMaybe<SortOrder>;
  _key?: InputMaybe<SortOrder>;
  _rev?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  _updatedAt?: InputMaybe<SortOrder>;
  bio?: InputMaybe<SortOrder>;
  image?: InputMaybe<ImageSorting>;
  name?: InputMaybe<SortOrder>;
  slug?: InputMaybe<SlugSorting>;
};

export type Block = {
  __typename?: 'Block';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  children?: Maybe<Array<Maybe<Span>>>;
  level?: Maybe<Scalars['Float']['output']>;
  listItem?: Maybe<Scalars['String']['output']>;
  style?: Maybe<Scalars['String']['output']>;
};

export type BlockOrImage = Block | Image;

export type BlogPost = Document & {
  __typename?: 'BlogPost';
  /** Date the document was created */
  _createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** Document ID */
  _id?: Maybe<Scalars['ID']['output']>;
  _key?: Maybe<Scalars['String']['output']>;
  /** Current document revision */
  _rev?: Maybe<Scalars['String']['output']>;
  /** Document type */
  _type?: Maybe<Scalars['String']['output']>;
  /** Date the document was last modified */
  _updatedAt?: Maybe<Scalars['DateTime']['output']>;
  author?: Maybe<Author>;
  category?: Maybe<Scalars['String']['output']>;
  contentRaw?: Maybe<Scalars['JSON']['output']>;
  /** Short summary for blog listing */
  excerpt?: Maybe<Scalars['String']['output']>;
  /** Show on homepage */
  featured?: Maybe<Scalars['Boolean']['output']>;
  featuredImage?: Maybe<Image>;
  publishedAt?: Maybe<Scalars['DateTime']['output']>;
  /** e.g., "8 min read" */
  readTime?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Slug>;
  title?: Maybe<Scalars['String']['output']>;
};

export type BlogPostFilter = {
  /** Apply filters on document level */
  _?: InputMaybe<Sanity_DocumentFilter>;
  _createdAt?: InputMaybe<DatetimeFilter>;
  _id?: InputMaybe<IdFilter>;
  _key?: InputMaybe<StringFilter>;
  _rev?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  _updatedAt?: InputMaybe<DatetimeFilter>;
  author?: InputMaybe<AuthorFilter>;
  category?: InputMaybe<StringFilter>;
  excerpt?: InputMaybe<StringFilter>;
  featured?: InputMaybe<BooleanFilter>;
  featuredImage?: InputMaybe<ImageFilter>;
  publishedAt?: InputMaybe<DatetimeFilter>;
  readTime?: InputMaybe<StringFilter>;
  slug?: InputMaybe<SlugFilter>;
  title?: InputMaybe<StringFilter>;
};

export type BlogPostSorting = {
  _createdAt?: InputMaybe<SortOrder>;
  _id?: InputMaybe<SortOrder>;
  _key?: InputMaybe<SortOrder>;
  _rev?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  _updatedAt?: InputMaybe<SortOrder>;
  category?: InputMaybe<SortOrder>;
  excerpt?: InputMaybe<SortOrder>;
  featured?: InputMaybe<SortOrder>;
  featuredImage?: InputMaybe<ImageSorting>;
  publishedAt?: InputMaybe<SortOrder>;
  readTime?: InputMaybe<SortOrder>;
  slug?: InputMaybe<SlugSorting>;
  title?: InputMaybe<SortOrder>;
};

export type BooleanFilter = {
  /** Checks if the value is equal to the given input. */
  eq?: InputMaybe<Scalars['Boolean']['input']>;
  /** Checks if the value is defined. */
  is_defined?: InputMaybe<Scalars['Boolean']['input']>;
  /** Checks if the value is not equal to the given input. */
  neq?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Candidate = Document & {
  __typename?: 'Candidate';
  /** Date the document was created */
  _createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** Document ID */
  _id?: Maybe<Scalars['ID']['output']>;
  _key?: Maybe<Scalars['String']['output']>;
  /** Current document revision */
  _rev?: Maybe<Scalars['String']['output']>;
  /** Document type */
  _type?: Maybe<Scalars['String']['output']>;
  /** Date the document was last modified */
  _updatedAt?: Maybe<Scalars['DateTime']['output']>;
  achievements?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  address?: Maybe<Scalars['String']['output']>;
  age?: Maybe<Scalars['Float']['output']>;
  assetDeclaration?: Maybe<AssetDeclaration>;
  bio?: Maybe<Scalars['String']['output']>;
  /** e.g., Kathmandu-1, Lalitpur-2 */
  constituency?: Maybe<Scalars['String']['output']>;
  /** Criminal record status or "None" */
  criminalRecord?: Maybe<Scalars['String']['output']>;
  district?: Maybe<Scalars['String']['output']>;
  dob?: Maybe<Scalars['Date']['output']>;
  /** Highest degree e.g., PhD in Political Science */
  education?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  /** e.g., 25+ years in politics */
  experience?: Maybe<Scalars['String']['output']>;
  facebook?: Maybe<Scalars['String']['output']>;
  /** Show on homepage featured section */
  featured?: Maybe<Scalars['Boolean']['output']>;
  image?: Maybe<Image>;
  manifesto?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  name?: Maybe<Scalars['String']['output']>;
  /** Lower numbers appear first */
  order?: Maybe<Scalars['Float']['output']>;
  party?: Maybe<Party>;
  phone?: Maybe<Scalars['String']['output']>;
  politicalHistory?: Maybe<Array<Maybe<PoliticalHistoryItem>>>;
  position?: Maybe<Scalars['String']['output']>;
  province?: Maybe<Province>;
  slug?: Maybe<Slug>;
  twitter?: Maybe<Scalars['String']['output']>;
  website?: Maybe<Scalars['String']['output']>;
};

export type CandidateFilter = {
  /** Apply filters on document level */
  _?: InputMaybe<Sanity_DocumentFilter>;
  _createdAt?: InputMaybe<DatetimeFilter>;
  _id?: InputMaybe<IdFilter>;
  _key?: InputMaybe<StringFilter>;
  _rev?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  _updatedAt?: InputMaybe<DatetimeFilter>;
  address?: InputMaybe<StringFilter>;
  age?: InputMaybe<FloatFilter>;
  assetDeclaration?: InputMaybe<AssetDeclarationFilter>;
  bio?: InputMaybe<StringFilter>;
  constituency?: InputMaybe<StringFilter>;
  criminalRecord?: InputMaybe<StringFilter>;
  district?: InputMaybe<StringFilter>;
  dob?: InputMaybe<DateFilter>;
  education?: InputMaybe<StringFilter>;
  email?: InputMaybe<StringFilter>;
  experience?: InputMaybe<StringFilter>;
  facebook?: InputMaybe<StringFilter>;
  featured?: InputMaybe<BooleanFilter>;
  image?: InputMaybe<ImageFilter>;
  name?: InputMaybe<StringFilter>;
  order?: InputMaybe<FloatFilter>;
  party?: InputMaybe<PartyFilter>;
  phone?: InputMaybe<StringFilter>;
  position?: InputMaybe<StringFilter>;
  province?: InputMaybe<ProvinceFilter>;
  slug?: InputMaybe<SlugFilter>;
  twitter?: InputMaybe<StringFilter>;
  website?: InputMaybe<StringFilter>;
};

export type CandidateSorting = {
  _createdAt?: InputMaybe<SortOrder>;
  _id?: InputMaybe<SortOrder>;
  _key?: InputMaybe<SortOrder>;
  _rev?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  _updatedAt?: InputMaybe<SortOrder>;
  address?: InputMaybe<SortOrder>;
  age?: InputMaybe<SortOrder>;
  assetDeclaration?: InputMaybe<AssetDeclarationSorting>;
  bio?: InputMaybe<SortOrder>;
  constituency?: InputMaybe<SortOrder>;
  criminalRecord?: InputMaybe<SortOrder>;
  district?: InputMaybe<SortOrder>;
  dob?: InputMaybe<SortOrder>;
  education?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  experience?: InputMaybe<SortOrder>;
  facebook?: InputMaybe<SortOrder>;
  featured?: InputMaybe<SortOrder>;
  image?: InputMaybe<ImageSorting>;
  name?: InputMaybe<SortOrder>;
  order?: InputMaybe<SortOrder>;
  phone?: InputMaybe<SortOrder>;
  position?: InputMaybe<SortOrder>;
  slug?: InputMaybe<SlugSorting>;
  twitter?: InputMaybe<SortOrder>;
  website?: InputMaybe<SortOrder>;
};

export type CrossDatasetReference = {
  __typename?: 'CrossDatasetReference';
  _dataset?: Maybe<Scalars['String']['output']>;
  _key?: Maybe<Scalars['String']['output']>;
  _projectId?: Maybe<Scalars['String']['output']>;
  _ref?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  _weak?: Maybe<Scalars['Boolean']['output']>;
};

export type CrossDatasetReferenceFilter = {
  _dataset?: InputMaybe<StringFilter>;
  _key?: InputMaybe<StringFilter>;
  _projectId?: InputMaybe<StringFilter>;
  _ref?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  _weak?: InputMaybe<BooleanFilter>;
};

export type CrossDatasetReferenceSorting = {
  _dataset?: InputMaybe<SortOrder>;
  _key?: InputMaybe<SortOrder>;
  _projectId?: InputMaybe<SortOrder>;
  _ref?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  _weak?: InputMaybe<SortOrder>;
};

export type DateFilter = {
  /** Checks if the value is equal to the given input. */
  eq?: InputMaybe<Scalars['Date']['input']>;
  /** Checks if the value is greater than the given input. */
  gt?: InputMaybe<Scalars['Date']['input']>;
  /** Checks if the value is greater than or equal to the given input. */
  gte?: InputMaybe<Scalars['Date']['input']>;
  /** Checks if the value is defined. */
  is_defined?: InputMaybe<Scalars['Boolean']['input']>;
  /** Checks if the value is lesser than the given input. */
  lt?: InputMaybe<Scalars['Date']['input']>;
  /** Checks if the value is lesser than or equal to the given input. */
  lte?: InputMaybe<Scalars['Date']['input']>;
  /** Checks if the value is not equal to the given input. */
  neq?: InputMaybe<Scalars['Date']['input']>;
};

export type DatetimeFilter = {
  /** Checks if the value is equal to the given input. */
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  /** Checks if the value is greater than the given input. */
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  /** Checks if the value is greater than or equal to the given input. */
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  /** Checks if the value is defined. */
  is_defined?: InputMaybe<Scalars['Boolean']['input']>;
  /** Checks if the value is lesser than the given input. */
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  /** Checks if the value is lesser than or equal to the given input. */
  lte?: InputMaybe<Scalars['DateTime']['input']>;
  /** Checks if the value is not equal to the given input. */
  neq?: InputMaybe<Scalars['DateTime']['input']>;
};

/** A Sanity document */
export type Document = {
  /** Date the document was created */
  _createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** Document ID */
  _id?: Maybe<Scalars['ID']['output']>;
  /** Current document revision */
  _rev?: Maybe<Scalars['String']['output']>;
  /** Document type */
  _type?: Maybe<Scalars['String']['output']>;
  /** Date the document was last modified */
  _updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type DocumentFilter = {
  /** Apply filters on document level */
  _?: InputMaybe<Sanity_DocumentFilter>;
  _createdAt?: InputMaybe<DatetimeFilter>;
  _id?: InputMaybe<IdFilter>;
  _rev?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  _updatedAt?: InputMaybe<DatetimeFilter>;
};

export type DocumentSorting = {
  _createdAt?: InputMaybe<SortOrder>;
  _id?: InputMaybe<SortOrder>;
  _rev?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  _updatedAt?: InputMaybe<SortOrder>;
};

export type File = {
  __typename?: 'File';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  asset?: Maybe<SanityFileAsset>;
};

export type FileFilter = {
  _key?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  asset?: InputMaybe<SanityFileAssetFilter>;
};

export type FileSorting = {
  _key?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
};

export type FloatFilter = {
  /** Checks if the value is equal to the given input. */
  eq?: InputMaybe<Scalars['Float']['input']>;
  /** Checks if the value is greater than the given input. */
  gt?: InputMaybe<Scalars['Float']['input']>;
  /** Checks if the value is greater than or equal to the given input. */
  gte?: InputMaybe<Scalars['Float']['input']>;
  /** Checks if the value is defined. */
  is_defined?: InputMaybe<Scalars['Boolean']['input']>;
  /** Checks if the value is lesser than the given input. */
  lt?: InputMaybe<Scalars['Float']['input']>;
  /** Checks if the value is lesser than or equal to the given input. */
  lte?: InputMaybe<Scalars['Float']['input']>;
  /** Checks if the value is not equal to the given input. */
  neq?: InputMaybe<Scalars['Float']['input']>;
};

export type Geopoint = {
  __typename?: 'Geopoint';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  alt?: Maybe<Scalars['Float']['output']>;
  lat?: Maybe<Scalars['Float']['output']>;
  lng?: Maybe<Scalars['Float']['output']>;
};

export type GeopointFilter = {
  _key?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  alt?: InputMaybe<FloatFilter>;
  lat?: InputMaybe<FloatFilter>;
  lng?: InputMaybe<FloatFilter>;
};

export type GeopointSorting = {
  _key?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  alt?: InputMaybe<SortOrder>;
  lat?: InputMaybe<SortOrder>;
  lng?: InputMaybe<SortOrder>;
};

export type IdFilter = {
  /** Checks if the value is equal to the given input. */
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  /** Checks if the value matches the given word/words. */
  matches?: InputMaybe<Scalars['ID']['input']>;
  /** Checks if the value is not equal to the given input. */
  neq?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type Image = {
  __typename?: 'Image';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  asset?: Maybe<SanityImageAsset>;
  crop?: Maybe<SanityImageCrop>;
  hotspot?: Maybe<SanityImageHotspot>;
};

export type ImageFilter = {
  _key?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  asset?: InputMaybe<SanityImageAssetFilter>;
  crop?: InputMaybe<SanityImageCropFilter>;
  hotspot?: InputMaybe<SanityImageHotspotFilter>;
};

export type ImageSorting = {
  _key?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  crop?: InputMaybe<SanityImageCropSorting>;
  hotspot?: InputMaybe<SanityImageHotspotSorting>;
};

export type IntFilter = {
  /** Checks if the value is equal to the given input. */
  eq?: InputMaybe<Scalars['Int']['input']>;
  /** Checks if the value is greater than the given input. */
  gt?: InputMaybe<Scalars['Int']['input']>;
  /** Checks if the value is greater than or equal to the given input. */
  gte?: InputMaybe<Scalars['Int']['input']>;
  /** Checks if the value is defined. */
  is_defined?: InputMaybe<Scalars['Boolean']['input']>;
  /** Checks if the value is lesser than the given input. */
  lt?: InputMaybe<Scalars['Int']['input']>;
  /** Checks if the value is lesser than or equal to the given input. */
  lte?: InputMaybe<Scalars['Int']['input']>;
  /** Checks if the value is not equal to the given input. */
  neq?: InputMaybe<Scalars['Int']['input']>;
};

export type Party = Document & {
  __typename?: 'Party';
  /** Date the document was created */
  _createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** Document ID */
  _id?: Maybe<Scalars['ID']['output']>;
  _key?: Maybe<Scalars['String']['output']>;
  /** Current document revision */
  _rev?: Maybe<Scalars['String']['output']>;
  /** Document type */
  _type?: Maybe<Scalars['String']['output']>;
  /** Date the document was last modified */
  _updatedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Tailwind class e.g., bg-red-500, bg-blue-600 */
  color?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  founded?: Maybe<Scalars['String']['output']>;
  headquarters?: Maybe<Scalars['String']['output']>;
  /** Hex color e.g., #DC2626 */
  hexColor?: Maybe<Scalars['String']['output']>;
  /** e.g., Democratic Socialism, Liberal Democracy */
  ideology?: Maybe<Scalars['String']['output']>;
  logo?: Maybe<Image>;
  name?: Maybe<Scalars['String']['output']>;
  /** Lower numbers appear first */
  order?: Maybe<Scalars['Float']['output']>;
  president?: Maybe<Scalars['String']['output']>;
  /** Current number of seats in parliament */
  seats?: Maybe<Scalars['Float']['output']>;
  /** e.g., NC, UML, RSP */
  shortName?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Slug>;
  website?: Maybe<Scalars['String']['output']>;
};

export type PartyFilter = {
  /** Apply filters on document level */
  _?: InputMaybe<Sanity_DocumentFilter>;
  _createdAt?: InputMaybe<DatetimeFilter>;
  _id?: InputMaybe<IdFilter>;
  _key?: InputMaybe<StringFilter>;
  _rev?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  _updatedAt?: InputMaybe<DatetimeFilter>;
  color?: InputMaybe<StringFilter>;
  description?: InputMaybe<StringFilter>;
  founded?: InputMaybe<StringFilter>;
  headquarters?: InputMaybe<StringFilter>;
  hexColor?: InputMaybe<StringFilter>;
  ideology?: InputMaybe<StringFilter>;
  logo?: InputMaybe<ImageFilter>;
  name?: InputMaybe<StringFilter>;
  order?: InputMaybe<FloatFilter>;
  president?: InputMaybe<StringFilter>;
  seats?: InputMaybe<FloatFilter>;
  shortName?: InputMaybe<StringFilter>;
  slug?: InputMaybe<SlugFilter>;
  website?: InputMaybe<StringFilter>;
};

export type PartySorting = {
  _createdAt?: InputMaybe<SortOrder>;
  _id?: InputMaybe<SortOrder>;
  _key?: InputMaybe<SortOrder>;
  _rev?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  _updatedAt?: InputMaybe<SortOrder>;
  color?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  founded?: InputMaybe<SortOrder>;
  headquarters?: InputMaybe<SortOrder>;
  hexColor?: InputMaybe<SortOrder>;
  ideology?: InputMaybe<SortOrder>;
  logo?: InputMaybe<ImageSorting>;
  name?: InputMaybe<SortOrder>;
  order?: InputMaybe<SortOrder>;
  president?: InputMaybe<SortOrder>;
  seats?: InputMaybe<SortOrder>;
  shortName?: InputMaybe<SortOrder>;
  slug?: InputMaybe<SlugSorting>;
  website?: InputMaybe<SortOrder>;
};

export type PoliticalHistoryItem = {
  __typename?: 'PoliticalHistoryItem';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  position?: Maybe<Scalars['String']['output']>;
  year?: Maybe<Scalars['String']['output']>;
};

export type PoliticalHistoryItemFilter = {
  _key?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  description?: InputMaybe<StringFilter>;
  position?: InputMaybe<StringFilter>;
  year?: InputMaybe<StringFilter>;
};

export type PoliticalHistoryItemSorting = {
  _key?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  position?: InputMaybe<SortOrder>;
  year?: InputMaybe<SortOrder>;
};

export type Province = Document & {
  __typename?: 'Province';
  /** Date the document was created */
  _createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** Document ID */
  _id?: Maybe<Scalars['ID']['output']>;
  _key?: Maybe<Scalars['String']['output']>;
  /** Current document revision */
  _rev?: Maybe<Scalars['String']['output']>;
  /** Document type */
  _type?: Maybe<Scalars['String']['output']>;
  /** Date the document was last modified */
  _updatedAt?: Maybe<Scalars['DateTime']['output']>;
  capital?: Maybe<Scalars['String']['output']>;
  districts?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  /** Number of federal parliament seats */
  federalSeats?: Maybe<Scalars['Float']['output']>;
  /** e.g., Koshi, Madhesh, Bagmati, Gandaki, Lumbini, Karnali, Sudurpashchim */
  name?: Maybe<Scalars['String']['output']>;
  /** Province number (1-7) */
  order?: Maybe<Scalars['Float']['output']>;
  /** Number of provincial assembly seats */
  provincialSeats?: Maybe<Scalars['Float']['output']>;
  slug?: Maybe<Slug>;
};

export type ProvinceFilter = {
  /** Apply filters on document level */
  _?: InputMaybe<Sanity_DocumentFilter>;
  _createdAt?: InputMaybe<DatetimeFilter>;
  _id?: InputMaybe<IdFilter>;
  _key?: InputMaybe<StringFilter>;
  _rev?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  _updatedAt?: InputMaybe<DatetimeFilter>;
  capital?: InputMaybe<StringFilter>;
  federalSeats?: InputMaybe<FloatFilter>;
  name?: InputMaybe<StringFilter>;
  order?: InputMaybe<FloatFilter>;
  provincialSeats?: InputMaybe<FloatFilter>;
  slug?: InputMaybe<SlugFilter>;
};

export type ProvinceSorting = {
  _createdAt?: InputMaybe<SortOrder>;
  _id?: InputMaybe<SortOrder>;
  _key?: InputMaybe<SortOrder>;
  _rev?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  _updatedAt?: InputMaybe<SortOrder>;
  capital?: InputMaybe<SortOrder>;
  federalSeats?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  order?: InputMaybe<SortOrder>;
  provincialSeats?: InputMaybe<SortOrder>;
  slug?: InputMaybe<SlugSorting>;
};

export type RootQuery = {
  __typename?: 'RootQuery';
  Author?: Maybe<Author>;
  BlogPost?: Maybe<BlogPost>;
  Candidate?: Maybe<Candidate>;
  Document?: Maybe<Document>;
  Party?: Maybe<Party>;
  Province?: Maybe<Province>;
  SanityFileAsset?: Maybe<SanityFileAsset>;
  SanityImageAsset?: Maybe<SanityImageAsset>;
  allAuthor: Array<Author>;
  allBlogPost: Array<BlogPost>;
  allCandidate: Array<Candidate>;
  allDocument: Array<Document>;
  allParty: Array<Party>;
  allProvince: Array<Province>;
  allSanityFileAsset: Array<SanityFileAsset>;
  allSanityImageAsset: Array<SanityImageAsset>;
};


export type RootQueryAuthorArgs = {
  id: Scalars['ID']['input'];
};


export type RootQueryBlogPostArgs = {
  id: Scalars['ID']['input'];
};


export type RootQueryCandidateArgs = {
  id: Scalars['ID']['input'];
};


export type RootQueryDocumentArgs = {
  id: Scalars['ID']['input'];
};


export type RootQueryPartyArgs = {
  id: Scalars['ID']['input'];
};


export type RootQueryProvinceArgs = {
  id: Scalars['ID']['input'];
};


export type RootQuerySanityFileAssetArgs = {
  id: Scalars['ID']['input'];
};


export type RootQuerySanityImageAssetArgs = {
  id: Scalars['ID']['input'];
};


export type RootQueryAllAuthorArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<AuthorSorting>>;
  where?: InputMaybe<AuthorFilter>;
};


export type RootQueryAllBlogPostArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<BlogPostSorting>>;
  where?: InputMaybe<BlogPostFilter>;
};


export type RootQueryAllCandidateArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<CandidateSorting>>;
  where?: InputMaybe<CandidateFilter>;
};


export type RootQueryAllDocumentArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<DocumentSorting>>;
  where?: InputMaybe<DocumentFilter>;
};


export type RootQueryAllPartyArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<PartySorting>>;
  where?: InputMaybe<PartyFilter>;
};


export type RootQueryAllProvinceArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<ProvinceSorting>>;
  where?: InputMaybe<ProvinceFilter>;
};


export type RootQueryAllSanityFileAssetArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<SanityFileAssetSorting>>;
  where?: InputMaybe<SanityFileAssetFilter>;
};


export type RootQueryAllSanityImageAssetArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<SanityImageAssetSorting>>;
  where?: InputMaybe<SanityImageAssetFilter>;
};

export type SanityAssetSourceData = {
  __typename?: 'SanityAssetSourceData';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  /** The unique ID for the asset within the originating source so you can programatically find back to it */
  id?: Maybe<Scalars['String']['output']>;
  /** A canonical name for the source this asset is originating from */
  name?: Maybe<Scalars['String']['output']>;
  /** A URL to find more information about this asset in the originating source */
  url?: Maybe<Scalars['String']['output']>;
};

export type SanityAssetSourceDataFilter = {
  _key?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
  url?: InputMaybe<StringFilter>;
};

export type SanityAssetSourceDataSorting = {
  _key?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  url?: InputMaybe<SortOrder>;
};

export type SanityFileAsset = Document & {
  __typename?: 'SanityFileAsset';
  /** Date the document was created */
  _createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** Document ID */
  _id?: Maybe<Scalars['ID']['output']>;
  _key?: Maybe<Scalars['String']['output']>;
  /** Current document revision */
  _rev?: Maybe<Scalars['String']['output']>;
  /** Document type */
  _type?: Maybe<Scalars['String']['output']>;
  /** Date the document was last modified */
  _updatedAt?: Maybe<Scalars['DateTime']['output']>;
  altText?: Maybe<Scalars['String']['output']>;
  assetId?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  extension?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  mimeType?: Maybe<Scalars['String']['output']>;
  originalFilename?: Maybe<Scalars['String']['output']>;
  path?: Maybe<Scalars['String']['output']>;
  sha1hash?: Maybe<Scalars['String']['output']>;
  size?: Maybe<Scalars['Float']['output']>;
  source?: Maybe<SanityAssetSourceData>;
  title?: Maybe<Scalars['String']['output']>;
  uploadId?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

export type SanityFileAssetFilter = {
  /** Apply filters on document level */
  _?: InputMaybe<Sanity_DocumentFilter>;
  _createdAt?: InputMaybe<DatetimeFilter>;
  _id?: InputMaybe<IdFilter>;
  _key?: InputMaybe<StringFilter>;
  _rev?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  _updatedAt?: InputMaybe<DatetimeFilter>;
  altText?: InputMaybe<StringFilter>;
  assetId?: InputMaybe<StringFilter>;
  description?: InputMaybe<StringFilter>;
  extension?: InputMaybe<StringFilter>;
  label?: InputMaybe<StringFilter>;
  mimeType?: InputMaybe<StringFilter>;
  originalFilename?: InputMaybe<StringFilter>;
  path?: InputMaybe<StringFilter>;
  sha1hash?: InputMaybe<StringFilter>;
  size?: InputMaybe<FloatFilter>;
  source?: InputMaybe<SanityAssetSourceDataFilter>;
  title?: InputMaybe<StringFilter>;
  uploadId?: InputMaybe<StringFilter>;
  url?: InputMaybe<StringFilter>;
};

export type SanityFileAssetSorting = {
  _createdAt?: InputMaybe<SortOrder>;
  _id?: InputMaybe<SortOrder>;
  _key?: InputMaybe<SortOrder>;
  _rev?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  _updatedAt?: InputMaybe<SortOrder>;
  altText?: InputMaybe<SortOrder>;
  assetId?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  extension?: InputMaybe<SortOrder>;
  label?: InputMaybe<SortOrder>;
  mimeType?: InputMaybe<SortOrder>;
  originalFilename?: InputMaybe<SortOrder>;
  path?: InputMaybe<SortOrder>;
  sha1hash?: InputMaybe<SortOrder>;
  size?: InputMaybe<SortOrder>;
  source?: InputMaybe<SanityAssetSourceDataSorting>;
  title?: InputMaybe<SortOrder>;
  uploadId?: InputMaybe<SortOrder>;
  url?: InputMaybe<SortOrder>;
};

export type SanityImageAsset = Document & {
  __typename?: 'SanityImageAsset';
  /** Date the document was created */
  _createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** Document ID */
  _id?: Maybe<Scalars['ID']['output']>;
  _key?: Maybe<Scalars['String']['output']>;
  /** Current document revision */
  _rev?: Maybe<Scalars['String']['output']>;
  /** Document type */
  _type?: Maybe<Scalars['String']['output']>;
  /** Date the document was last modified */
  _updatedAt?: Maybe<Scalars['DateTime']['output']>;
  altText?: Maybe<Scalars['String']['output']>;
  assetId?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  extension?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  metadata?: Maybe<SanityImageMetadata>;
  mimeType?: Maybe<Scalars['String']['output']>;
  originalFilename?: Maybe<Scalars['String']['output']>;
  path?: Maybe<Scalars['String']['output']>;
  sha1hash?: Maybe<Scalars['String']['output']>;
  size?: Maybe<Scalars['Float']['output']>;
  source?: Maybe<SanityAssetSourceData>;
  title?: Maybe<Scalars['String']['output']>;
  uploadId?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

export type SanityImageAssetFilter = {
  /** Apply filters on document level */
  _?: InputMaybe<Sanity_DocumentFilter>;
  _createdAt?: InputMaybe<DatetimeFilter>;
  _id?: InputMaybe<IdFilter>;
  _key?: InputMaybe<StringFilter>;
  _rev?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  _updatedAt?: InputMaybe<DatetimeFilter>;
  altText?: InputMaybe<StringFilter>;
  assetId?: InputMaybe<StringFilter>;
  description?: InputMaybe<StringFilter>;
  extension?: InputMaybe<StringFilter>;
  label?: InputMaybe<StringFilter>;
  metadata?: InputMaybe<SanityImageMetadataFilter>;
  mimeType?: InputMaybe<StringFilter>;
  originalFilename?: InputMaybe<StringFilter>;
  path?: InputMaybe<StringFilter>;
  sha1hash?: InputMaybe<StringFilter>;
  size?: InputMaybe<FloatFilter>;
  source?: InputMaybe<SanityAssetSourceDataFilter>;
  title?: InputMaybe<StringFilter>;
  uploadId?: InputMaybe<StringFilter>;
  url?: InputMaybe<StringFilter>;
};

export type SanityImageAssetSorting = {
  _createdAt?: InputMaybe<SortOrder>;
  _id?: InputMaybe<SortOrder>;
  _key?: InputMaybe<SortOrder>;
  _rev?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  _updatedAt?: InputMaybe<SortOrder>;
  altText?: InputMaybe<SortOrder>;
  assetId?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  extension?: InputMaybe<SortOrder>;
  label?: InputMaybe<SortOrder>;
  metadata?: InputMaybe<SanityImageMetadataSorting>;
  mimeType?: InputMaybe<SortOrder>;
  originalFilename?: InputMaybe<SortOrder>;
  path?: InputMaybe<SortOrder>;
  sha1hash?: InputMaybe<SortOrder>;
  size?: InputMaybe<SortOrder>;
  source?: InputMaybe<SanityAssetSourceDataSorting>;
  title?: InputMaybe<SortOrder>;
  uploadId?: InputMaybe<SortOrder>;
  url?: InputMaybe<SortOrder>;
};

export type SanityImageCrop = {
  __typename?: 'SanityImageCrop';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  bottom?: Maybe<Scalars['Float']['output']>;
  left?: Maybe<Scalars['Float']['output']>;
  right?: Maybe<Scalars['Float']['output']>;
  top?: Maybe<Scalars['Float']['output']>;
};

export type SanityImageCropFilter = {
  _key?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  bottom?: InputMaybe<FloatFilter>;
  left?: InputMaybe<FloatFilter>;
  right?: InputMaybe<FloatFilter>;
  top?: InputMaybe<FloatFilter>;
};

export type SanityImageCropSorting = {
  _key?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  bottom?: InputMaybe<SortOrder>;
  left?: InputMaybe<SortOrder>;
  right?: InputMaybe<SortOrder>;
  top?: InputMaybe<SortOrder>;
};

export type SanityImageDimensions = {
  __typename?: 'SanityImageDimensions';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  aspectRatio?: Maybe<Scalars['Float']['output']>;
  height?: Maybe<Scalars['Float']['output']>;
  width?: Maybe<Scalars['Float']['output']>;
};

export type SanityImageDimensionsFilter = {
  _key?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  aspectRatio?: InputMaybe<FloatFilter>;
  height?: InputMaybe<FloatFilter>;
  width?: InputMaybe<FloatFilter>;
};

export type SanityImageDimensionsSorting = {
  _key?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  aspectRatio?: InputMaybe<SortOrder>;
  height?: InputMaybe<SortOrder>;
  width?: InputMaybe<SortOrder>;
};

export type SanityImageHotspot = {
  __typename?: 'SanityImageHotspot';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  height?: Maybe<Scalars['Float']['output']>;
  width?: Maybe<Scalars['Float']['output']>;
  x?: Maybe<Scalars['Float']['output']>;
  y?: Maybe<Scalars['Float']['output']>;
};

export type SanityImageHotspotFilter = {
  _key?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  height?: InputMaybe<FloatFilter>;
  width?: InputMaybe<FloatFilter>;
  x?: InputMaybe<FloatFilter>;
  y?: InputMaybe<FloatFilter>;
};

export type SanityImageHotspotSorting = {
  _key?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  height?: InputMaybe<SortOrder>;
  width?: InputMaybe<SortOrder>;
  x?: InputMaybe<SortOrder>;
  y?: InputMaybe<SortOrder>;
};

export type SanityImageMetadata = {
  __typename?: 'SanityImageMetadata';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  blurHash?: Maybe<Scalars['String']['output']>;
  dimensions?: Maybe<SanityImageDimensions>;
  hasAlpha?: Maybe<Scalars['Boolean']['output']>;
  isOpaque?: Maybe<Scalars['Boolean']['output']>;
  location?: Maybe<Geopoint>;
  lqip?: Maybe<Scalars['String']['output']>;
  palette?: Maybe<SanityImagePalette>;
};

export type SanityImageMetadataFilter = {
  _key?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  blurHash?: InputMaybe<StringFilter>;
  dimensions?: InputMaybe<SanityImageDimensionsFilter>;
  hasAlpha?: InputMaybe<BooleanFilter>;
  isOpaque?: InputMaybe<BooleanFilter>;
  location?: InputMaybe<GeopointFilter>;
  lqip?: InputMaybe<StringFilter>;
  palette?: InputMaybe<SanityImagePaletteFilter>;
};

export type SanityImageMetadataSorting = {
  _key?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  blurHash?: InputMaybe<SortOrder>;
  dimensions?: InputMaybe<SanityImageDimensionsSorting>;
  hasAlpha?: InputMaybe<SortOrder>;
  isOpaque?: InputMaybe<SortOrder>;
  location?: InputMaybe<GeopointSorting>;
  lqip?: InputMaybe<SortOrder>;
  palette?: InputMaybe<SanityImagePaletteSorting>;
};

export type SanityImagePalette = {
  __typename?: 'SanityImagePalette';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  darkMuted?: Maybe<SanityImagePaletteSwatch>;
  darkVibrant?: Maybe<SanityImagePaletteSwatch>;
  dominant?: Maybe<SanityImagePaletteSwatch>;
  lightMuted?: Maybe<SanityImagePaletteSwatch>;
  lightVibrant?: Maybe<SanityImagePaletteSwatch>;
  muted?: Maybe<SanityImagePaletteSwatch>;
  vibrant?: Maybe<SanityImagePaletteSwatch>;
};

export type SanityImagePaletteFilter = {
  _key?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  darkMuted?: InputMaybe<SanityImagePaletteSwatchFilter>;
  darkVibrant?: InputMaybe<SanityImagePaletteSwatchFilter>;
  dominant?: InputMaybe<SanityImagePaletteSwatchFilter>;
  lightMuted?: InputMaybe<SanityImagePaletteSwatchFilter>;
  lightVibrant?: InputMaybe<SanityImagePaletteSwatchFilter>;
  muted?: InputMaybe<SanityImagePaletteSwatchFilter>;
  vibrant?: InputMaybe<SanityImagePaletteSwatchFilter>;
};

export type SanityImagePaletteSorting = {
  _key?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  darkMuted?: InputMaybe<SanityImagePaletteSwatchSorting>;
  darkVibrant?: InputMaybe<SanityImagePaletteSwatchSorting>;
  dominant?: InputMaybe<SanityImagePaletteSwatchSorting>;
  lightMuted?: InputMaybe<SanityImagePaletteSwatchSorting>;
  lightVibrant?: InputMaybe<SanityImagePaletteSwatchSorting>;
  muted?: InputMaybe<SanityImagePaletteSwatchSorting>;
  vibrant?: InputMaybe<SanityImagePaletteSwatchSorting>;
};

export type SanityImagePaletteSwatch = {
  __typename?: 'SanityImagePaletteSwatch';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  background?: Maybe<Scalars['String']['output']>;
  foreground?: Maybe<Scalars['String']['output']>;
  population?: Maybe<Scalars['Float']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type SanityImagePaletteSwatchFilter = {
  _key?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  background?: InputMaybe<StringFilter>;
  foreground?: InputMaybe<StringFilter>;
  population?: InputMaybe<FloatFilter>;
  title?: InputMaybe<StringFilter>;
};

export type SanityImagePaletteSwatchSorting = {
  _key?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  background?: InputMaybe<SortOrder>;
  foreground?: InputMaybe<SortOrder>;
  population?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
};

export type Sanity_DocumentFilter = {
  /** All documents that are drafts. */
  is_draft?: InputMaybe<Scalars['Boolean']['input']>;
  /** All documents referencing the given document ID. */
  references?: InputMaybe<Scalars['ID']['input']>;
};

export type Slug = {
  __typename?: 'Slug';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  current?: Maybe<Scalars['String']['output']>;
  source?: Maybe<Scalars['String']['output']>;
};

export type SlugFilter = {
  _key?: InputMaybe<StringFilter>;
  _type?: InputMaybe<StringFilter>;
  current?: InputMaybe<StringFilter>;
  source?: InputMaybe<StringFilter>;
};

export type SlugSorting = {
  _key?: InputMaybe<SortOrder>;
  _type?: InputMaybe<SortOrder>;
  current?: InputMaybe<SortOrder>;
  source?: InputMaybe<SortOrder>;
};

export enum SortOrder {
  /** Sorts on the value in ascending order. */
  Asc = 'ASC',
  /** Sorts on the value in descending order. */
  Desc = 'DESC'
}

export type Span = {
  __typename?: 'Span';
  _key?: Maybe<Scalars['String']['output']>;
  _type?: Maybe<Scalars['String']['output']>;
  marks?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  text?: Maybe<Scalars['String']['output']>;
};

export type StringFilter = {
  /** Checks if the value is equal to the given input. */
  eq?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Checks if the value is defined. */
  is_defined?: InputMaybe<Scalars['Boolean']['input']>;
  /** Checks if the value matches the given word/words. */
  matches?: InputMaybe<Scalars['String']['input']>;
  /** Checks if the value is not equal to the given input. */
  neq?: InputMaybe<Scalars['String']['input']>;
  nin?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type PartyCardFragment = { __typename?: 'Party', _id?: string | null, name?: string | null, shortName?: string | null, color?: string | null, hexColor?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, logo?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null };

export type PartyDetailFragment = { __typename?: 'Party', ideology?: string | null, founded?: string | null, headquarters?: string | null, president?: string | null, seats?: number | null, description?: string | null, website?: string | null, order?: number | null, _id?: string | null, name?: string | null, shortName?: string | null, color?: string | null, hexColor?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, logo?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null };

export type ProvinceCardFragment = { __typename?: 'Province', _id?: string | null, name?: string | null, capital?: string | null, order?: number | null, slug?: { __typename?: 'Slug', current?: string | null } | null };

export type ProvinceDetailFragment = { __typename?: 'Province', districts?: Array<string | null> | null, federalSeats?: number | null, provincialSeats?: number | null, _id?: string | null, name?: string | null, capital?: string | null, order?: number | null, slug?: { __typename?: 'Slug', current?: string | null } | null };

export type CandidateCardFragment = { __typename?: 'Candidate', _id?: string | null, name?: string | null, position?: string | null, education?: string | null, experience?: string | null, constituency?: string | null, district?: string | null, featured?: boolean | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, party?: { __typename?: 'Party', _id?: string | null, name?: string | null, shortName?: string | null, color?: string | null, hexColor?: string | null } | null, province?: { __typename?: 'Province', _id?: string | null, name?: string | null } | null };

export type CandidateDetailFragment = { __typename?: 'Candidate', _id?: string | null, name?: string | null, position?: string | null, education?: string | null, experience?: string | null, constituency?: string | null, district?: string | null, age?: number | null, dob?: any | null, address?: string | null, phone?: string | null, email?: string | null, website?: string | null, facebook?: string | null, twitter?: string | null, bio?: string | null, manifesto?: Array<string | null> | null, achievements?: Array<string | null> | null, criminalRecord?: string | null, featured?: boolean | null, order?: number | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, assetDeclaration?: { __typename?: 'AssetDeclaration', property?: string | null, cash?: string | null, investments?: string | null, vehicles?: string | null, loans?: string | null } | null, politicalHistory?: Array<{ __typename?: 'PoliticalHistoryItem', year?: string | null, position?: string | null, description?: string | null } | null> | null, party?: { __typename?: 'Party', ideology?: string | null, founded?: string | null, headquarters?: string | null, president?: string | null, seats?: number | null, description?: string | null, website?: string | null, order?: number | null, _id?: string | null, name?: string | null, shortName?: string | null, color?: string | null, hexColor?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, logo?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null } | null, province?: { __typename?: 'Province', districts?: Array<string | null> | null, federalSeats?: number | null, provincialSeats?: number | null, _id?: string | null, name?: string | null, capital?: string | null, order?: number | null, slug?: { __typename?: 'Slug', current?: string | null } | null } | null };

export type AuthorCardFragment = { __typename?: 'Author', _id?: string | null, name?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null };

export type AuthorDetailFragment = { __typename?: 'Author', bio?: string | null, _id?: string | null, name?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null };

export type BlogPostCardFragment = { __typename?: 'BlogPost', _id?: string | null, title?: string | null, excerpt?: string | null, category?: string | null, publishedAt?: any | null, readTime?: string | null, featured?: boolean | null, slug?: { __typename?: 'Slug', current?: string | null } | null, featuredImage?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, author?: { __typename?: 'Author', _id?: string | null, name?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null } | null };

export type BlogPostDetailFragment = { __typename?: 'BlogPost', _id?: string | null, title?: string | null, excerpt?: string | null, category?: string | null, publishedAt?: any | null, readTime?: string | null, featured?: boolean | null, contentRaw?: any | null, slug?: { __typename?: 'Slug', current?: string | null } | null, featuredImage?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, author?: { __typename?: 'Author', bio?: string | null, _id?: string | null, name?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null } | null };

export type GetAllCandidatesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllCandidatesQuery = { __typename?: 'RootQuery', allCandidate: Array<{ __typename?: 'Candidate', _id?: string | null, name?: string | null, position?: string | null, education?: string | null, experience?: string | null, constituency?: string | null, district?: string | null, featured?: boolean | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, party?: { __typename?: 'Party', _id?: string | null, name?: string | null, shortName?: string | null, color?: string | null, hexColor?: string | null } | null, province?: { __typename?: 'Province', _id?: string | null, name?: string | null } | null }> };

export type GetFeaturedCandidatesQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetFeaturedCandidatesQuery = { __typename?: 'RootQuery', allCandidate: Array<{ __typename?: 'Candidate', _id?: string | null, name?: string | null, position?: string | null, education?: string | null, experience?: string | null, constituency?: string | null, district?: string | null, featured?: boolean | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, party?: { __typename?: 'Party', _id?: string | null, name?: string | null, shortName?: string | null, color?: string | null, hexColor?: string | null } | null, province?: { __typename?: 'Province', _id?: string | null, name?: string | null } | null }> };

export type GetCandidateBySlugQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type GetCandidateBySlugQuery = { __typename?: 'RootQuery', allCandidate: Array<{ __typename?: 'Candidate', _id?: string | null, name?: string | null, position?: string | null, education?: string | null, experience?: string | null, constituency?: string | null, district?: string | null, age?: number | null, dob?: any | null, address?: string | null, phone?: string | null, email?: string | null, website?: string | null, facebook?: string | null, twitter?: string | null, bio?: string | null, manifesto?: Array<string | null> | null, achievements?: Array<string | null> | null, criminalRecord?: string | null, featured?: boolean | null, order?: number | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, assetDeclaration?: { __typename?: 'AssetDeclaration', property?: string | null, cash?: string | null, investments?: string | null, vehicles?: string | null, loans?: string | null } | null, politicalHistory?: Array<{ __typename?: 'PoliticalHistoryItem', year?: string | null, position?: string | null, description?: string | null } | null> | null, party?: { __typename?: 'Party', ideology?: string | null, founded?: string | null, headquarters?: string | null, president?: string | null, seats?: number | null, description?: string | null, website?: string | null, order?: number | null, _id?: string | null, name?: string | null, shortName?: string | null, color?: string | null, hexColor?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, logo?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null } | null, province?: { __typename?: 'Province', districts?: Array<string | null> | null, federalSeats?: number | null, provincialSeats?: number | null, _id?: string | null, name?: string | null, capital?: string | null, order?: number | null, slug?: { __typename?: 'Slug', current?: string | null } | null } | null }> };

export type GetCandidatesByPartyQueryVariables = Exact<{
  partyId: Scalars['ID']['input'];
}>;


export type GetCandidatesByPartyQuery = { __typename?: 'RootQuery', allCandidate: Array<{ __typename?: 'Candidate', _id?: string | null, name?: string | null, position?: string | null, education?: string | null, experience?: string | null, constituency?: string | null, district?: string | null, featured?: boolean | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, party?: { __typename?: 'Party', _id?: string | null, name?: string | null, shortName?: string | null, color?: string | null, hexColor?: string | null } | null, province?: { __typename?: 'Province', _id?: string | null, name?: string | null } | null }> };

export type GetCandidatesByProvinceQueryVariables = Exact<{
  provinceId: Scalars['ID']['input'];
}>;


export type GetCandidatesByProvinceQuery = { __typename?: 'RootQuery', allCandidate: Array<{ __typename?: 'Candidate', _id?: string | null, name?: string | null, position?: string | null, education?: string | null, experience?: string | null, constituency?: string | null, district?: string | null, featured?: boolean | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, party?: { __typename?: 'Party', _id?: string | null, name?: string | null, shortName?: string | null, color?: string | null, hexColor?: string | null } | null, province?: { __typename?: 'Province', _id?: string | null, name?: string | null } | null }> };

export type GetCandidatesForCompareQueryVariables = Exact<{
  ids: Array<Scalars['ID']['input']> | Scalars['ID']['input'];
}>;


export type GetCandidatesForCompareQuery = { __typename?: 'RootQuery', allCandidate: Array<{ __typename?: 'Candidate', _id?: string | null, name?: string | null, position?: string | null, education?: string | null, experience?: string | null, constituency?: string | null, district?: string | null, age?: number | null, dob?: any | null, address?: string | null, phone?: string | null, email?: string | null, website?: string | null, facebook?: string | null, twitter?: string | null, bio?: string | null, manifesto?: Array<string | null> | null, achievements?: Array<string | null> | null, criminalRecord?: string | null, featured?: boolean | null, order?: number | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, assetDeclaration?: { __typename?: 'AssetDeclaration', property?: string | null, cash?: string | null, investments?: string | null, vehicles?: string | null, loans?: string | null } | null, politicalHistory?: Array<{ __typename?: 'PoliticalHistoryItem', year?: string | null, position?: string | null, description?: string | null } | null> | null, party?: { __typename?: 'Party', ideology?: string | null, founded?: string | null, headquarters?: string | null, president?: string | null, seats?: number | null, description?: string | null, website?: string | null, order?: number | null, _id?: string | null, name?: string | null, shortName?: string | null, color?: string | null, hexColor?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, logo?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null } | null, province?: { __typename?: 'Province', districts?: Array<string | null> | null, federalSeats?: number | null, provincialSeats?: number | null, _id?: string | null, name?: string | null, capital?: string | null, order?: number | null, slug?: { __typename?: 'Slug', current?: string | null } | null } | null }> };

export type GetAllCandidatesForCompareQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllCandidatesForCompareQuery = { __typename?: 'RootQuery', allCandidate: Array<{ __typename?: 'Candidate', _id?: string | null, name?: string | null, position?: string | null, education?: string | null, experience?: string | null, constituency?: string | null, district?: string | null, age?: number | null, dob?: any | null, address?: string | null, phone?: string | null, email?: string | null, website?: string | null, facebook?: string | null, twitter?: string | null, bio?: string | null, manifesto?: Array<string | null> | null, achievements?: Array<string | null> | null, criminalRecord?: string | null, featured?: boolean | null, order?: number | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, assetDeclaration?: { __typename?: 'AssetDeclaration', property?: string | null, cash?: string | null, investments?: string | null, vehicles?: string | null, loans?: string | null } | null, politicalHistory?: Array<{ __typename?: 'PoliticalHistoryItem', year?: string | null, position?: string | null, description?: string | null } | null> | null, party?: { __typename?: 'Party', ideology?: string | null, founded?: string | null, headquarters?: string | null, president?: string | null, seats?: number | null, description?: string | null, website?: string | null, order?: number | null, _id?: string | null, name?: string | null, shortName?: string | null, color?: string | null, hexColor?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, logo?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null } | null, province?: { __typename?: 'Province', districts?: Array<string | null> | null, federalSeats?: number | null, provincialSeats?: number | null, _id?: string | null, name?: string | null, capital?: string | null, order?: number | null, slug?: { __typename?: 'Slug', current?: string | null } | null } | null }> };

export type GetAllPartiesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllPartiesQuery = { __typename?: 'RootQuery', allParty: Array<{ __typename?: 'Party', ideology?: string | null, founded?: string | null, headquarters?: string | null, president?: string | null, seats?: number | null, description?: string | null, website?: string | null, order?: number | null, _id?: string | null, name?: string | null, shortName?: string | null, color?: string | null, hexColor?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, logo?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null }> };

export type GetPartyBySlugQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type GetPartyBySlugQuery = { __typename?: 'RootQuery', allParty: Array<{ __typename?: 'Party', ideology?: string | null, founded?: string | null, headquarters?: string | null, president?: string | null, seats?: number | null, description?: string | null, website?: string | null, order?: number | null, _id?: string | null, name?: string | null, shortName?: string | null, color?: string | null, hexColor?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, logo?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null }> };

export type GetPartiesForFilterQueryVariables = Exact<{ [key: string]: never; }>;


export type GetPartiesForFilterQuery = { __typename?: 'RootQuery', allParty: Array<{ __typename?: 'Party', _id?: string | null, name?: string | null, shortName?: string | null }> };

export type GetAllProvincesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllProvincesQuery = { __typename?: 'RootQuery', allProvince: Array<{ __typename?: 'Province', districts?: Array<string | null> | null, federalSeats?: number | null, provincialSeats?: number | null, _id?: string | null, name?: string | null, capital?: string | null, order?: number | null, slug?: { __typename?: 'Slug', current?: string | null } | null }> };

export type GetProvinceBySlugQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type GetProvinceBySlugQuery = { __typename?: 'RootQuery', allProvince: Array<{ __typename?: 'Province', districts?: Array<string | null> | null, federalSeats?: number | null, provincialSeats?: number | null, _id?: string | null, name?: string | null, capital?: string | null, order?: number | null, slug?: { __typename?: 'Slug', current?: string | null } | null }> };

export type GetProvincesForFilterQueryVariables = Exact<{ [key: string]: never; }>;


export type GetProvincesForFilterQuery = { __typename?: 'RootQuery', allProvince: Array<{ __typename?: 'Province', _id?: string | null, name?: string | null, districts?: Array<string | null> | null }> };

export type GetAllBlogPostsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllBlogPostsQuery = { __typename?: 'RootQuery', allBlogPost: Array<{ __typename?: 'BlogPost', _id?: string | null, title?: string | null, excerpt?: string | null, category?: string | null, publishedAt?: any | null, readTime?: string | null, featured?: boolean | null, slug?: { __typename?: 'Slug', current?: string | null } | null, featuredImage?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, author?: { __typename?: 'Author', _id?: string | null, name?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null } | null }> };

export type GetFeaturedBlogPostsQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetFeaturedBlogPostsQuery = { __typename?: 'RootQuery', allBlogPost: Array<{ __typename?: 'BlogPost', _id?: string | null, title?: string | null, excerpt?: string | null, category?: string | null, publishedAt?: any | null, readTime?: string | null, featured?: boolean | null, slug?: { __typename?: 'Slug', current?: string | null } | null, featuredImage?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, author?: { __typename?: 'Author', _id?: string | null, name?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null } | null }> };

export type GetLatestBlogPostsQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetLatestBlogPostsQuery = { __typename?: 'RootQuery', allBlogPost: Array<{ __typename?: 'BlogPost', _id?: string | null, title?: string | null, excerpt?: string | null, category?: string | null, publishedAt?: any | null, readTime?: string | null, featured?: boolean | null, slug?: { __typename?: 'Slug', current?: string | null } | null, featuredImage?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, author?: { __typename?: 'Author', _id?: string | null, name?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null } | null }> };

export type GetBlogPostBySlugQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type GetBlogPostBySlugQuery = { __typename?: 'RootQuery', allBlogPost: Array<{ __typename?: 'BlogPost', _id?: string | null, title?: string | null, excerpt?: string | null, category?: string | null, publishedAt?: any | null, readTime?: string | null, featured?: boolean | null, contentRaw?: any | null, slug?: { __typename?: 'Slug', current?: string | null } | null, featuredImage?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, author?: { __typename?: 'Author', bio?: string | null, _id?: string | null, name?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null } | null }> };

export type GetBlogPostsByCategoryQueryVariables = Exact<{
  category: Scalars['String']['input'];
}>;


export type GetBlogPostsByCategoryQuery = { __typename?: 'RootQuery', allBlogPost: Array<{ __typename?: 'BlogPost', _id?: string | null, title?: string | null, excerpt?: string | null, category?: string | null, publishedAt?: any | null, readTime?: string | null, featured?: boolean | null, slug?: { __typename?: 'Slug', current?: string | null } | null, featuredImage?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null, author?: { __typename?: 'Author', _id?: string | null, name?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null } | null }> };

export type GetAllAuthorsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllAuthorsQuery = { __typename?: 'RootQuery', allAuthor: Array<{ __typename?: 'Author', bio?: string | null, _id?: string | null, name?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null }> };

export type GetAuthorBySlugQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type GetAuthorBySlugQuery = { __typename?: 'RootQuery', allAuthor: Array<{ __typename?: 'Author', bio?: string | null, _id?: string | null, name?: string | null, slug?: { __typename?: 'Slug', current?: string | null } | null, image?: { __typename?: 'Image', asset?: { __typename?: 'SanityImageAsset', url?: string | null } | null } | null }> };

export type GetStatsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetStatsQuery = { __typename?: 'RootQuery', candidateCount: Array<{ __typename?: 'Candidate', _id?: string | null }>, partyCount: Array<{ __typename?: 'Party', _id?: string | null }>, provinceCount: Array<{ __typename?: 'Province', _id?: string | null }>, blogPostCount: Array<{ __typename?: 'BlogPost', _id?: string | null }> };


export const CandidateCardFragmentDoc = `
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
  featured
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
export const PartyCardFragmentDoc = `
    fragment PartyCard on Party {
  _id
  name
  shortName
  slug {
    current
  }
  color
  hexColor
  logo {
    asset {
      url
    }
  }
}
    `;
export const PartyDetailFragmentDoc = `
    fragment PartyDetail on Party {
  ...PartyCard
  ideology
  founded
  headquarters
  president
  seats
  description
  website
  order
}
    `;
export const ProvinceCardFragmentDoc = `
    fragment ProvinceCard on Province {
  _id
  name
  slug {
    current
  }
  capital
  order
}
    `;
export const ProvinceDetailFragmentDoc = `
    fragment ProvinceDetail on Province {
  ...ProvinceCard
  districts
  federalSeats
  provincialSeats
}
    `;
export const CandidateDetailFragmentDoc = `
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
  order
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
    ...PartyDetail
  }
  province {
    ...ProvinceDetail
  }
}
    `;
export const AuthorCardFragmentDoc = `
    fragment AuthorCard on Author {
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
}
    `;
export const BlogPostCardFragmentDoc = `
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
    ...AuthorCard
  }
}
    `;
export const AuthorDetailFragmentDoc = `
    fragment AuthorDetail on Author {
  ...AuthorCard
  bio
}
    `;
export const BlogPostDetailFragmentDoc = `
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
  featured
  contentRaw
  author {
    ...AuthorDetail
  }
}
    `;
export const GetAllCandidatesDocument = `
    query GetAllCandidates {
  allCandidate(sort: [{order: ASC}, {name: ASC}]) {
    ...CandidateCard
  }
}
    ${CandidateCardFragmentDoc}`;

export const useGetAllCandidatesQuery = <
      TData = GetAllCandidatesQuery,
      TError = unknown
    >(
      variables?: GetAllCandidatesQueryVariables,
      options?: Omit<UseQueryOptions<GetAllCandidatesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetAllCandidatesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetAllCandidatesQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetAllCandidates'] : ['GetAllCandidates', variables],
    queryFn: fetcher<GetAllCandidatesQuery, GetAllCandidatesQueryVariables>(GetAllCandidatesDocument, variables),
    ...options
  }
    )};

useGetAllCandidatesQuery.getKey = (variables?: GetAllCandidatesQueryVariables) => variables === undefined ? ['GetAllCandidates'] : ['GetAllCandidates', variables];

export const useSuspenseGetAllCandidatesQuery = <
      TData = GetAllCandidatesQuery,
      TError = unknown
    >(
      variables?: GetAllCandidatesQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetAllCandidatesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetAllCandidatesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetAllCandidatesQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetAllCandidatesSuspense'] : ['GetAllCandidatesSuspense', variables],
    queryFn: fetcher<GetAllCandidatesQuery, GetAllCandidatesQueryVariables>(GetAllCandidatesDocument, variables),
    ...options
  }
    )};

useSuspenseGetAllCandidatesQuery.getKey = (variables?: GetAllCandidatesQueryVariables) => variables === undefined ? ['GetAllCandidatesSuspense'] : ['GetAllCandidatesSuspense', variables];


useGetAllCandidatesQuery.fetcher = (variables?: GetAllCandidatesQueryVariables, options?: RequestInit['headers']) => fetcher<GetAllCandidatesQuery, GetAllCandidatesQueryVariables>(GetAllCandidatesDocument, variables, options);

export const GetFeaturedCandidatesDocument = `
    query GetFeaturedCandidates($limit: Int = 4) {
  allCandidate(where: {featured: {eq: true}}, sort: [{order: ASC}], limit: $limit) {
    ...CandidateCard
  }
}
    ${CandidateCardFragmentDoc}`;

export const useGetFeaturedCandidatesQuery = <
      TData = GetFeaturedCandidatesQuery,
      TError = unknown
    >(
      variables?: GetFeaturedCandidatesQueryVariables,
      options?: Omit<UseQueryOptions<GetFeaturedCandidatesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetFeaturedCandidatesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetFeaturedCandidatesQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetFeaturedCandidates'] : ['GetFeaturedCandidates', variables],
    queryFn: fetcher<GetFeaturedCandidatesQuery, GetFeaturedCandidatesQueryVariables>(GetFeaturedCandidatesDocument, variables),
    ...options
  }
    )};

useGetFeaturedCandidatesQuery.getKey = (variables?: GetFeaturedCandidatesQueryVariables) => variables === undefined ? ['GetFeaturedCandidates'] : ['GetFeaturedCandidates', variables];

export const useSuspenseGetFeaturedCandidatesQuery = <
      TData = GetFeaturedCandidatesQuery,
      TError = unknown
    >(
      variables?: GetFeaturedCandidatesQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetFeaturedCandidatesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetFeaturedCandidatesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetFeaturedCandidatesQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetFeaturedCandidatesSuspense'] : ['GetFeaturedCandidatesSuspense', variables],
    queryFn: fetcher<GetFeaturedCandidatesQuery, GetFeaturedCandidatesQueryVariables>(GetFeaturedCandidatesDocument, variables),
    ...options
  }
    )};

useSuspenseGetFeaturedCandidatesQuery.getKey = (variables?: GetFeaturedCandidatesQueryVariables) => variables === undefined ? ['GetFeaturedCandidatesSuspense'] : ['GetFeaturedCandidatesSuspense', variables];


useGetFeaturedCandidatesQuery.fetcher = (variables?: GetFeaturedCandidatesQueryVariables, options?: RequestInit['headers']) => fetcher<GetFeaturedCandidatesQuery, GetFeaturedCandidatesQueryVariables>(GetFeaturedCandidatesDocument, variables, options);

export const GetCandidateBySlugDocument = `
    query GetCandidateBySlug($slug: String!) {
  allCandidate(where: {slug: {current: {eq: $slug}}}, limit: 1) {
    ...CandidateDetail
  }
}
    ${CandidateDetailFragmentDoc}
${PartyDetailFragmentDoc}
${PartyCardFragmentDoc}
${ProvinceDetailFragmentDoc}
${ProvinceCardFragmentDoc}`;

export const useGetCandidateBySlugQuery = <
      TData = GetCandidateBySlugQuery,
      TError = unknown
    >(
      variables: GetCandidateBySlugQueryVariables,
      options?: Omit<UseQueryOptions<GetCandidateBySlugQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetCandidateBySlugQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetCandidateBySlugQuery, TError, TData>(
      {
    queryKey: ['GetCandidateBySlug', variables],
    queryFn: fetcher<GetCandidateBySlugQuery, GetCandidateBySlugQueryVariables>(GetCandidateBySlugDocument, variables),
    ...options
  }
    )};

useGetCandidateBySlugQuery.getKey = (variables: GetCandidateBySlugQueryVariables) => ['GetCandidateBySlug', variables];

export const useSuspenseGetCandidateBySlugQuery = <
      TData = GetCandidateBySlugQuery,
      TError = unknown
    >(
      variables: GetCandidateBySlugQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetCandidateBySlugQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetCandidateBySlugQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetCandidateBySlugQuery, TError, TData>(
      {
    queryKey: ['GetCandidateBySlugSuspense', variables],
    queryFn: fetcher<GetCandidateBySlugQuery, GetCandidateBySlugQueryVariables>(GetCandidateBySlugDocument, variables),
    ...options
  }
    )};

useSuspenseGetCandidateBySlugQuery.getKey = (variables: GetCandidateBySlugQueryVariables) => ['GetCandidateBySlugSuspense', variables];


useGetCandidateBySlugQuery.fetcher = (variables: GetCandidateBySlugQueryVariables, options?: RequestInit['headers']) => fetcher<GetCandidateBySlugQuery, GetCandidateBySlugQueryVariables>(GetCandidateBySlugDocument, variables, options);

export const GetCandidatesByPartyDocument = `
    query GetCandidatesByParty($partyId: ID!) {
  allCandidate(
    where: {party: {_id: {eq: $partyId}}}
    sort: [{order: ASC}, {name: ASC}]
  ) {
    ...CandidateCard
  }
}
    ${CandidateCardFragmentDoc}`;

export const useGetCandidatesByPartyQuery = <
      TData = GetCandidatesByPartyQuery,
      TError = unknown
    >(
      variables: GetCandidatesByPartyQueryVariables,
      options?: Omit<UseQueryOptions<GetCandidatesByPartyQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetCandidatesByPartyQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetCandidatesByPartyQuery, TError, TData>(
      {
    queryKey: ['GetCandidatesByParty', variables],
    queryFn: fetcher<GetCandidatesByPartyQuery, GetCandidatesByPartyQueryVariables>(GetCandidatesByPartyDocument, variables),
    ...options
  }
    )};

useGetCandidatesByPartyQuery.getKey = (variables: GetCandidatesByPartyQueryVariables) => ['GetCandidatesByParty', variables];

export const useSuspenseGetCandidatesByPartyQuery = <
      TData = GetCandidatesByPartyQuery,
      TError = unknown
    >(
      variables: GetCandidatesByPartyQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetCandidatesByPartyQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetCandidatesByPartyQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetCandidatesByPartyQuery, TError, TData>(
      {
    queryKey: ['GetCandidatesByPartySuspense', variables],
    queryFn: fetcher<GetCandidatesByPartyQuery, GetCandidatesByPartyQueryVariables>(GetCandidatesByPartyDocument, variables),
    ...options
  }
    )};

useSuspenseGetCandidatesByPartyQuery.getKey = (variables: GetCandidatesByPartyQueryVariables) => ['GetCandidatesByPartySuspense', variables];


useGetCandidatesByPartyQuery.fetcher = (variables: GetCandidatesByPartyQueryVariables, options?: RequestInit['headers']) => fetcher<GetCandidatesByPartyQuery, GetCandidatesByPartyQueryVariables>(GetCandidatesByPartyDocument, variables, options);

export const GetCandidatesByProvinceDocument = `
    query GetCandidatesByProvince($provinceId: ID!) {
  allCandidate(
    where: {province: {_id: {eq: $provinceId}}}
    sort: [{order: ASC}, {name: ASC}]
  ) {
    ...CandidateCard
  }
}
    ${CandidateCardFragmentDoc}`;

export const useGetCandidatesByProvinceQuery = <
      TData = GetCandidatesByProvinceQuery,
      TError = unknown
    >(
      variables: GetCandidatesByProvinceQueryVariables,
      options?: Omit<UseQueryOptions<GetCandidatesByProvinceQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetCandidatesByProvinceQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetCandidatesByProvinceQuery, TError, TData>(
      {
    queryKey: ['GetCandidatesByProvince', variables],
    queryFn: fetcher<GetCandidatesByProvinceQuery, GetCandidatesByProvinceQueryVariables>(GetCandidatesByProvinceDocument, variables),
    ...options
  }
    )};

useGetCandidatesByProvinceQuery.getKey = (variables: GetCandidatesByProvinceQueryVariables) => ['GetCandidatesByProvince', variables];

export const useSuspenseGetCandidatesByProvinceQuery = <
      TData = GetCandidatesByProvinceQuery,
      TError = unknown
    >(
      variables: GetCandidatesByProvinceQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetCandidatesByProvinceQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetCandidatesByProvinceQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetCandidatesByProvinceQuery, TError, TData>(
      {
    queryKey: ['GetCandidatesByProvinceSuspense', variables],
    queryFn: fetcher<GetCandidatesByProvinceQuery, GetCandidatesByProvinceQueryVariables>(GetCandidatesByProvinceDocument, variables),
    ...options
  }
    )};

useSuspenseGetCandidatesByProvinceQuery.getKey = (variables: GetCandidatesByProvinceQueryVariables) => ['GetCandidatesByProvinceSuspense', variables];


useGetCandidatesByProvinceQuery.fetcher = (variables: GetCandidatesByProvinceQueryVariables, options?: RequestInit['headers']) => fetcher<GetCandidatesByProvinceQuery, GetCandidatesByProvinceQueryVariables>(GetCandidatesByProvinceDocument, variables, options);

export const GetCandidatesForCompareDocument = `
    query GetCandidatesForCompare($ids: [ID!]!) {
  allCandidate(where: {_id: {in: $ids}}) {
    ...CandidateDetail
  }
}
    ${CandidateDetailFragmentDoc}
${PartyDetailFragmentDoc}
${PartyCardFragmentDoc}
${ProvinceDetailFragmentDoc}
${ProvinceCardFragmentDoc}`;

export const useGetCandidatesForCompareQuery = <
      TData = GetCandidatesForCompareQuery,
      TError = unknown
    >(
      variables: GetCandidatesForCompareQueryVariables,
      options?: Omit<UseQueryOptions<GetCandidatesForCompareQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetCandidatesForCompareQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetCandidatesForCompareQuery, TError, TData>(
      {
    queryKey: ['GetCandidatesForCompare', variables],
    queryFn: fetcher<GetCandidatesForCompareQuery, GetCandidatesForCompareQueryVariables>(GetCandidatesForCompareDocument, variables),
    ...options
  }
    )};

useGetCandidatesForCompareQuery.getKey = (variables: GetCandidatesForCompareQueryVariables) => ['GetCandidatesForCompare', variables];

export const useSuspenseGetCandidatesForCompareQuery = <
      TData = GetCandidatesForCompareQuery,
      TError = unknown
    >(
      variables: GetCandidatesForCompareQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetCandidatesForCompareQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetCandidatesForCompareQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetCandidatesForCompareQuery, TError, TData>(
      {
    queryKey: ['GetCandidatesForCompareSuspense', variables],
    queryFn: fetcher<GetCandidatesForCompareQuery, GetCandidatesForCompareQueryVariables>(GetCandidatesForCompareDocument, variables),
    ...options
  }
    )};

useSuspenseGetCandidatesForCompareQuery.getKey = (variables: GetCandidatesForCompareQueryVariables) => ['GetCandidatesForCompareSuspense', variables];


useGetCandidatesForCompareQuery.fetcher = (variables: GetCandidatesForCompareQueryVariables, options?: RequestInit['headers']) => fetcher<GetCandidatesForCompareQuery, GetCandidatesForCompareQueryVariables>(GetCandidatesForCompareDocument, variables, options);

export const GetAllCandidatesForCompareDocument = `
    query GetAllCandidatesForCompare {
  allCandidate(sort: [{order: ASC}, {name: ASC}]) {
    ...CandidateDetail
  }
}
    ${CandidateDetailFragmentDoc}
${PartyDetailFragmentDoc}
${PartyCardFragmentDoc}
${ProvinceDetailFragmentDoc}
${ProvinceCardFragmentDoc}`;

export const useGetAllCandidatesForCompareQuery = <
      TData = GetAllCandidatesForCompareQuery,
      TError = unknown
    >(
      variables?: GetAllCandidatesForCompareQueryVariables,
      options?: Omit<UseQueryOptions<GetAllCandidatesForCompareQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetAllCandidatesForCompareQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetAllCandidatesForCompareQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetAllCandidatesForCompare'] : ['GetAllCandidatesForCompare', variables],
    queryFn: fetcher<GetAllCandidatesForCompareQuery, GetAllCandidatesForCompareQueryVariables>(GetAllCandidatesForCompareDocument, variables),
    ...options
  }
    )};

useGetAllCandidatesForCompareQuery.getKey = (variables?: GetAllCandidatesForCompareQueryVariables) => variables === undefined ? ['GetAllCandidatesForCompare'] : ['GetAllCandidatesForCompare', variables];

export const useSuspenseGetAllCandidatesForCompareQuery = <
      TData = GetAllCandidatesForCompareQuery,
      TError = unknown
    >(
      variables?: GetAllCandidatesForCompareQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetAllCandidatesForCompareQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetAllCandidatesForCompareQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetAllCandidatesForCompareQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetAllCandidatesForCompareSuspense'] : ['GetAllCandidatesForCompareSuspense', variables],
    queryFn: fetcher<GetAllCandidatesForCompareQuery, GetAllCandidatesForCompareQueryVariables>(GetAllCandidatesForCompareDocument, variables),
    ...options
  }
    )};

useSuspenseGetAllCandidatesForCompareQuery.getKey = (variables?: GetAllCandidatesForCompareQueryVariables) => variables === undefined ? ['GetAllCandidatesForCompareSuspense'] : ['GetAllCandidatesForCompareSuspense', variables];


useGetAllCandidatesForCompareQuery.fetcher = (variables?: GetAllCandidatesForCompareQueryVariables, options?: RequestInit['headers']) => fetcher<GetAllCandidatesForCompareQuery, GetAllCandidatesForCompareQueryVariables>(GetAllCandidatesForCompareDocument, variables, options);

export const GetAllPartiesDocument = `
    query GetAllParties {
  allParty(sort: [{order: ASC}, {seats: DESC}]) {
    ...PartyDetail
  }
}
    ${PartyDetailFragmentDoc}
${PartyCardFragmentDoc}`;

export const useGetAllPartiesQuery = <
      TData = GetAllPartiesQuery,
      TError = unknown
    >(
      variables?: GetAllPartiesQueryVariables,
      options?: Omit<UseQueryOptions<GetAllPartiesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetAllPartiesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetAllPartiesQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetAllParties'] : ['GetAllParties', variables],
    queryFn: fetcher<GetAllPartiesQuery, GetAllPartiesQueryVariables>(GetAllPartiesDocument, variables),
    ...options
  }
    )};

useGetAllPartiesQuery.getKey = (variables?: GetAllPartiesQueryVariables) => variables === undefined ? ['GetAllParties'] : ['GetAllParties', variables];

export const useSuspenseGetAllPartiesQuery = <
      TData = GetAllPartiesQuery,
      TError = unknown
    >(
      variables?: GetAllPartiesQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetAllPartiesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetAllPartiesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetAllPartiesQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetAllPartiesSuspense'] : ['GetAllPartiesSuspense', variables],
    queryFn: fetcher<GetAllPartiesQuery, GetAllPartiesQueryVariables>(GetAllPartiesDocument, variables),
    ...options
  }
    )};

useSuspenseGetAllPartiesQuery.getKey = (variables?: GetAllPartiesQueryVariables) => variables === undefined ? ['GetAllPartiesSuspense'] : ['GetAllPartiesSuspense', variables];


useGetAllPartiesQuery.fetcher = (variables?: GetAllPartiesQueryVariables, options?: RequestInit['headers']) => fetcher<GetAllPartiesQuery, GetAllPartiesQueryVariables>(GetAllPartiesDocument, variables, options);

export const GetPartyBySlugDocument = `
    query GetPartyBySlug($slug: String!) {
  allParty(where: {slug: {current: {eq: $slug}}}, limit: 1) {
    ...PartyDetail
  }
}
    ${PartyDetailFragmentDoc}
${PartyCardFragmentDoc}`;

export const useGetPartyBySlugQuery = <
      TData = GetPartyBySlugQuery,
      TError = unknown
    >(
      variables: GetPartyBySlugQueryVariables,
      options?: Omit<UseQueryOptions<GetPartyBySlugQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetPartyBySlugQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetPartyBySlugQuery, TError, TData>(
      {
    queryKey: ['GetPartyBySlug', variables],
    queryFn: fetcher<GetPartyBySlugQuery, GetPartyBySlugQueryVariables>(GetPartyBySlugDocument, variables),
    ...options
  }
    )};

useGetPartyBySlugQuery.getKey = (variables: GetPartyBySlugQueryVariables) => ['GetPartyBySlug', variables];

export const useSuspenseGetPartyBySlugQuery = <
      TData = GetPartyBySlugQuery,
      TError = unknown
    >(
      variables: GetPartyBySlugQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetPartyBySlugQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetPartyBySlugQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetPartyBySlugQuery, TError, TData>(
      {
    queryKey: ['GetPartyBySlugSuspense', variables],
    queryFn: fetcher<GetPartyBySlugQuery, GetPartyBySlugQueryVariables>(GetPartyBySlugDocument, variables),
    ...options
  }
    )};

useSuspenseGetPartyBySlugQuery.getKey = (variables: GetPartyBySlugQueryVariables) => ['GetPartyBySlugSuspense', variables];


useGetPartyBySlugQuery.fetcher = (variables: GetPartyBySlugQueryVariables, options?: RequestInit['headers']) => fetcher<GetPartyBySlugQuery, GetPartyBySlugQueryVariables>(GetPartyBySlugDocument, variables, options);

export const GetPartiesForFilterDocument = `
    query GetPartiesForFilter {
  allParty(sort: [{order: ASC}]) {
    _id
    name
    shortName
  }
}
    `;

export const useGetPartiesForFilterQuery = <
      TData = GetPartiesForFilterQuery,
      TError = unknown
    >(
      variables?: GetPartiesForFilterQueryVariables,
      options?: Omit<UseQueryOptions<GetPartiesForFilterQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetPartiesForFilterQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetPartiesForFilterQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetPartiesForFilter'] : ['GetPartiesForFilter', variables],
    queryFn: fetcher<GetPartiesForFilterQuery, GetPartiesForFilterQueryVariables>(GetPartiesForFilterDocument, variables),
    ...options
  }
    )};

useGetPartiesForFilterQuery.getKey = (variables?: GetPartiesForFilterQueryVariables) => variables === undefined ? ['GetPartiesForFilter'] : ['GetPartiesForFilter', variables];

export const useSuspenseGetPartiesForFilterQuery = <
      TData = GetPartiesForFilterQuery,
      TError = unknown
    >(
      variables?: GetPartiesForFilterQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetPartiesForFilterQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetPartiesForFilterQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetPartiesForFilterQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetPartiesForFilterSuspense'] : ['GetPartiesForFilterSuspense', variables],
    queryFn: fetcher<GetPartiesForFilterQuery, GetPartiesForFilterQueryVariables>(GetPartiesForFilterDocument, variables),
    ...options
  }
    )};

useSuspenseGetPartiesForFilterQuery.getKey = (variables?: GetPartiesForFilterQueryVariables) => variables === undefined ? ['GetPartiesForFilterSuspense'] : ['GetPartiesForFilterSuspense', variables];


useGetPartiesForFilterQuery.fetcher = (variables?: GetPartiesForFilterQueryVariables, options?: RequestInit['headers']) => fetcher<GetPartiesForFilterQuery, GetPartiesForFilterQueryVariables>(GetPartiesForFilterDocument, variables, options);

export const GetAllProvincesDocument = `
    query GetAllProvinces {
  allProvince(sort: [{order: ASC}]) {
    ...ProvinceDetail
  }
}
    ${ProvinceDetailFragmentDoc}
${ProvinceCardFragmentDoc}`;

export const useGetAllProvincesQuery = <
      TData = GetAllProvincesQuery,
      TError = unknown
    >(
      variables?: GetAllProvincesQueryVariables,
      options?: Omit<UseQueryOptions<GetAllProvincesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetAllProvincesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetAllProvincesQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetAllProvinces'] : ['GetAllProvinces', variables],
    queryFn: fetcher<GetAllProvincesQuery, GetAllProvincesQueryVariables>(GetAllProvincesDocument, variables),
    ...options
  }
    )};

useGetAllProvincesQuery.getKey = (variables?: GetAllProvincesQueryVariables) => variables === undefined ? ['GetAllProvinces'] : ['GetAllProvinces', variables];

export const useSuspenseGetAllProvincesQuery = <
      TData = GetAllProvincesQuery,
      TError = unknown
    >(
      variables?: GetAllProvincesQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetAllProvincesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetAllProvincesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetAllProvincesQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetAllProvincesSuspense'] : ['GetAllProvincesSuspense', variables],
    queryFn: fetcher<GetAllProvincesQuery, GetAllProvincesQueryVariables>(GetAllProvincesDocument, variables),
    ...options
  }
    )};

useSuspenseGetAllProvincesQuery.getKey = (variables?: GetAllProvincesQueryVariables) => variables === undefined ? ['GetAllProvincesSuspense'] : ['GetAllProvincesSuspense', variables];


useGetAllProvincesQuery.fetcher = (variables?: GetAllProvincesQueryVariables, options?: RequestInit['headers']) => fetcher<GetAllProvincesQuery, GetAllProvincesQueryVariables>(GetAllProvincesDocument, variables, options);

export const GetProvinceBySlugDocument = `
    query GetProvinceBySlug($slug: String!) {
  allProvince(where: {slug: {current: {eq: $slug}}}, limit: 1) {
    ...ProvinceDetail
  }
}
    ${ProvinceDetailFragmentDoc}
${ProvinceCardFragmentDoc}`;

export const useGetProvinceBySlugQuery = <
      TData = GetProvinceBySlugQuery,
      TError = unknown
    >(
      variables: GetProvinceBySlugQueryVariables,
      options?: Omit<UseQueryOptions<GetProvinceBySlugQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetProvinceBySlugQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetProvinceBySlugQuery, TError, TData>(
      {
    queryKey: ['GetProvinceBySlug', variables],
    queryFn: fetcher<GetProvinceBySlugQuery, GetProvinceBySlugQueryVariables>(GetProvinceBySlugDocument, variables),
    ...options
  }
    )};

useGetProvinceBySlugQuery.getKey = (variables: GetProvinceBySlugQueryVariables) => ['GetProvinceBySlug', variables];

export const useSuspenseGetProvinceBySlugQuery = <
      TData = GetProvinceBySlugQuery,
      TError = unknown
    >(
      variables: GetProvinceBySlugQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetProvinceBySlugQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetProvinceBySlugQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetProvinceBySlugQuery, TError, TData>(
      {
    queryKey: ['GetProvinceBySlugSuspense', variables],
    queryFn: fetcher<GetProvinceBySlugQuery, GetProvinceBySlugQueryVariables>(GetProvinceBySlugDocument, variables),
    ...options
  }
    )};

useSuspenseGetProvinceBySlugQuery.getKey = (variables: GetProvinceBySlugQueryVariables) => ['GetProvinceBySlugSuspense', variables];


useGetProvinceBySlugQuery.fetcher = (variables: GetProvinceBySlugQueryVariables, options?: RequestInit['headers']) => fetcher<GetProvinceBySlugQuery, GetProvinceBySlugQueryVariables>(GetProvinceBySlugDocument, variables, options);

export const GetProvincesForFilterDocument = `
    query GetProvincesForFilter {
  allProvince(sort: [{order: ASC}]) {
    _id
    name
    districts
  }
}
    `;

export const useGetProvincesForFilterQuery = <
      TData = GetProvincesForFilterQuery,
      TError = unknown
    >(
      variables?: GetProvincesForFilterQueryVariables,
      options?: Omit<UseQueryOptions<GetProvincesForFilterQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetProvincesForFilterQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetProvincesForFilterQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetProvincesForFilter'] : ['GetProvincesForFilter', variables],
    queryFn: fetcher<GetProvincesForFilterQuery, GetProvincesForFilterQueryVariables>(GetProvincesForFilterDocument, variables),
    ...options
  }
    )};

useGetProvincesForFilterQuery.getKey = (variables?: GetProvincesForFilterQueryVariables) => variables === undefined ? ['GetProvincesForFilter'] : ['GetProvincesForFilter', variables];

export const useSuspenseGetProvincesForFilterQuery = <
      TData = GetProvincesForFilterQuery,
      TError = unknown
    >(
      variables?: GetProvincesForFilterQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetProvincesForFilterQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetProvincesForFilterQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetProvincesForFilterQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetProvincesForFilterSuspense'] : ['GetProvincesForFilterSuspense', variables],
    queryFn: fetcher<GetProvincesForFilterQuery, GetProvincesForFilterQueryVariables>(GetProvincesForFilterDocument, variables),
    ...options
  }
    )};

useSuspenseGetProvincesForFilterQuery.getKey = (variables?: GetProvincesForFilterQueryVariables) => variables === undefined ? ['GetProvincesForFilterSuspense'] : ['GetProvincesForFilterSuspense', variables];


useGetProvincesForFilterQuery.fetcher = (variables?: GetProvincesForFilterQueryVariables, options?: RequestInit['headers']) => fetcher<GetProvincesForFilterQuery, GetProvincesForFilterQueryVariables>(GetProvincesForFilterDocument, variables, options);

export const GetAllBlogPostsDocument = `
    query GetAllBlogPosts {
  allBlogPost(sort: [{publishedAt: DESC}]) {
    ...BlogPostCard
  }
}
    ${BlogPostCardFragmentDoc}
${AuthorCardFragmentDoc}`;

export const useGetAllBlogPostsQuery = <
      TData = GetAllBlogPostsQuery,
      TError = unknown
    >(
      variables?: GetAllBlogPostsQueryVariables,
      options?: Omit<UseQueryOptions<GetAllBlogPostsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetAllBlogPostsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetAllBlogPostsQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetAllBlogPosts'] : ['GetAllBlogPosts', variables],
    queryFn: fetcher<GetAllBlogPostsQuery, GetAllBlogPostsQueryVariables>(GetAllBlogPostsDocument, variables),
    ...options
  }
    )};

useGetAllBlogPostsQuery.getKey = (variables?: GetAllBlogPostsQueryVariables) => variables === undefined ? ['GetAllBlogPosts'] : ['GetAllBlogPosts', variables];

export const useSuspenseGetAllBlogPostsQuery = <
      TData = GetAllBlogPostsQuery,
      TError = unknown
    >(
      variables?: GetAllBlogPostsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetAllBlogPostsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetAllBlogPostsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetAllBlogPostsQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetAllBlogPostsSuspense'] : ['GetAllBlogPostsSuspense', variables],
    queryFn: fetcher<GetAllBlogPostsQuery, GetAllBlogPostsQueryVariables>(GetAllBlogPostsDocument, variables),
    ...options
  }
    )};

useSuspenseGetAllBlogPostsQuery.getKey = (variables?: GetAllBlogPostsQueryVariables) => variables === undefined ? ['GetAllBlogPostsSuspense'] : ['GetAllBlogPostsSuspense', variables];


useGetAllBlogPostsQuery.fetcher = (variables?: GetAllBlogPostsQueryVariables, options?: RequestInit['headers']) => fetcher<GetAllBlogPostsQuery, GetAllBlogPostsQueryVariables>(GetAllBlogPostsDocument, variables, options);

export const GetFeaturedBlogPostsDocument = `
    query GetFeaturedBlogPosts($limit: Int = 3) {
  allBlogPost(
    where: {featured: {eq: true}}
    sort: [{publishedAt: DESC}]
    limit: $limit
  ) {
    ...BlogPostCard
  }
}
    ${BlogPostCardFragmentDoc}
${AuthorCardFragmentDoc}`;

export const useGetFeaturedBlogPostsQuery = <
      TData = GetFeaturedBlogPostsQuery,
      TError = unknown
    >(
      variables?: GetFeaturedBlogPostsQueryVariables,
      options?: Omit<UseQueryOptions<GetFeaturedBlogPostsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetFeaturedBlogPostsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetFeaturedBlogPostsQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetFeaturedBlogPosts'] : ['GetFeaturedBlogPosts', variables],
    queryFn: fetcher<GetFeaturedBlogPostsQuery, GetFeaturedBlogPostsQueryVariables>(GetFeaturedBlogPostsDocument, variables),
    ...options
  }
    )};

useGetFeaturedBlogPostsQuery.getKey = (variables?: GetFeaturedBlogPostsQueryVariables) => variables === undefined ? ['GetFeaturedBlogPosts'] : ['GetFeaturedBlogPosts', variables];

export const useSuspenseGetFeaturedBlogPostsQuery = <
      TData = GetFeaturedBlogPostsQuery,
      TError = unknown
    >(
      variables?: GetFeaturedBlogPostsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetFeaturedBlogPostsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetFeaturedBlogPostsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetFeaturedBlogPostsQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetFeaturedBlogPostsSuspense'] : ['GetFeaturedBlogPostsSuspense', variables],
    queryFn: fetcher<GetFeaturedBlogPostsQuery, GetFeaturedBlogPostsQueryVariables>(GetFeaturedBlogPostsDocument, variables),
    ...options
  }
    )};

useSuspenseGetFeaturedBlogPostsQuery.getKey = (variables?: GetFeaturedBlogPostsQueryVariables) => variables === undefined ? ['GetFeaturedBlogPostsSuspense'] : ['GetFeaturedBlogPostsSuspense', variables];


useGetFeaturedBlogPostsQuery.fetcher = (variables?: GetFeaturedBlogPostsQueryVariables, options?: RequestInit['headers']) => fetcher<GetFeaturedBlogPostsQuery, GetFeaturedBlogPostsQueryVariables>(GetFeaturedBlogPostsDocument, variables, options);

export const GetLatestBlogPostsDocument = `
    query GetLatestBlogPosts($limit: Int = 3) {
  allBlogPost(sort: [{publishedAt: DESC}], limit: $limit) {
    ...BlogPostCard
  }
}
    ${BlogPostCardFragmentDoc}
${AuthorCardFragmentDoc}`;

export const useGetLatestBlogPostsQuery = <
      TData = GetLatestBlogPostsQuery,
      TError = unknown
    >(
      variables?: GetLatestBlogPostsQueryVariables,
      options?: Omit<UseQueryOptions<GetLatestBlogPostsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetLatestBlogPostsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetLatestBlogPostsQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetLatestBlogPosts'] : ['GetLatestBlogPosts', variables],
    queryFn: fetcher<GetLatestBlogPostsQuery, GetLatestBlogPostsQueryVariables>(GetLatestBlogPostsDocument, variables),
    ...options
  }
    )};

useGetLatestBlogPostsQuery.getKey = (variables?: GetLatestBlogPostsQueryVariables) => variables === undefined ? ['GetLatestBlogPosts'] : ['GetLatestBlogPosts', variables];

export const useSuspenseGetLatestBlogPostsQuery = <
      TData = GetLatestBlogPostsQuery,
      TError = unknown
    >(
      variables?: GetLatestBlogPostsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetLatestBlogPostsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetLatestBlogPostsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetLatestBlogPostsQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetLatestBlogPostsSuspense'] : ['GetLatestBlogPostsSuspense', variables],
    queryFn: fetcher<GetLatestBlogPostsQuery, GetLatestBlogPostsQueryVariables>(GetLatestBlogPostsDocument, variables),
    ...options
  }
    )};

useSuspenseGetLatestBlogPostsQuery.getKey = (variables?: GetLatestBlogPostsQueryVariables) => variables === undefined ? ['GetLatestBlogPostsSuspense'] : ['GetLatestBlogPostsSuspense', variables];


useGetLatestBlogPostsQuery.fetcher = (variables?: GetLatestBlogPostsQueryVariables, options?: RequestInit['headers']) => fetcher<GetLatestBlogPostsQuery, GetLatestBlogPostsQueryVariables>(GetLatestBlogPostsDocument, variables, options);

export const GetBlogPostBySlugDocument = `
    query GetBlogPostBySlug($slug: String!) {
  allBlogPost(where: {slug: {current: {eq: $slug}}}, limit: 1) {
    ...BlogPostDetail
  }
}
    ${BlogPostDetailFragmentDoc}
${AuthorDetailFragmentDoc}
${AuthorCardFragmentDoc}`;

export const useGetBlogPostBySlugQuery = <
      TData = GetBlogPostBySlugQuery,
      TError = unknown
    >(
      variables: GetBlogPostBySlugQueryVariables,
      options?: Omit<UseQueryOptions<GetBlogPostBySlugQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetBlogPostBySlugQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetBlogPostBySlugQuery, TError, TData>(
      {
    queryKey: ['GetBlogPostBySlug', variables],
    queryFn: fetcher<GetBlogPostBySlugQuery, GetBlogPostBySlugQueryVariables>(GetBlogPostBySlugDocument, variables),
    ...options
  }
    )};

useGetBlogPostBySlugQuery.getKey = (variables: GetBlogPostBySlugQueryVariables) => ['GetBlogPostBySlug', variables];

export const useSuspenseGetBlogPostBySlugQuery = <
      TData = GetBlogPostBySlugQuery,
      TError = unknown
    >(
      variables: GetBlogPostBySlugQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetBlogPostBySlugQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetBlogPostBySlugQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetBlogPostBySlugQuery, TError, TData>(
      {
    queryKey: ['GetBlogPostBySlugSuspense', variables],
    queryFn: fetcher<GetBlogPostBySlugQuery, GetBlogPostBySlugQueryVariables>(GetBlogPostBySlugDocument, variables),
    ...options
  }
    )};

useSuspenseGetBlogPostBySlugQuery.getKey = (variables: GetBlogPostBySlugQueryVariables) => ['GetBlogPostBySlugSuspense', variables];


useGetBlogPostBySlugQuery.fetcher = (variables: GetBlogPostBySlugQueryVariables, options?: RequestInit['headers']) => fetcher<GetBlogPostBySlugQuery, GetBlogPostBySlugQueryVariables>(GetBlogPostBySlugDocument, variables, options);

export const GetBlogPostsByCategoryDocument = `
    query GetBlogPostsByCategory($category: String!) {
  allBlogPost(where: {category: {eq: $category}}, sort: [{publishedAt: DESC}]) {
    ...BlogPostCard
  }
}
    ${BlogPostCardFragmentDoc}
${AuthorCardFragmentDoc}`;

export const useGetBlogPostsByCategoryQuery = <
      TData = GetBlogPostsByCategoryQuery,
      TError = unknown
    >(
      variables: GetBlogPostsByCategoryQueryVariables,
      options?: Omit<UseQueryOptions<GetBlogPostsByCategoryQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetBlogPostsByCategoryQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetBlogPostsByCategoryQuery, TError, TData>(
      {
    queryKey: ['GetBlogPostsByCategory', variables],
    queryFn: fetcher<GetBlogPostsByCategoryQuery, GetBlogPostsByCategoryQueryVariables>(GetBlogPostsByCategoryDocument, variables),
    ...options
  }
    )};

useGetBlogPostsByCategoryQuery.getKey = (variables: GetBlogPostsByCategoryQueryVariables) => ['GetBlogPostsByCategory', variables];

export const useSuspenseGetBlogPostsByCategoryQuery = <
      TData = GetBlogPostsByCategoryQuery,
      TError = unknown
    >(
      variables: GetBlogPostsByCategoryQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetBlogPostsByCategoryQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetBlogPostsByCategoryQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetBlogPostsByCategoryQuery, TError, TData>(
      {
    queryKey: ['GetBlogPostsByCategorySuspense', variables],
    queryFn: fetcher<GetBlogPostsByCategoryQuery, GetBlogPostsByCategoryQueryVariables>(GetBlogPostsByCategoryDocument, variables),
    ...options
  }
    )};

useSuspenseGetBlogPostsByCategoryQuery.getKey = (variables: GetBlogPostsByCategoryQueryVariables) => ['GetBlogPostsByCategorySuspense', variables];


useGetBlogPostsByCategoryQuery.fetcher = (variables: GetBlogPostsByCategoryQueryVariables, options?: RequestInit['headers']) => fetcher<GetBlogPostsByCategoryQuery, GetBlogPostsByCategoryQueryVariables>(GetBlogPostsByCategoryDocument, variables, options);

export const GetAllAuthorsDocument = `
    query GetAllAuthors {
  allAuthor {
    ...AuthorDetail
  }
}
    ${AuthorDetailFragmentDoc}
${AuthorCardFragmentDoc}`;

export const useGetAllAuthorsQuery = <
      TData = GetAllAuthorsQuery,
      TError = unknown
    >(
      variables?: GetAllAuthorsQueryVariables,
      options?: Omit<UseQueryOptions<GetAllAuthorsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetAllAuthorsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetAllAuthorsQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetAllAuthors'] : ['GetAllAuthors', variables],
    queryFn: fetcher<GetAllAuthorsQuery, GetAllAuthorsQueryVariables>(GetAllAuthorsDocument, variables),
    ...options
  }
    )};

useGetAllAuthorsQuery.getKey = (variables?: GetAllAuthorsQueryVariables) => variables === undefined ? ['GetAllAuthors'] : ['GetAllAuthors', variables];

export const useSuspenseGetAllAuthorsQuery = <
      TData = GetAllAuthorsQuery,
      TError = unknown
    >(
      variables?: GetAllAuthorsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetAllAuthorsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetAllAuthorsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetAllAuthorsQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetAllAuthorsSuspense'] : ['GetAllAuthorsSuspense', variables],
    queryFn: fetcher<GetAllAuthorsQuery, GetAllAuthorsQueryVariables>(GetAllAuthorsDocument, variables),
    ...options
  }
    )};

useSuspenseGetAllAuthorsQuery.getKey = (variables?: GetAllAuthorsQueryVariables) => variables === undefined ? ['GetAllAuthorsSuspense'] : ['GetAllAuthorsSuspense', variables];


useGetAllAuthorsQuery.fetcher = (variables?: GetAllAuthorsQueryVariables, options?: RequestInit['headers']) => fetcher<GetAllAuthorsQuery, GetAllAuthorsQueryVariables>(GetAllAuthorsDocument, variables, options);

export const GetAuthorBySlugDocument = `
    query GetAuthorBySlug($slug: String!) {
  allAuthor(where: {slug: {current: {eq: $slug}}}, limit: 1) {
    ...AuthorDetail
  }
}
    ${AuthorDetailFragmentDoc}
${AuthorCardFragmentDoc}`;

export const useGetAuthorBySlugQuery = <
      TData = GetAuthorBySlugQuery,
      TError = unknown
    >(
      variables: GetAuthorBySlugQueryVariables,
      options?: Omit<UseQueryOptions<GetAuthorBySlugQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetAuthorBySlugQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetAuthorBySlugQuery, TError, TData>(
      {
    queryKey: ['GetAuthorBySlug', variables],
    queryFn: fetcher<GetAuthorBySlugQuery, GetAuthorBySlugQueryVariables>(GetAuthorBySlugDocument, variables),
    ...options
  }
    )};

useGetAuthorBySlugQuery.getKey = (variables: GetAuthorBySlugQueryVariables) => ['GetAuthorBySlug', variables];

export const useSuspenseGetAuthorBySlugQuery = <
      TData = GetAuthorBySlugQuery,
      TError = unknown
    >(
      variables: GetAuthorBySlugQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetAuthorBySlugQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetAuthorBySlugQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetAuthorBySlugQuery, TError, TData>(
      {
    queryKey: ['GetAuthorBySlugSuspense', variables],
    queryFn: fetcher<GetAuthorBySlugQuery, GetAuthorBySlugQueryVariables>(GetAuthorBySlugDocument, variables),
    ...options
  }
    )};

useSuspenseGetAuthorBySlugQuery.getKey = (variables: GetAuthorBySlugQueryVariables) => ['GetAuthorBySlugSuspense', variables];


useGetAuthorBySlugQuery.fetcher = (variables: GetAuthorBySlugQueryVariables, options?: RequestInit['headers']) => fetcher<GetAuthorBySlugQuery, GetAuthorBySlugQueryVariables>(GetAuthorBySlugDocument, variables, options);

export const GetStatsDocument = `
    query GetStats {
  candidateCount: allCandidate {
    _id
  }
  partyCount: allParty {
    _id
  }
  provinceCount: allProvince {
    _id
  }
  blogPostCount: allBlogPost {
    _id
  }
}
    `;

export const useGetStatsQuery = <
      TData = GetStatsQuery,
      TError = unknown
    >(
      variables?: GetStatsQueryVariables,
      options?: Omit<UseQueryOptions<GetStatsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<GetStatsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<GetStatsQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetStats'] : ['GetStats', variables],
    queryFn: fetcher<GetStatsQuery, GetStatsQueryVariables>(GetStatsDocument, variables),
    ...options
  }
    )};

useGetStatsQuery.getKey = (variables?: GetStatsQueryVariables) => variables === undefined ? ['GetStats'] : ['GetStats', variables];

export const useSuspenseGetStatsQuery = <
      TData = GetStatsQuery,
      TError = unknown
    >(
      variables?: GetStatsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<GetStatsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<GetStatsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<GetStatsQuery, TError, TData>(
      {
    queryKey: variables === undefined ? ['GetStatsSuspense'] : ['GetStatsSuspense', variables],
    queryFn: fetcher<GetStatsQuery, GetStatsQueryVariables>(GetStatsDocument, variables),
    ...options
  }
    )};

useSuspenseGetStatsQuery.getKey = (variables?: GetStatsQueryVariables) => variables === undefined ? ['GetStatsSuspense'] : ['GetStatsSuspense', variables];


useGetStatsQuery.fetcher = (variables?: GetStatsQueryVariables, options?: RequestInit['headers']) => fetcher<GetStatsQuery, GetStatsQueryVariables>(GetStatsDocument, variables, options);
