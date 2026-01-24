import { candidate } from './candidate';
import { party } from './party';
import { province } from './province';
import { author } from './author';
import { blogPost } from './blogPost';
import { politicalHistoryItem } from './politicalHistoryItem';
import { assetDeclaration } from './assetDeclaration';

export const schemaTypes = [
  // Object types (must be registered before documents that use them)
  politicalHistoryItem,
  assetDeclaration,

  // Core content types
  candidate,
  party,
  province,

  // Blog
  author,
  blogPost,
];
