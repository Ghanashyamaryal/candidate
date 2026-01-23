"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, Grid, List } from "lucide-react";

const candidates = [
  {
    id: 1,
    name: "Prakash Man Singh",
    party: "Nepali Congress",
    constituency: "Kathmandu-1",
    position: "Member of Parliament",
    image: "https://ui-avatars.com/api/?name=Prakash+Man+Singh&background=DC2626&color=fff&size=256",
    partyColor: "bg-red-500",
    education: "MA Political Science",
    experience: "30+ years",
  },
  {
    id: 2,
    name: "Prem Lal Maharjan",
    party: "CPN-UML",
    constituency: "Lalitpur-2",
    position: "Member of Parliament",
    image: "https://ui-avatars.com/api/?name=Prem+Lal+Maharjan&background=2563EB&color=fff&size=256",
    partyColor: "bg-blue-600",
    education: "MA Economics",
    experience: "20 years",
  },
  {
    id: 3,
    name: "Krishna Gopal Shrestha",
    party: "CPN-UML",
    constituency: "Kathmandu-9",
    position: "Member of Parliament",
    image: "https://ui-avatars.com/api/?name=Krishna+Gopal+Shrestha&background=2563EB&color=fff&size=256",
    partyColor: "bg-blue-600",
    education: "BA Law",
    experience: "15 years",
  },
  {
    id: 4,
    name: "Pradeep Paudel",
    party: "Nepali Congress",
    constituency: "Kathmandu-5",
    position: "Member of Parliament",
    image: "https://ui-avatars.com/api/?name=Pradeep+Paudel&background=DC2626&color=fff&size=256",
    partyColor: "bg-red-500",
    education: "MA Public Administration",
    experience: "18 years",
  },
  {
    id: 5,
    name: "Rabi Lamichhane",
    party: "Rastriya Swatantra Party",
    constituency: "Chitwan-2",
    position: "Member of Parliament",
    image: "https://ui-avatars.com/api/?name=Rabi+Lamichhane&background=F97316&color=fff&size=256",
    partyColor: "bg-orange-500",
    education: "Journalism",
    experience: "TV Host, New to Politics",
  },
  {
    id: 6,
    name: "Pushpa Kamal Dahal",
    party: "CPN (Maoist Centre)",
    constituency: "Gorkha-2",
    position: "Member of Parliament",
    image: "https://ui-avatars.com/api/?name=Pushpa+Kamal+Dahal&background=B91C1C&color=fff&size=256",
    partyColor: "bg-red-700",
    education: "BA",
    experience: "40+ years",
  },
  {
    id: 7,
    name: "KP Sharma Oli",
    party: "CPN-UML",
    constituency: "Jhapa-5",
    position: "Prime Minister",
    image: "https://ui-avatars.com/api/?name=KP+Sharma+Oli&background=2563EB&color=fff&size=256",
    partyColor: "bg-blue-600",
    education: "Self-educated",
    experience: "40+ years",
  },
  {
    id: 8,
    name: "Sher Bahadur Deuba",
    party: "Nepali Congress",
    constituency: "Dadeldhura-1",
    position: "Former Prime Minister",
    image: "https://ui-avatars.com/api/?name=Sher+Bahadur+Deuba&background=DC2626&color=fff&size=256",
    partyColor: "bg-red-500",
    education: "MA Law, MPA",
    experience: "45+ years",
  },
  {
    id: 9,
    name: "Rabindra Mishra",
    party: "Rastriya Prajatantra Party",
    constituency: "Kathmandu-1",
    position: "Political Leader",
    image: "https://ui-avatars.com/api/?name=Rabindra+Mishra&background=EAB308&color=fff&size=256",
    partyColor: "bg-yellow-500",
    education: "Journalism",
    experience: "BBC Journalist, New to Politics",
  },
];

export default function CandidatesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                Candidate Directory
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
                Find Your Candidates
              </h1>
              <p className="text-lg text-muted-foreground">
                Explore comprehensive profiles of all candidates contesting in Nepal's elections. Filter by party, constituency, or position.
              </p>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-6 border-b border-border bg-card sticky top-16 z-40">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="All Parties" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Parties</SelectItem>
                  <SelectItem value="nc">Nepali Congress</SelectItem>
                  <SelectItem value="uml">CPN-UML</SelectItem>
                  <SelectItem value="maoist">Maoist Centre</SelectItem>
                  <SelectItem value="rsp">RSP</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="All Districts" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Districts</SelectItem>
                  <SelectItem value="kathmandu">Kathmandu</SelectItem>
                  <SelectItem value="lalitpur">Lalitpur</SelectItem>
                  <SelectItem value="bhaktapur">Bhaktapur</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex gap-2">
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
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-8">
              <p className="text-muted-foreground">
                Showing <span className="text-foreground font-medium">{candidates.length}</span> candidates
              </p>
            </div>

            <div className={`grid gap-6 ${viewMode === "grid" ? "md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
              {candidates.map((candidate, index) => (
                <Link key={candidate.id} href={`/candidates/${candidate.id}`}>
                  <Card
                    className={`overflow-hidden border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elevated cursor-pointer group animate-fade-in ${
                      viewMode === "list" ? "flex" : ""
                    }`}
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <CardContent className={`p-0 ${viewMode === "list" ? "flex w-full" : ""}`}>
                      <div className={`bg-secondary overflow-hidden ${viewMode === "list" ? "w-32 h-32" : "aspect-[4/3]"}`}>
                        <img
                          src={candidate.image}
                          alt={candidate.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className={`p-4 ${viewMode === "list" ? "flex-1 flex flex-col justify-center" : ""}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`w-3 h-3 ${candidate.partyColor} rounded-full`} />
                          <Badge variant="secondary" className="text-xs">
                            {candidate.position}
                          </Badge>
                        </div>
                        <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                          {candidate.name}
                        </h3>
                        <p className="text-sm text-accent font-medium mt-1">
                          {candidate.party}
                        </p>
                        <div className="flex items-center gap-1 text-muted-foreground text-sm mt-2">
                          <MapPin className="h-3 w-3" />
                          {candidate.constituency}
                        </div>
                        {viewMode === "list" && (
                          <div className="flex gap-4 mt-3 text-sm text-muted-foreground">
                            <span>📚 {candidate.education}</span>
                            <span>⏱️ {candidate.experience}</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2 mt-12">
              <Button variant="outline" disabled>Previous</Button>
              <Button variant="default">1</Button>
              <Button variant="outline">2</Button>
              <Button variant="outline">3</Button>
              <Button variant="outline">Next</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
