import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Users, MapPin, CheckCircle, Clock } from "lucide-react";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Elections - Upcoming and Past Elections in Nepal",
  description: "Track upcoming elections, view past election results, and understand Nepal's electoral calendar.",
  path: "/elections",
  tags: ["elections", "Nepal elections", "voting", "election results", "election 2082"],
});

const upcomingElections = [
  {
    id: 1,
    name: "Federal Parliament Election 2082",
    type: "Federal",
    date: "November 2025",
    status: "upcoming",
    constituencies: 165,
    registeredVoters: "17.9 million",
    description: "Direct election for 165 constituencies of the House of Representatives.",
  },
  {
    id: 2,
    name: "Provincial Assembly Election 2082",
    type: "Provincial",
    date: "November 2025",
    status: "upcoming",
    constituencies: 330,
    registeredVoters: "17.9 million",
    description: "Election for all seven provincial assemblies across Nepal.",
  },
];

const pastElections = [
  {
    id: 3,
    name: "Local Level Election 2079",
    type: "Local",
    date: "May 13, 2022",
    status: "completed",
    turnout: "65.8%",
    totalVotes: "11.8 million",
    description: "Elections for mayors, deputy mayors, ward chairs, and ward members.",
  },
  {
    id: 4,
    name: "Federal & Provincial Election 2079",
    type: "Federal",
    date: "November 20, 2022",
    status: "completed",
    turnout: "61.25%",
    totalVotes: "10.9 million",
    description: "Combined federal parliament and provincial assembly elections.",
  },
  {
    id: 5,
    name: "Local Level Election 2074",
    type: "Local",
    date: "May-September 2017",
    status: "completed",
    turnout: "73.2%",
    totalVotes: "12.6 million",
    description: "First local elections in 20 years under the new federal structure.",
  },
];

export default function ElectionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                Elections
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
                Nepal's Electoral Calendar
              </h1>
              <p className="text-lg text-muted-foreground">
                Stay informed about upcoming elections and review results from past electoral events.
              </p>
            </div>
          </div>
        </section>

        {/* Upcoming Elections */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <Clock className="h-6 w-6 text-accent" />
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Upcoming Elections
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {upcomingElections.map((election, index) => (
                <Card
                  key={election.id}
                  className="overflow-hidden border-border border-l-4 border-l-accent shadow-card animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <Badge variant="secondary" className="mb-2">
                          {election.type}
                        </Badge>
                        <h3 className="font-serif text-xl font-bold text-foreground">
                          {election.name}
                        </h3>
                      </div>
                      <Badge className="bg-accent text-accent-foreground">
                        Upcoming
                      </Badge>
                    </div>

                    <p className="text-muted-foreground text-sm mb-4">
                      {election.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{election.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{election.constituencies} Constituencies</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm col-span-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{election.registeredVoters} Registered Voters</span>
                      </div>
                    </div>

                    <Button variant="hero" className="w-full">
                      View Candidates
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Past Elections */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Past Elections
              </h2>
            </div>

            <div className="space-y-6">
              {pastElections.map((election, index) => (
                <Card
                  key={election.id}
                  className="overflow-hidden border-border shadow-card animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant="outline">{election.type}</Badge>
                          <Badge variant="secondary" className="bg-green-100 text-green-700">
                            Completed
                          </Badge>
                        </div>
                        <h3 className="font-serif text-xl font-bold text-foreground mb-1">
                          {election.name}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          {election.description}
                        </p>
                      </div>

                      <div className="flex gap-6 text-center">
                        <div>
                          <p className="text-2xl font-bold text-primary">{election.turnout}</p>
                          <p className="text-xs text-muted-foreground">Turnout</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-foreground">{election.totalVotes}</p>
                          <p className="text-xs text-muted-foreground">Total Votes</p>
                        </div>
                        <div className="flex items-center">
                          <Button variant="outline" size="sm">
                            View Results
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Election Types */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8 text-center">
              Types of Elections in Nepal
            </h2>

            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card className="text-center shadow-card">
                <CardContent className="pt-8 pb-6">
                  <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-bold mb-2">Federal Elections</h3>
                  <p className="text-muted-foreground text-sm">
                    Elections for the House of Representatives (275 members) through direct and proportional voting.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center shadow-card">
                <CardContent className="pt-8 pb-6">
                  <div className="w-16 h-16 mx-auto bg-accent/10 rounded-2xl flex items-center justify-center mb-4">
                    <MapPin className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="font-serif text-lg font-bold mb-2">Provincial Elections</h3>
                  <p className="text-muted-foreground text-sm">
                    Elections for 7 Provincial Assemblies with varying seat counts based on population.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center shadow-card">
                <CardContent className="pt-8 pb-6">
                  <div className="w-16 h-16 mx-auto bg-green-500/10 rounded-2xl flex items-center justify-center mb-4">
                    <Calendar className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-serif text-lg font-bold mb-2">Local Elections</h3>
                  <p className="text-muted-foreground text-sm">
                    Elections for 753 local units including metropolitan cities, municipalities, and rural municipalities.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
