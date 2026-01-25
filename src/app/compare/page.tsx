"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  X,
  Plus,
  Scale,
  GraduationCap,
  Briefcase,
  MapPin,
  FileText,
  Award,
  Wallet,
  Loader2,
  Calendar,
  AlertTriangle,
  History,
} from "lucide-react";
import { useGetAllCandidatesForCompareQuery } from "@/lib/graphql/generated";
import type { CandidateDetailFragment } from "@/lib/graphql/generated";

// Extended candidate type for comparison
type CompareCandidate = CandidateDetailFragment & {
  partyColor: string;
  partyName: string;
  totalAssets: string;
};

function CompareContent() {
  const searchParams = useSearchParams();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [initialized, setInitialized] = useState(false);

  const { data, isLoading: loading, error } = useGetAllCandidatesForCompareQuery();

  // Calculate total assets from asset declaration
  function calculateTotalAssets(assets: CandidateDetailFragment["assetDeclaration"]): string {
    if (!assets) return "Not declared";
    const parts = [assets.property, assets.cash, assets.investments].filter(
      Boolean,
    );
    if (parts.length === 0) return "Not declared";
    return parts.join(" + ");
  }

  // Transform candidates for comparison
  const allCandidates: CompareCandidate[] = (data?.allCandidate ?? []).map(
    (c) => ({
      ...c,
      partyColor: c.party?.color || "bg-gray-500",
      partyName: c.party?.name || "Independent",
      totalAssets: calculateTotalAssets(c.assetDeclaration),
    }),
  );

  // Pre-select candidates based on URL param or default to first two
  useEffect(() => {
    if (allCandidates.length >= 1 && !initialized) {
      const urlCandidateId = searchParams.get("candidates");

      if (urlCandidateId) {
        // If URL has a candidate, include it and add one more different candidate
        const otherCandidate = allCandidates.find(c => c._id !== urlCandidateId);
        if (otherCandidate) {
          setSelectedIds([urlCandidateId, otherCandidate._id!]);
        } else {
          setSelectedIds([urlCandidateId]);
        }
      } else if (allCandidates.length >= 2) {
        // Default: select first two candidates
        setSelectedIds([allCandidates[0]._id!, allCandidates[1]._id!]);
      }
      setInitialized(true);
    }
  }, [allCandidates, initialized, searchParams]);

  const addCandidate = (id: string) => {
    if (!selectedIds.includes(id) && selectedIds.length < 4) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const removeCandidate = (id: string) => {
    setSelectedIds(selectedIds.filter((c) => c !== id));
  };

  const candidatesToCompare = selectedIds
    .map((id) => allCandidates.find((c) => c._id === id)!)
    .filter(Boolean);

  const availableCandidates = allCandidates.filter(
    (c) => c._id && !selectedIds.includes(c._id),
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="flex items-center justify-center py-32">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
            <p className="text-muted-foreground">Loading candidates...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-4 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Scale className="h-8 w-8 text-primary" />
              </div>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Compare Candidates
              </h1>
              <p className="text-muted-foreground">
                Compare up to 4 candidates side-by-side to make an informed
                voting decision.
              </p>
            </div>
          </div>
        </section>

        {/* Candidate Selection */}
        <section className="py-6 border-b border-border bg-card sticky top-16 z-40">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-sm text-muted-foreground">Comparing:</span>
              {candidatesToCompare.map((candidate) => (
                <Badge
                  key={candidate._id}
                  variant="secondary"
                  className="flex items-center gap-2 py-1.5 px-3"
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor: candidate.party?.hexColor || "#6B7280",
                    }}
                  />
                  {candidate.name}
                  <button
                    onClick={() => removeCandidate(candidate._id!)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
              {selectedIds.length < 4 && availableCandidates.length > 0 && (
                <Select onValueChange={addCandidate}>
                  <SelectTrigger className="w-[250px]">
                    <SelectValue placeholder="Add candidate..." />
                  </SelectTrigger>
                  <SelectContent>
                    {availableCandidates.map((candidate) => (
                      <SelectItem key={candidate._id} value={candidate._id!}>
                        <span className="flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{
                              backgroundColor:
                                candidate.party?.hexColor || "#6B7280",
                            }}
                          />
                          {candidate.name} (
                          {candidate.party?.shortName || "IND"})
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            {candidatesToCompare.length < 2 ? (
              <Card className="p-12 text-center">
                <Plus className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">
                  Select at least 2 candidates
                </h3>
                <p className="text-muted-foreground">
                  Use the dropdown above to add candidates for comparison.
                </p>
              </Card>
            ) : (
              <div className="overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr>
                      <th className="text-left p-4 bg-secondary/50 font-medium text-muted-foreground w-32 md:w-48">
                        Criteria
                      </th>
                      {candidatesToCompare.map((candidate) => (
                        <th
                          key={candidate._id}
                          className="p-4 bg-secondary/50 min-w-[220px]"
                        >
                          <div className="flex flex-col items-center gap-3">
                            <div className="w-20 h-20 rounded-full overflow-hidden bg-muted relative">
                              {candidate.image?.asset?.url ? (
                                <Image
                                  src={candidate.image.asset.url}
                                  alt={candidate.name || ""}
                                  fill
                                  className="object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-muted-foreground">
                                  {candidate.name?.charAt(0)}
                                </div>
                              )}
                            </div>
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-2 mb-1">
                                <span
                                  className="w-3 h-3 rounded-full"
                                  style={{
                                    backgroundColor:
                                      candidate.party?.hexColor || "#6B7280",
                                  }}
                                />
                                <span className="text-xs text-accent">
                                  {candidate.party?.name || "Independent"}
                                </span>
                              </div>
                              <Link
                                href={`/candidates/${candidate.slug?.current}`}
                                className="font-serif font-bold text-foreground hover:text-primary transition-colors"
                              >
                                {candidate.name}
                              </Link>
                            </div>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {/* Constituency */}
                    <tr className="border-b border-border">
                      <td className="p-4 font-medium">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-primary" />
                          Constituency
                        </div>
                      </td>
                      {candidatesToCompare.map((candidate) => (
                        <td key={candidate._id} className="p-4 text-center">
                          <div>{candidate.constituency || "N/A"}</div>
                          <div className="text-xs text-muted-foreground">
                            {candidate.province?.name}
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Position */}
                    <tr className="border-b border-border bg-secondary/20">
                      <td className="p-4 font-medium">
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-primary" />
                          Position
                        </div>
                      </td>
                      {candidatesToCompare.map((candidate) => (
                        <td key={candidate._id} className="p-4 text-center">
                          <Badge variant="secondary">
                            {candidate.position || "Candidate"}
                          </Badge>
                        </td>
                      ))}
                    </tr>

                    {/* Age */}
                    <tr className="border-b border-border">
                      <td className="p-4 font-medium">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-primary" />
                          Age
                        </div>
                      </td>
                      {candidatesToCompare.map((candidate) => (
                        <td key={candidate._id} className="p-4 text-center">
                          {candidate.age ? `${candidate.age} years` : "N/A"}
                          {candidate.dob && (
                            <div className="text-xs text-muted-foreground">
                              Born:{" "}
                              {new Date(candidate.dob).toLocaleDateString(
                                "en-US",
                                {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                },
                              )}
                            </div>
                          )}
                        </td>
                      ))}
                    </tr>

                    {/* Education */}
                    <tr className="border-b border-border bg-secondary/20">
                      <td className="p-4 font-medium">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="h-4 w-4 text-primary" />
                          Education
                        </div>
                      </td>
                      {candidatesToCompare.map((candidate) => (
                        <td
                          key={candidate._id}
                          className="p-4 text-center text-sm"
                        >
                          {candidate.education || "N/A"}
                        </td>
                      ))}
                    </tr>

                    {/* Experience */}
                    <tr className="border-b border-border">
                      <td className="p-4 font-medium">
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-primary" />
                          Experience
                        </div>
                      </td>
                      {candidatesToCompare.map((candidate) => (
                        <td key={candidate._id} className="p-4 text-center">
                          {candidate.experience || "N/A"}
                        </td>
                      ))}
                    </tr>

                    {/* Assets */}
                    <tr className="border-b border-border bg-secondary/20">
                      <td className="p-4 font-medium">
                        <div className="flex items-center gap-2">
                          <Wallet className="h-4 w-4 text-primary" />
                          Declared Assets
                        </div>
                      </td>
                      {candidatesToCompare.map((candidate) => (
                        <td key={candidate._id} className="p-4 text-center">
                          <div className="text-sm">
                            {candidate.assetDeclaration?.property && (
                              <div>
                                Property: {candidate.assetDeclaration.property}
                              </div>
                            )}
                            {candidate.assetDeclaration?.cash && (
                              <div>Cash: {candidate.assetDeclaration.cash}</div>
                            )}
                            {candidate.assetDeclaration?.investments && (
                              <div>
                                Investments:{" "}
                                {candidate.assetDeclaration.investments}
                              </div>
                            )}
                            {!candidate.assetDeclaration && "Not declared"}
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Achievements */}
                    <tr className="border-b border-border">
                      <td className="p-4 font-medium align-top">
                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-primary" />
                          Key Achievements
                        </div>
                      </td>
                      {candidatesToCompare.map((candidate) => (
                        <td key={candidate._id} className="p-4 text-center">
                          {candidate.achievements &&
                          candidate.achievements.length > 0 ? (
                            <ul className="text-sm space-y-1">
                              {candidate.achievements
                                .slice(0, 3)
                                .map((item, index) => (
                                  <li key={index}>
                                    <span className="text-accent">• </span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              {candidate.achievements.length > 3 && (
                                <li className="text-xs text-muted-foreground">
                                  +{candidate.achievements.length - 3} more
                                </li>
                              )}
                            </ul>
                          ) : (
                            <span className="text-muted-foreground text-sm">
                              No data
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>

                    {/* Alleged Cases */}
                    <tr className="border-b border-border bg-secondary/20">
                      <td className="p-4 font-medium">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-primary" />
                          Alleged Cases
                        </div>
                      </td>
                      {candidatesToCompare.map((candidate) => (
                        <td key={candidate._id} className="p-4 text-center">
                          <Badge
                            variant={
                              !candidate.criminalRecord ||
                              candidate.criminalRecord === "None"
                                ? "default"
                                : "destructive"
                            }
                          >
                            {candidate.criminalRecord || "No pending cases"}
                          </Badge>
                        </td>
                      ))}
                    </tr>

                    {/* Manifesto / Key Promises */}
                    <tr className="border-b border-border">
                      <td className="p-4 font-medium align-top">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-primary" />
                          Key Promises
                        </div>
                      </td>
                      {candidatesToCompare.map((candidate) => (
                        <td key={candidate._id} className="p-4 text-center">
                          {candidate.manifesto &&
                          candidate.manifesto.length > 0 ? (
                            <ul className="text-sm space-y-1">
                              {candidate.manifesto
                                .slice(0, 4)
                                .map((item, index) => (
                                  <li key={index}>
                                    <span className="text-accent">• </span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              {candidate.manifesto.length > 4 && (
                                <li className="text-xs text-muted-foreground">
                                  +{candidate.manifesto.length - 4} more
                                </li>
                              )}
                            </ul>
                          ) : (
                            <span className="text-muted-foreground text-sm">
                              No data
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>

                    {/* Political History */}
                    <tr className="border-b border-border bg-secondary/20">
                      <td className="p-4 font-medium align-top">
                        <div className="flex items-center gap-2">
                          <History className="h-4 w-4 text-primary" />
                          Political History
                        </div>
                      </td>
                      {candidatesToCompare.map((candidate) => (
                        <td key={candidate._id} className="p-4 text-center">
                          {candidate.politicalHistory &&
                          candidate.politicalHistory.length > 0 ? (
                            <ul className="text-sm space-y-2">
                              {candidate.politicalHistory
                                .slice(0, 3)
                                .map((item, index) => (
                                  <li
                                    key={index}
                                    className="border-l-2 border-primary/30 pl-2 text-left"
                                  >
                                    <div className="font-medium text-xs text-primary">
                                      {item.year}
                                    </div>
                                    <div>{item.position}</div>
                                  </li>
                                ))}
                              {candidate.politicalHistory.length > 3 && (
                                <li className="text-xs text-muted-foreground">
                                  +{candidate.politicalHistory.length - 3} more
                                  positions
                                </li>
                              )}
                            </ul>
                          ) : (
                            <span className="text-muted-foreground text-sm">
                              No data
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>

                    {/* Actions */}
                    <tr>
                      <td className="p-4"></td>
                      {candidatesToCompare.map((candidate) => (
                        <td key={candidate._id} className="p-4 text-center">
                          <Link href={`/candidates/${candidate.slug?.current}`}>
                            <Button variant="outline" size="sm">
                              View Full Profile
                            </Button>
                          </Link>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Tips */}
        <section className="py-8 bg-secondary/30">
          <div className="container mx-auto px-4">
            <Card className="p-6">
              <h3 className="font-serif text-lg font-bold mb-4">
                Tips for Comparing Candidates
              </h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                <div>
                  <strong className="text-foreground">Check Experience:</strong>{" "}
                  Look at their political history and what they've achieved in
                  previous roles.
                </div>
                <div>
                  <strong className="text-foreground">Review Manifesto:</strong>{" "}
                  Compare their promises and see which align with your
                  priorities.
                </div>
                <div>
                  <strong className="text-foreground">Verify Assets:</strong>{" "}
                  Asset declarations help understand their financial
                  transparency.
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background">
          <Header />
          <main className="flex items-center justify-center py-32">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
              <p className="text-muted-foreground">Loading comparison...</p>
            </div>
          </main>
          <Footer />
        </div>
      }
    >
      <CompareContent />
    </Suspense>
  );
}
