import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Compare Candidates Side-by-Side",
  description: "Compare up to 4 candidates side-by-side to make an informed voting decision. Compare manifestos, experience, education, assets, and achievements.",
  path: "/compare",
  tags: ["compare candidates", "candidate comparison", "election comparison", "voting guide"],
});

export default function CompareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
