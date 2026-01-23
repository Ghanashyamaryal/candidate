# SEO Implementation Guide

This Next.js application has been optimized for search engines with comprehensive SEO features.

## SEO Features Implemented

### 1. **Metadata Configuration**
- Comprehensive metadata utility (`src/lib/metadata.ts`)
- Dynamic metadata generation for all pages
- Open Graph tags for social media sharing
- Twitter Card support
- Canonical URLs for all pages

### 2. **Page-Specific Metadata**
All pages include:
- Unique titles and descriptions
- Relevant keywords/tags
- Open Graph images
- Proper meta tags

### 3. **Structured Data (JSON-LD)**
- Organization schema on homepage
- Website schema with search functionality
- Person schema for candidate pages
- Helps search engines understand content

### 4. **Sitemap**
- Dynamic sitemap generation (`src/app/sitemap.ts`)
- Includes all static and dynamic routes
- Proper priority and change frequency settings
- Automatically accessible at `/sitemap.xml`

### 5. **Robots.txt**
- Dynamic robots.txt generation (`src/app/robots.ts`)
- Proper directives for search engines
- Sitemap reference included
- Accessible at `/robots.txt`

### 6. **Manifest**
- Web app manifest for PWA support
- Proper icons and theme colors
- Accessible at `/manifest.json`

## Environment Variables

Add these to your `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://knowyourcandidate.com.np
NEXT_PUBLIC_GOOGLE_VERIFICATION=your-google-verification-code
NEXT_PUBLIC_YANDEX_VERIFICATION=your-yandex-verification-code
NEXT_PUBLIC_YAHOO_VERIFICATION=your-yahoo-verification-code
```

## SEO Best Practices Implemented

1. ✅ Semantic HTML structure
2. ✅ Proper heading hierarchy (h1, h2, h3)
3. ✅ Alt text for images (add to components)
4. ✅ Canonical URLs
5. ✅ Meta descriptions (150-160 characters)
6. ✅ Title tags (50-60 characters)
7. ✅ Open Graph tags
8. ✅ Twitter Cards
9. ✅ Structured data (JSON-LD)
10. ✅ Sitemap.xml
11. ✅ Robots.txt
12. ✅ Mobile-friendly (responsive design)
13. ✅ Fast loading (Next.js optimizations)

## Next Steps for Enhanced SEO

1. **Add alt text to all images** - Update components to use descriptive alt attributes
2. **Create OG images** - Generate 1200x630px images for social sharing
3. **Add breadcrumbs** - Implement breadcrumb navigation with structured data
4. **Optimize images** - Consider using Next.js Image component for better performance
5. **Add hreflang tags** - If supporting multiple languages
6. **Implement pagination** - Add rel="next" and rel="prev" for paginated content
7. **Add FAQ schema** - For FAQ sections
8. **Add Article schema** - For blog posts
9. **Monitor with Google Search Console**
10. **Set up analytics** - Google Analytics or similar

## Testing SEO

1. **Google Rich Results Test**: https://search.google.com/test/rich-results
2. **Google Search Console**: Verify your site
3. **Facebook Sharing Debugger**: https://developers.facebook.com/tools/debug/
4. **Twitter Card Validator**: https://cards-dev.twitter.com/validator
5. **Schema.org Validator**: https://validator.schema.org/

## Page-Specific SEO

### Homepage (`/`)
- Organization schema
- Website schema with search action
- Focus keywords: Nepal elections, candidates, voting guide

### Blog (`/blog`)
- Article schema (can be added per post)
- Focus keywords: election news, political analysis

### Candidates (`/candidates`)
- List page with proper pagination metadata
- Focus keywords: candidates, election candidates

### Candidate Detail (`/candidates/[id]`)
- Person schema
- Article-type metadata
- Focus keywords: candidate name, party, constituency

### Compare (`/compare`)
- Tool/application schema (can be added)
- Focus keywords: compare candidates, election comparison

### About (`/about`)
- AboutPage schema (can be added)
- Focus keywords: about, mission, transparency
