import Link from "next/link";
import { ArrowRight, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const candidates = [
  {
    id: 7,
    name: "KP Sharma Oli",
    party: "CPN-UML",
    constituency: "Jhapa-5",
    position: "Prime Minister",
    image: "https://ui-avatars.com/api/?name=KP+Sharma+Oli&background=2563EB&color=fff&size=256",
    partyColor: "bg-blue-600",
  },
  {
    id: 8,
    name: "Sher Bahadur Deuba",
    party: "Nepali Congress",
    constituency: "Dadeldhura-1",
    position: "Former Prime Minister",
    image: "https://ui-avatars.com/api/?name=Sher+Bahadur+Deuba&background=DC2626&color=fff&size=256",
    partyColor: "bg-red-500",
  },
  {
    id: 6,
    name: "Pushpa Kamal Dahal",
    party: "CPN (Maoist Centre)",
    constituency: "Gorkha-2",
    position: "Former Prime Minister",
    image: "https://ui-avatars.com/api/?name=Pushpa+Kamal+Dahal&background=B91C1C&color=fff&size=256",
    partyColor: "bg-red-700",
  },
  {
    id: 5,
    name: "Rabi Lamichhane",
    party: "Rastriya Swatantra Party",
    constituency: "Chitwan-2",
    position: "RSP President",
    image: "https://ui-avatars.com/api/?name=Rabi+Lamichhane&background=F97316&color=fff&size=256",
    partyColor: "bg-orange-500",
  },
];

const FeaturedCandidates = () => {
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
              Explore comprehensive profiles of candidates contesting in Nepal's 2082 elections.
            </p>
          </div>
          <Link href="/candidates">
            <Button variant="outline" className="self-start md:self-auto">
              View All Candidates
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {candidates.map((candidate, index) => (
            <Link key={candidate.id} href={`/candidates/${candidate.id}`}>
              <Card 
                className="group overflow-hidden border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elevated cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
              <CardContent className="p-0">
                {/* Image */}
                <div className="relative aspect-[4/3] bg-secondary overflow-hidden">
                  <img
                    src={candidate.image}
                    alt={candidate.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className={`absolute top-3 left-3 w-3 h-3 ${candidate.partyColor} rounded-full`} />
                </div>
                
                {/* Content */}
                <div className="p-4">
                  <Badge variant="secondary" className="mb-2 text-xs">
                    {candidate.position}
                  </Badge>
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
                </div>
              </CardContent>
            </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCandidates;
