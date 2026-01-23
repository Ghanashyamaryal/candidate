import type { Metadata } from "next";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ElectionCountdown from "@/components/ElectionCountdown";
import FeaturedCandidates from "@/components/FeaturedCandidates";
import HowItWorks from "@/components/HowItWorks";
import StatsSection from "@/components/StatsSection";
import BlogPreview from "@/components/BlogPreview";
import Footer from "@/components/Footer";
import Script from "next/script";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Know Your Candidate - Nepal Election 2082",
  description: "Empowering Nepali citizens with transparent, verified information about candidates, political parties, and election processes. Search candidates, compare profiles, and make informed voting decisions.",
  path: "/",
  tags: ["Nepal elections", "candidates", "voting guide", "election 2082", "political information", "democracy"],
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://knowyourcandidate.com.np";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "KnowYourCandidate",
  url: baseUrl,
  logo: `${baseUrl}/logo.png`,
  description: "Empowering Nepali citizens with transparent, verified information about candidates, political parties, and election processes.",
  sameAs: [
    "https://facebook.com/knowyourcandidate",
    "https://twitter.com/knowyourcandidatenp",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Service",
    areaServed: "NP",
    availableLanguage: ["en", "ne"],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "KnowYourCandidate",
  url: baseUrl,
  description: "Your guide to informed voting in Nepal",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${baseUrl}/candidates?search={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default function HomePage() {
  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <ElectionCountdown />
          <FeaturedCandidates />
          <StatsSection />
          <HowItWorks />
          <BlogPreview />
        </main>
        <Footer />
      </div>
    </>
  );
}
