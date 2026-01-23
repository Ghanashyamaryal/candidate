import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin, Twitter, Mail, Users } from "lucide-react";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Our Team - Meet the People Behind KnowYourCandidate",
  description: "Meet the dedicated team working to bring transparent political information to Nepali citizens.",
  path: "/team",
  tags: ["team", "about us", "staff", "contributors"],
});

const leadership = [
  {
    name: "Prakash Adhikari",
    role: "Founder & Executive Director",
    bio: "Former journalist with 15+ years experience covering Nepali politics. Passionate about civic tech and democratic transparency.",
    image: "https://ui-avatars.com/api/?name=Prakash+Adhikari&background=1e3a5f&color=fff&size=256",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  {
    name: "Sunita Sharma",
    role: "Research Director",
    bio: "PhD in Political Science from TU. Specializes in electoral systems and comparative politics.",
    image: "https://ui-avatars.com/api/?name=Sunita+Sharma&background=7c3aed&color=fff&size=256",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  {
    name: "Rajesh Thapa",
    role: "Chief Technology Officer",
    bio: "Full-stack developer with expertise in civic technology. Previously worked at tech startups in Nepal and abroad.",
    image: "https://ui-avatars.com/api/?name=Rajesh+Thapa&background=0891b2&color=fff&size=256",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
];

const team = [
  { name: "Anita Gurung", role: "Content Manager", image: "https://ui-avatars.com/api/?name=Anita+Gurung&background=ec4899&color=fff&size=128" },
  { name: "Bikash Shrestha", role: "Data Analyst", image: "https://ui-avatars.com/api/?name=Bikash+Shrestha&background=3b82f6&color=fff&size=128" },
  { name: "Dipika Rai", role: "Community Manager", image: "https://ui-avatars.com/api/?name=Dipika+Rai&background=10b981&color=fff&size=128" },
  { name: "Hemant Karki", role: "UX Designer", image: "https://ui-avatars.com/api/?name=Hemant+Karki&background=f59e0b&color=fff&size=128" },
  { name: "Kabita Poudel", role: "Research Analyst", image: "https://ui-avatars.com/api/?name=Kabita+Poudel&background=8b5cf6&color=fff&size=128" },
  { name: "Mukesh Yadav", role: "Backend Developer", image: "https://ui-avatars.com/api/?name=Mukesh+Yadav&background=ef4444&color=fff&size=128" },
  { name: "Nisha Tamang", role: "Social Media Manager", image: "https://ui-avatars.com/api/?name=Nisha+Tamang&background=06b6d4&color=fff&size=128" },
  { name: "Prabhat Koirala", role: "Fact Checker", image: "https://ui-avatars.com/api/?name=Prabhat+Koirala&background=84cc16&color=fff&size=128" },
];

const advisors = [
  { name: "Dr. Ram Sharan Mahat", role: "Electoral Systems Advisor", image: "https://ui-avatars.com/api/?name=Ram+Sharan+Mahat&background=1e3a5f&color=fff&size=128" },
  { name: "Sushila Karki", role: "Legal Advisor", image: "https://ui-avatars.com/api/?name=Sushila+Karki&background=7c3aed&color=fff&size=128" },
  { name: "Prof. Pitamber Sharma", role: "Academic Advisor", image: "https://ui-avatars.com/api/?name=Pitamber+Sharma&background=0891b2&color=fff&size=128" },
];

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Users className="w-12 h-12 mx-auto text-accent mb-4" />
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                Meet Our Team
              </h1>
              <p className="text-lg text-muted-foreground">
                A dedicated group of journalists, researchers, and technologists working to
                strengthen Nepal's democracy through information transparency.
              </p>
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8 text-center">
              Leadership Team
            </h2>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {leadership.map((person, index) => (
                <Card
                  key={person.name}
                  className="overflow-hidden shadow-card animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-0">
                    <div className="aspect-square bg-secondary">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif text-xl font-bold text-foreground">
                        {person.name}
                      </h3>
                      <p className="text-accent font-medium text-sm mb-3">
                        {person.role}
                      </p>
                      <p className="text-muted-foreground text-sm mb-4">
                        {person.bio}
                      </p>
                      <div className="flex gap-3">
                        <a
                          href={person.linkedin}
                          className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                        <a
                          href={person.twitter}
                          className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          <Twitter className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Members */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8 text-center">
              Team Members
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {team.map((person, index) => (
                <div
                  key={person.name}
                  className="text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="w-24 h-24 mx-auto bg-card rounded-full overflow-hidden mb-3 border-2 border-border">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm">
                    {person.name}
                  </h3>
                  <p className="text-muted-foreground text-xs">
                    {person.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Advisors */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8 text-center">
              Advisory Board
            </h2>

            <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {advisors.map((person, index) => (
                <Card
                  key={person.name}
                  className="shadow-card animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-20 h-20 mx-auto bg-secondary rounded-full overflow-hidden mb-4">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-foreground">
                      {person.name}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {person.role}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Join CTA */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-2xl font-bold mb-4">
              Join Our Team
            </h2>
            <p className="text-primary-foreground/70 max-w-xl mx-auto mb-8">
              We're always looking for passionate individuals who want to make a difference.
              Check out our open positions or volunteer opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="accent" size="lg">
                View Open Positions
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                Volunteer With Us
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
