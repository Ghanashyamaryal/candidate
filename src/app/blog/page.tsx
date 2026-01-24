import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import BlogContent from "./BlogContent";

export const metadata: Metadata = createMetadata({
  title: "Election News & Analysis Blog",
  description: "Stay informed with expert analysis, educational guides, and the latest updates on Nepal's political landscape. Read about electoral systems, party positions, voter guides, and election insights.",
  path: "/blog",
  type: "website",
  tags: ["election news", "political analysis", "voter guide", "Nepal politics", "election insights"],
});

export default function BlogPage() {
  return <BlogContent />;
}
