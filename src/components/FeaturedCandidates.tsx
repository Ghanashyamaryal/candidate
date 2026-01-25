"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetFeaturedCandidatesQuery } from "@/lib/graphql/generated";

const FeaturedCandidates = () => {
  const { data, isLoading, error } = useGetFeaturedCandidatesQuery({
    limit: 8,
  });

  const candidates = data?.allCandidate ?? [];

  if (error) {
    return null;
  }

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              Featured Profiles
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
              Know Your Candidates
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              Explore comprehensive profiles of candidates contesting in Nepal's
              2082 elections.
            </p>
          </div>
          <Link href="/candidates">
            <Button variant="outline" className="self-start md:self-auto">
              View All Candidates
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : candidates.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No featured candidates available.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {candidates.map((candidate, index) => (
              <Link
                key={candidate._id}
                href={`/candidates/${candidate.slug?.current}`}
              >
                <Card
                  className="group overflow-hidden border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elevated cursor-pointer animate-fade-in h-full"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-0">
                    {/* Image */}
                    <div className="relative aspect-[4/3] bg-secondary overflow-hidden">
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
                      {candidate.party?.hexColor && (
                        <div
                          className="absolute top-3 left-3 w-3 h-3 rounded-full"
                          style={{ backgroundColor: candidate.party.hexColor }}
                        />
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      {candidate.position && (
                        <Badge variant="secondary" className="mb-2 text-xs">
                          {candidate.position}
                        </Badge>
                      )}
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
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedCandidates;
