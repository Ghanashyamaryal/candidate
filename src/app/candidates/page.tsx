"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  MapPin,
  Grid,
  List,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  useGetAllCandidatesQuery,
  useGetPartiesForFilterQuery,
  useGetProvincesForFilterQuery,
} from "@/lib/graphql/generated";

const ITEMS_PER_PAGE = 20;

function CandidatesContent() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedParty, setSelectedParty] = useState("all");
  const [selectedProvince, setSelectedProvince] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const search = searchParams.get("search");
    if (search) {
      setSearchQuery(search);
    }
  }, [searchParams]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedParty, selectedProvince]);

  const {
    data: candidatesData,
    isLoading: candidatesLoading,
    error: candidatesError,
  } = useGetAllCandidatesQuery();
  const { data: partiesData } = useGetPartiesForFilterQuery();
  const { data: provincesData } = useGetProvincesForFilterQuery();

  const candidates = candidatesData?.allCandidate ?? [];
  const parties = partiesData?.allParty ?? [];
  const provinces = provincesData?.allProvince ?? [];

  const filteredCandidates = useMemo(() => {
    return candidates.filter((candidate) => {
      const matchesSearch =
        !searchQuery ||
        candidate.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        candidate.constituency
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase());

      const matchesParty =
        selectedParty === "all" || candidate.party?._id === selectedParty;
      const matchesProvince =
        selectedProvince === "all" ||
        candidate.province?._id === selectedProvince;

      return matchesSearch && matchesParty && matchesProvince;
    });
  }, [candidates, searchQuery, selectedParty, selectedProvince]);

  const totalPages = Math.ceil(filteredCandidates.length / ITEMS_PER_PAGE);

  const paginatedCandidates = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredCandidates.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredCandidates, currentPage]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-4 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="font-serif text-2xl md:text-3xl font-bold text-foreground ">
                Find Your Candidates
              </h1>
            </div>
          </div>
        </section>

        {/* Search - Sticky on mobile */}
        <section className="py-3 bg-card sticky top-16 z-40 border-b border-border md:border-none">
          <div className="container mx-auto px-4">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or constituency..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </section>

        {/* Filters - Not sticky on mobile */}
        <section className="py-3 bg-card">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-3 items-center">
              <Select value={selectedParty} onValueChange={setSelectedParty}>
                <SelectTrigger className="w-[140px] md:w-48">
                  <SelectValue placeholder="All Parties" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Parties</SelectItem>
                  {parties.map((party) => (
                    <SelectItem key={party._id} value={party._id ?? ""}>
                      {party.shortName || party.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={selectedProvince}
                onValueChange={setSelectedProvince}
              >
                <SelectTrigger className="w-[140px] md:w-48">
                  <SelectValue placeholder="All Provinces" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Provinces</SelectItem>
                  {provinces.map((province) => (
                    <SelectItem key={province._id} value={province._id ?? ""}>
                      {province.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="hidden md:flex gap-2 ml-auto">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-4">
          <div className="container mx-auto px-4">
            {candidatesLoading ? (
              <div className="flex justify-center items-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2 text-muted-foreground">
                  Loading candidates...
                </span>
              </div>
            ) : candidatesError ? (
              <div className="text-center py-20">
                <p className="text-destructive">
                  Failed to load candidates. Please try again later.
                </p>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-8">
                  <p className="text-muted-foreground">
                    Showing{" "}
                    <span className="text-foreground font-medium">
                      {Math.min(
                        (currentPage - 1) * ITEMS_PER_PAGE + 1,
                        filteredCandidates.length,
                      )}
                      -
                      {Math.min(
                        currentPage * ITEMS_PER_PAGE,
                        filteredCandidates.length,
                      )}
                    </span>{" "}
                    of{" "}
                    <span className="text-foreground font-medium">
                      {filteredCandidates.length}
                    </span>{" "}
                    candidates
                  </p>
                </div>

                {filteredCandidates.length === 0 ? (
                  <div className="text-center py-20">
                    <p className="text-muted-foreground">
                      No candidates found matching your criteria.
                    </p>
                  </div>
                ) : (
                  <div
                    className={`grid gap-6 ${viewMode === "grid" ? "md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}
                  >
                    {paginatedCandidates.map((candidate, index) => (
                      <Link
                        key={candidate._id}
                        href={`/candidates/${candidate.slug?.current}`}
                      >
                        <Card
                          className={`overflow-hidden border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elevated cursor-pointer group animate-fade-in ${
                            viewMode === "list" ? "flex" : ""
                          }`}
                          style={{ animationDelay: `${index * 0.05}s` }}
                        >
                          <CardContent
                            className={`p-0 ${viewMode === "list" ? "flex w-full" : ""}`}
                          >
                            <div
                              className={`bg-secondary overflow-hidden relative ${viewMode === "list" ? "w-32 h-32" : "aspect-[4/3]"}`}
                            >
                              {candidate.image?.asset?.url ? (
                                <Image
                                  src={candidate.image.asset.url}
                                  alt={candidate.name ?? ""}
                                  fill
                                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center bg-muted">
                                  <span className="text-4xl text-muted-foreground">
                                    {candidate.name?.charAt(0) ?? "?"}
                                  </span>
                                </div>
                              )}
                            </div>
                            <div
                              className={`p-4 ${viewMode === "list" ? "flex-1 flex flex-col justify-center" : ""}`}
                            >
                              <div className="flex items-center gap-2 mb-2">
                                {candidate.party?.hexColor && (
                                  <div
                                    className="w-3 h-3 rounded-full"
                                    style={{
                                      backgroundColor: candidate.party.hexColor,
                                    }}
                                  />
                                )}
                                {candidate.position && (
                                  <Badge
                                    variant="secondary"
                                    className="text-xs"
                                  >
                                    {candidate.position}
                                  </Badge>
                                )}
                              </div>
                              <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                                {candidate.name}
                              </h3>
                              {candidate.party?.name && (
                                <p className="text-sm text-accent font-medium mt-1">
                                  {candidate.party.name}
                                </p>
                              )}
                              {candidate.constituency && (
                                <div className="flex items-center gap-1 text-muted-foreground text-sm mt-2">
                                  <MapPin className="h-3 w-3" />
                                  {candidate.constituency}
                                </div>
                              )}
                              {viewMode === "list" && (
                                <div className="flex gap-4 mt-3 text-sm text-muted-foreground">
                                  {candidate.education && (
                                    <span>
                                      Education: {candidate.education}
                                    </span>
                                  )}
                                  {candidate.experience && (
                                    <span>
                                      Experience: {candidate.experience}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-8">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>

                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1)
                        .filter((page) => {
                          if (totalPages <= 7) return true;
                          if (page === 1 || page === totalPages) return true;
                          if (Math.abs(page - currentPage) <= 1) return true;
                          return false;
                        })
                        .map((page, idx, arr) => (
                          <span key={page} className="flex items-center">
                            {idx > 0 && arr[idx - 1] !== page - 1 && (
                              <span className="px-2 text-muted-foreground">
                                ...
                              </span>
                            )}
                            <Button
                              variant={
                                currentPage === page ? "default" : "outline"
                              }
                              size="icon"
                              onClick={() => setCurrentPage(page)}
                              className="w-10 h-10"
                            >
                              {page}
                            </Button>
                          </span>
                        ))}
                    </div>

                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
                      }
                      disabled={currentPage === totalPages}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default function CandidatesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background">
          <Header />
          <main className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-muted-foreground">Loading...</span>
          </main>
          <Footer />
        </div>
      }
    >
      <CandidatesContent />
    </Suspense>
  );
}
