import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Calendar, MapPin, ExternalLink } from "lucide-react";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Political Parties - All Major Parties in Nepal",
  description: "Explore all major political parties in Nepal. Learn about their history, ideology, leadership, and electoral performance.",
  path: "/parties",
  tags: ["political parties", "Nepal politics", "Nepali Congress", "CPN-UML", "Maoist Centre"],
});

const parties = [
  {
    id: 1,
    name: "Nepali Congress",
    shortName: "NC",
    logo: "https://ui-avatars.com/api/?name=NC&background=DC2626&color=fff&size=128&bold=true",
    color: "bg-red-500",
    ideology: "Social Democracy",
    founded: "1947",
    headquarters: "Sanepa, Lalitpur",
    president: "Sher Bahadur Deuba",
    seats: 89,
    description: "Nepal's oldest democratic party, founded during the struggle against Rana autocracy. Has formed government multiple times since 1990.",
    website: "https://nepalicongress.org",
  },
  {
    id: 2,
    name: "CPN-UML",
    shortName: "UML",
    logo: "https://ui-avatars.com/api/?name=UML&background=2563EB&color=fff&size=128&bold=true",
    color: "bg-blue-600",
    ideology: "Marxism-Leninism",
    founded: "1991",
    headquarters: "Balkhu, Kathmandu",
    president: "KP Sharma Oli",
    seats: 78,
    description: "One of the largest communist parties. KP Sharma Oli became Prime Minister for the fourth time in July 2024.",
    website: "https://cpnuml.org",
  },
  {
    id: 3,
    name: "CPN (Maoist Centre)",
    shortName: "Maoist",
    logo: "https://ui-avatars.com/api/?name=MC&background=B91C1C&color=fff&size=128&bold=true",
    color: "bg-red-700",
    ideology: "Marxism-Leninism-Maoism",
    founded: "1994",
    headquarters: "Paris Danda, Kathmandu",
    president: "Pushpa Kamal Dahal (Prachanda)",
    seats: 32,
    description: "Led by Prachanda, former insurgent party that led the decade-long People's War. Now mainstream democratic party.",
    website: "https://cpmaoistcentre.org.np",
  },
  {
    id: 4,
    name: "Rastriya Swatantra Party",
    shortName: "RSP",
    logo: "https://ui-avatars.com/api/?name=RSP&background=F97316&color=fff&size=128&bold=true",
    color: "bg-orange-500",
    ideology: "Liberalism",
    founded: "2022",
    headquarters: "Kathmandu",
    president: "Rabi Lamichhane",
    seats: 20,
    description: "Founded by TV journalist Rabi Lamichhane. Fourth largest party known for anti-corruption campaigns.",
    website: "https://rastriyaswatantra.com",
  },
  {
    id: 5,
    name: "Rastriya Prajatantra Party",
    shortName: "RPP",
    logo: "https://ui-avatars.com/api/?name=RPP&background=EAB308&color=fff&size=128&bold=true",
    color: "bg-yellow-500",
    ideology: "Conservatism",
    founded: "1990",
    headquarters: "Kathmandu",
    president: "Rajendra Lingden",
    seats: 14,
    description: "Right-wing party advocating for Hindu state. Rabindra Mishra lost Kathmandu-1 by just 125 votes in 2022.",
    website: "https://rpp.org.np",
  },
  {
    id: 6,
    name: "Janata Samajwadi Party",
    shortName: "JSP",
    logo: "https://ui-avatars.com/api/?name=JSP&background=16A34A&color=fff&size=128&bold=true",
    color: "bg-green-600",
    ideology: "Democratic Socialism",
    founded: "2020",
    headquarters: "Janakpur",
    president: "Upendra Yadav",
    seats: 12,
    description: "Focused on Madheshi rights and federal implementation. Strong presence in Terai region.",
    website: "https://janatasamajwadi.org",
  },
  {
    id: 7,
    name: "CPN (Unified Socialist)",
    shortName: "US",
    logo: "https://ui-avatars.com/api/?name=US&background=7C3AED&color=fff&size=128&bold=true",
    color: "bg-purple-600",
    ideology: "Democratic Socialism",
    founded: "2021",
    headquarters: "Kathmandu",
    president: "Madhav Kumar Nepal",
    seats: 10,
    description: "Formed in 2021 after split from CPN-UML. Led by former PM Madhav Kumar Nepal.",
    website: "https://cpnus.org.np",
  },
];

export default function PartiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                Political Parties
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
                Major Political Parties in Nepal
              </h1>
              <p className="text-lg text-muted-foreground">
                Learn about the political parties shaping Nepal's democracy, their ideologies, leadership, and electoral performance.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-8 border-b border-border bg-card">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-3xl font-bold text-primary">25+</p>
                <p className="text-muted-foreground text-sm">Registered Parties</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">275</p>
                <p className="text-muted-foreground text-sm">Parliament Seats</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">7</p>
                <p className="text-muted-foreground text-sm">Provincial Assemblies</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">753</p>
                <p className="text-muted-foreground text-sm">Local Units</p>
              </div>
            </div>
          </div>
        </section>

        {/* Parties Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {parties.map((party, index) => (
                <Card
                  key={party.id}
                  className="overflow-hidden border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elevated animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-0">
                    <div className={`h-2 ${party.color}`} />
                    <div className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-16 h-16 bg-secondary rounded-lg flex items-center justify-center overflow-hidden">
                          <img src={party.logo} alt={party.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-serif text-xl font-bold text-foreground">
                            {party.name}
                          </h3>
                          <Badge variant="secondary" className="mt-1">
                            {party.ideology}
                          </Badge>
                        </div>
                      </div>

                      <p className="text-muted-foreground text-sm mb-4">
                        {party.description}
                      </p>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Users className="h-4 w-4" />
                          <span>President: <span className="text-foreground">{party.president}</span></span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>Founded: <span className="text-foreground">{party.founded}</span></span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{party.headquarters}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
                        <div>
                          <p className="text-2xl font-bold text-primary">{party.seats}</p>
                          <p className="text-xs text-muted-foreground">Parliament Seats</p>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <a href={party.website} target="_blank" rel="noopener noreferrer">
                            Visit Website
                            <ExternalLink className="h-3 w-3 ml-2" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
