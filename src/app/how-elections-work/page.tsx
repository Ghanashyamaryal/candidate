import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  UserCheck,
  FileText,
  Users,
  Vote,
  BarChart3,
  Award,
  Calendar,
  MapPin,
  Building2,
  Scale,
  CheckCircle2,
  Info,
  AlertCircle,
} from "lucide-react";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "How Elections Work in Nepal - Complete Guide",
  description: "Learn about Nepal's electoral system, voting process, and how representatives are elected. A step-by-step guide to understanding federal, provincial, and local elections in Nepal.",
  path: "/how-elections-work",
  type: "website",
  tags: ["Nepal elections", "voting guide", "electoral system", "democracy", "how to vote"],
});

const electionSteps = [
  {
    step: 1,
    title: "Voter Registration",
    icon: UserCheck,
    description: "Register yourself as an eligible voter",
    details: [
      "Must be a Nepali citizen aged 18 or above",
      "Register at your local Election Commission office",
      "Provide citizenship certificate and recent photo",
      "Receive your Voter ID card after verification",
      "Check your name in the voter list before election day",
    ],
    tip: "You can verify your voter registration status online at election.gov.np",
  },
  {
    step: 2,
    title: "Candidate Nomination",
    icon: FileText,
    description: "Candidates file their nominations",
    details: [
      "Political parties select and nominate candidates",
      "Independent candidates can also file nominations",
      "Candidates must pay a deposit fee",
      "Nominations are scrutinized by Election Commission",
      "Final candidate list is published after scrutiny",
    ],
    tip: "Candidates must meet eligibility criteria including age, citizenship, and no criminal record",
  },
  {
    step: 3,
    title: "Election Campaign",
    icon: Users,
    description: "Candidates campaign for votes",
    details: [
      "Campaign period typically lasts 3-4 weeks",
      "Candidates hold rallies, meetings, and door-to-door campaigns",
      "Parties release manifestos outlining their promises",
      "Election Commission monitors campaign spending",
      "Campaign ends 48 hours before polling day (silence period)",
    ],
    tip: "Use this time to research candidates, attend meetings, and make informed decisions",
  },
  {
    step: 4,
    title: "Polling Day",
    icon: Vote,
    description: "Cast your vote at the polling station",
    details: [
      "Polling stations open from 7 AM to 5 PM",
      "Bring your Voter ID card and citizenship certificate",
      "Your finger will be marked with indelible ink",
      "Cast your vote in the Electronic Voting Machine (EVM) or ballot paper",
      "Your vote is secret - no one can see who you voted for",
    ],
    tip: "Arrive early to avoid long queues. Voting typically takes 5-10 minutes",
  },
  {
    step: 5,
    title: "Vote Counting",
    icon: BarChart3,
    description: "Votes are counted and results announced",
    details: [
      "Counting begins after polling ends",
      "Representatives of candidates can observe counting",
      "Results are announced constituency by constituency",
      "Proportional representation seats calculated separately",
      "Final results declared by Election Commission",
    ],
    tip: "Results are typically announced within 24-48 hours of polling",
  },
  {
    step: 6,
    title: "Winner Declaration",
    icon: Award,
    description: "Elected representatives take office",
    details: [
      "Winning candidates receive certificates",
      "New parliament/assembly is formed",
      "Government formation process begins",
      "Elected representatives take oath of office",
      "New government starts functioning",
    ],
    tip: "The party or coalition with majority forms the government",
  },
];

const electionTypes = [
  {
    title: "Federal Elections",
    icon: Building2,
    description: "Elects members to the House of Representatives (Pratinidhi Sabha)",
    seats: "275 seats (165 FPTP + 110 PR)",
    term: "5 years",
    details: [
      "165 members elected through First-Past-The-Post (FPTP) from constituencies",
      "110 members elected through Proportional Representation (PR)",
      "PR seats distributed based on total votes received by parties",
      "Ensures representation of women, Dalits, and marginalized groups",
    ],
  },
  {
    title: "Provincial Elections",
    icon: MapPin,
    description: "Elects members to Provincial Assemblies",
    seats: "550 seats total across 7 provinces",
    term: "5 years",
    details: [
      "Each province has its own Provincial Assembly",
      "Mix of FPTP and PR system similar to federal",
      "Provincial governments handle regional matters",
      "Chief Minister leads the provincial government",
    ],
  },
  {
    title: "Local Elections",
    icon: Users,
    description: "Elects local government representatives",
    seats: "35,000+ positions across 753 local units",
    term: "5 years",
    details: [
      "Elects Mayors, Deputy Mayors, Ward Chairs",
      "753 local units (Metropolitan, Sub-metropolitan, Municipalities, Rural Municipalities)",
      "Direct election of local leaders",
      "Handles local development, services, and governance",
    ],
  },
];

const electoralSystem = [
  {
    title: "First-Past-The-Post (FPTP)",
    icon: CheckCircle2,
    percentage: "60%",
    description: "Direct constituency-based voting",
    details: "The candidate with the most votes in a constituency wins. Simple and direct - one vote, one winner per constituency.",
  },
  {
    title: "Proportional Representation (PR)",
    icon: Scale,
    percentage: "40%",
    description: "Party-based voting for proportional seats",
    details: "Voters also vote for a party. Seats are distributed based on the percentage of total votes each party receives nationwide.",
  },
];

