import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Candidate Directory - Find Your Candidates",
  description: "Explore comprehensive profiles of all candidates contesting in Nepal's elections. Filter by party, constituency, or position. Get detailed information about candidates' backgrounds, manifestos, and political history.",
  path: "/candidates",
  tags: ["candidates", "election candidates", "Nepal candidates", "political candidates", "candidate profiles"],
});

export default function CandidatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
