import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, BookOpen } from "lucide-react";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Glossary - Political & Electoral Terms",
  description: "Learn the meaning of political and electoral terms used in Nepal's democratic system.",
  path: "/glossary",
  tags: ["glossary", "political terms", "electoral terms", "definitions"],
});

const glossaryTerms = [
  {
    term: "Ballot Paper",
    definition: "The official paper on which voters mark their choice of candidate or party during elections.",
    nepali: "मतदान पत्र",
  },
  {
    term: "By-election",
    definition: "An election held to fill a vacancy that occurs between general elections, usually due to death, resignation, or disqualification of a sitting member.",
    nepali: "उप-निर्वाचन",
  },
  {
    term: "Constituency",
    definition: "A geographical area represented by an elected official. Nepal has 165 federal constituencies and 330 provincial constituencies.",
    nepali: "निर्वाचन क्षेत्र",
  },
  {
    term: "Election Commission",
    definition: "The independent constitutional body responsible for conducting, supervising, and directing all elections in Nepal.",
    nepali: "निर्वाचन आयोग",
  },
  {
    term: "Electoral Roll",
    definition: "The official list of all eligible voters in a constituency, also known as the voter list.",
    nepali: "मतदाता नामावली",
  },
  {
    term: "FPTP (First-Past-The-Post)",
    definition: "An electoral system where the candidate with the most votes in a constituency wins, regardless of whether they have a majority.",
    nepali: "बहुमत प्रणाली",
  },
  {
    term: "House of Representatives",
    definition: "The lower house of Nepal's federal parliament, consisting of 275 members (165 FPTP + 110 PR).",
    nepali: "प्रतिनिधि सभा",
  },
  {
    term: "Manifesto",
    definition: "A public declaration of policies, aims, and motives issued by a political party or candidate before an election.",
    nepali: "घोषणापत्र",
  },
  {
    term: "National Assembly",
    definition: "The upper house of Nepal's federal parliament, consisting of 59 members elected by an electoral college.",
    nepali: "राष्ट्रिय सभा",
  },
  {
    term: "Polling Station",
    definition: "The designated location where voters go to cast their ballots on election day.",
    nepali: "मतदान केन्द्र",
  },
  {
    term: "Proportional Representation (PR)",
    definition: "An electoral system where parties receive seats in proportion to the votes they receive nationwide.",
    nepali: "समानुपातिक प्रतिनिधित्व",
  },
  {
    term: "Provincial Assembly",
    definition: "The legislative body of each of Nepal's seven provinces, with members elected through FPTP and PR systems.",
    nepali: "प्रदेश सभा",
  },
  {
    term: "Returning Officer",
    definition: "The official responsible for conducting elections in a constituency and declaring results.",
    nepali: "निर्वाचन अधिकृत",
  },
  {
    term: "Voter ID",
    definition: "The identification card issued by the Election Commission to registered voters.",
    nepali: "मतदाता परिचयपत्र",
  },
  {
    term: "Ward",
    definition: "The smallest administrative and electoral unit in Nepal's local government structure.",
    nepali: "वडा",
  },
];

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function GlossaryPage() {
  const groupedTerms = glossaryTerms.reduce((acc, term) => {
    const letter = term.term[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(term);
    return acc;
  }, {} as Record<string, typeof glossaryTerms>);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <BookOpen className="w-12 h-12 mx-auto text-accent mb-4" />
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                Political Glossary
              </h1>
              <p className="text-lg text-muted-foreground">
                Learn the meaning of political and electoral terms used in Nepal's democratic system.
              </p>
            </div>
          </div>
        </section>

        {/* Search */}
        <section className="py-6 border-b border-border bg-card sticky top-16 z-40">
          <div className="container mx-auto px-4">
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search terms..." className="pl-10" />
            </div>
          </div>
        </section>

        {/* Alphabet Navigation */}
        <section className="py-4 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-2">
              {alphabet.map((letter) => (
                <a
                  key={letter}
                  href={`#${letter}`}
                  className={`w-8 h-8 flex items-center justify-center rounded text-sm font-medium transition-colors ${
                    groupedTerms[letter]
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-muted text-muted-foreground cursor-not-allowed"
                  }`}
                >
                  {letter}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Terms */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto space-y-12">
              {Object.entries(groupedTerms)
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([letter, terms]) => (
                  <div key={letter} id={letter}>
                    <h2 className="font-serif text-3xl font-bold text-primary mb-6 border-b border-border pb-2">
                      {letter}
                    </h2>
                    <div className="space-y-4">
                      {terms.map((item, index) => (
                        <Card
                          key={item.term}
                          className="shadow-card animate-fade-in"
                          style={{ animationDelay: `${index * 0.05}s` }}
                        >
                          <CardContent className="p-5">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <h3 className="font-serif text-lg font-bold text-foreground">
                                  {item.term}
                                </h3>
                                <p className="text-sm text-accent mb-2">{item.nepali}</p>
                                <p className="text-muted-foreground text-sm">
                                  {item.definition}
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