const importantDates = [
  { event: "Voter Registration Deadline", date: "Usually 35 days before election" },
  { event: "Candidate Nomination", date: "21 days before election" },
  { event: "Nomination Scrutiny", date: "18 days before election" },
  { event: "Final Candidate List", date: "15 days before election" },
  { event: "Campaign Period Ends", date: "48 hours before polling" },
  { event: "Polling Day", date: "As announced by Election Commission" },
];

const voterRequirements = [
  "Must be a citizen of Nepal",
  "Must be 18 years of age or above on election day",
  "Must be registered in the voter roll",
  "Must not be declared of unsound mind by court",
  "Must not be disqualified by law",
];

export default function HowElectionsWorkPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4">
                Voter Education
              </Badge>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                How Elections Work in Nepal
              </h1>
              <p className="text-lg text-muted-foreground">
                A comprehensive guide to understanding Nepal's democratic process, from voter registration to government formation. Learn how your vote shapes the nation.
              </p>
            </div>
          </div>
        </section>

        {/* Election Steps */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                The Election Process: Step by Step
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Follow these six steps to understand how elections are conducted in Nepal, from registration to result declaration.
              </p>
            </div>

            <div className="grid gap-8 max-w-4xl mx-auto">
              {electionSteps.map((step, index) => (
                <Card key={step.step} className="overflow-hidden border-border hover:border-primary/30 transition-colors">
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row">
                      {/* Step Number */}
                      <div className="bg-primary/10 p-6 flex items-center justify-center md:w-32">
                        <div className="text-center">
                          <span className="text-sm text-primary font-medium">Step</span>
                          <div className="font-serif text-4xl font-bold text-primary">{step.step}</div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 p-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-lg bg-accent/10 shrink-0">
                            <step.icon className="h-6 w-6 text-accent" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                              {step.title}
                            </h3>
                            <p className="text-muted-foreground mb-4">{step.description}</p>

                            <ul className="space-y-2 mb-4">
                              {step.details.map((detail, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                  <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                                  <span className="text-muted-foreground">{detail}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="flex items-start gap-2 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                              <Info className="h-4 w-4 text-blue-500 mt-0.5 shrink-0" />
                              <p className="text-sm text-blue-700 dark:text-blue-300">{step.tip}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Types of Elections */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                Types of Elections in Nepal
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Nepal conducts three levels of elections as part of its federal democratic republic system.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {electionTypes.map((type) => (
                <Card key={type.title} className="h-full">
                  <CardContent className="p-6">
                    <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4">
                      <type.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                      {type.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">{type.description}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Seats:</span>
                        <span className="font-medium text-foreground">{type.seats}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Term:</span>
                        <span className="font-medium text-foreground">{type.term}</span>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {type.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                          <span className="text-muted-foreground">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Electoral System */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                Nepal's Mixed Electoral System
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Nepal uses a mixed electoral system combining two voting methods to ensure both direct representation and proportional fairness.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {electoralSystem.map((system) => (
                <Card key={system.title} className="relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4">
                    <span className="font-serif text-4xl font-bold text-primary/20">{system.percentage}</span>
                  </div>
                  <CardContent className="p-6">
                    <div className="p-3 rounded-lg bg-accent/10 w-fit mb-4">
                      <system.icon className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                      {system.title}
                    </h3>
                    <p className="text-accent font-medium text-sm mb-3">{system.description}</p>
                    <p className="text-muted-foreground text-sm">{system.details}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-xl bg-primary/5 border border-primary/20 max-w-4xl mx-auto">
              <div className="flex items-start gap-4">
                <AlertCircle className="h-6 w-6 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Why Mixed System?</h4>
                  <p className="text-muted-foreground text-sm">
                    The mixed system ensures that voters have direct representation through FPTP while also giving smaller parties and marginalized groups fair representation through PR. This balances local accountability with national proportionality.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Voter Requirements & Important Dates */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Voter Requirements */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-lg bg-green-500/10">
                      <UserCheck className="h-5 w-5 text-green-500" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground">
                      Who Can Vote?
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {voterRequirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                        <span className="text-muted-foreground">{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Important Dates */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground">
                      Key Election Timeline
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {importantDates.map((item, i) => (
                      <li key={i} className="flex items-start justify-between gap-4 pb-3 border-b border-border last:border-0 last:pb-0">
                        <span className="text-muted-foreground">{item.event}</span>
                        <span className="text-foreground font-medium text-sm whitespace-nowrap">{item.date}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                Your Vote Matters
              </h2>
              <p className="text-muted-foreground mb-8">
                Every vote counts in shaping Nepal's future. Make sure you're registered, informed about candidates, and ready to participate in the democratic process.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/candidates" className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
                  Explore Candidates
                </a>
                <a href="/voter-guide" className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-border text-foreground font-medium hover:bg-secondary transition-colors">
                  Voter Guide
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
