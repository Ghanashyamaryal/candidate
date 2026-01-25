"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const quickLinks = [
  { name: "PM Candidate", slug: "balen-shah" },
  { name: "Balen Shah", slug: "balen-shah" },
  { name: "Sobita Gautam", slug: "sobita-gautam" },
  { name: "KP Oli", slug: "kp-sharma-oli" },
];

const HeroSection = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/candidates?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/30 to-background py-8 md:py-16">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-slow" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-xs md:text-sm font-medium mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            Nepal Election 2082 - Be Informed, Vote Wisely
          </div>

          {/* Headline */}
          <h1
            className="font-serif text-3xl md:text-4xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            Know Your <span className="text-gradient">Candidate</span>
          </h1>

          {/* Subheadline */}
          <p
            className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Empowering Nepali citizens with transparent, verified information
            about candidates, political parties, and election processes.
          </p>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="max-w-2xl mx-auto mb-8 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search candidates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 text-base rounded-xl border-2 border-border focus:border-primary shadow-card w-full"
                />
              </div>
              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="h-14 w-full md:w-auto"
              >
                Search
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </form>

          {/* Quick Links */}
          <div
            className="flex flex-wrap justify-center items-center gap-3 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <span className="text-sm text-muted-foreground">Popular:</span>
            {quickLinks.map((candidate) => (
              <Link
                key={candidate.name}
                href={`/candidates/${candidate.slug}`}
                className="text-sm text-primary hover:text-accent transition-colors underline-offset-4 hover:underline"
              >
                {candidate.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
