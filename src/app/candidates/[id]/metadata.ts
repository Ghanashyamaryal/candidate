import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";

// Mock candidate data - in real app, fetch from API
const candidatesData: Record<string, {
  id: number;
  name: string;
  party: string;
  constituency: string;
  position: string;
  bio: string;
}> = {
  "1": {
    id: 1,
    name: "Ram Bahadur Sharma",
    party: "Nepali Congress",
    constituency: "Kathmandu-1",
    position: "Parliamentary Candidate",
    bio: "Ram Bahadur Sharma is a seasoned politician with over 15 years of experience in public service.",
  }
};

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const candidate = candidatesData[params.id] || candidatesData["1"];
  const title = `${candidate.name} - ${candidate.party} Candidate for ${candidate.constituency}`;
  const description = `${candidate.bio} Running for ${candidate.position} in ${candidate.constituency}. View complete profile, manifesto, political history, and asset declaration.`;

  return createMetadata({
    title,
    description,
    path: `/candidates/${params.id}`,
    type: "article",
    tags: [candidate.name, candidate.party, candidate.constituency, "Nepal election", "candidate profile"],
  });
}
