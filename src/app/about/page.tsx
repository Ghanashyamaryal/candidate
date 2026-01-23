import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Users, Shield, Mail } from "lucide-react";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "About Us - Empowering Informed Democracy",
  description: "KnowYourCandidate is Nepal's leading non-partisan platform dedicated to providing citizens with transparent, verified information about political candidates and elections.",
  path: "/about",
  tags: ["about", "mission", "transparency", "democracy", "Nepal politics"],
});

const values = [
  {
    icon: Target,
    title: "Accuracy",
    description: "We verify all information through multiple credible sources before publishing.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "Our methodology and sources are always available for public scrutiny.",
  },
  {
    icon: Users,
    title: "Non-Partisan",
    description: "We maintain strict political neutrality and present facts without bias.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "We are committed to ethical journalism and civic responsibility.",
  },
];

const team = [
  {
    name: "Prakash Adhikari",
    role: "Founder & Editor",
    image: "https://ui-avatars.com/api/?name=Prakash+Adhikari&background=1e3a5f&color=fff&size=128",
  },
  {
    name: "Sunita Sharma",
    role: "Research Director",
    image: "https://ui-avatars.com/api/?name=Sunita+Sharma&background=7c3aed&color=fff&size=128",
  },
  {
    name: "Rajesh Thapa",
    role: "Technical Lead",
    image: "https://ui-avatars.com/api/?name=Rajesh+Thapa&background=0891b2&color=fff&size=128",
  },
  {
    name: "Anita Gurung",
    role: "Content Manager",
    image: "https://ui-avatars.com/api/?name=Anita+Gurung&background=ec4899&color=fff&size=128",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                About Us
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6">
                Empowering Informed Democracy
              </h1>
              <p className="text-lg text-muted-foreground">
                KnowYourCandidate is Nepal's leading non-partisan platform dedicated to providing 
                citizens with transparent, verified information about political candidates and elections.
              </p>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-accent font-medium text-sm uppercase tracking-wider">
                  Our Mission
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                  Making Political Information Accessible
                </h2>
                <p className="text-muted-foreground mb-4">
                  We believe that a healthy democracy requires an informed citizenry. Our mission is to 
                  bridge the information gap between voters and their elected representatives by providing 
                  comprehensive, accurate, and unbiased political information.
                </p>
                <p className="text-muted-foreground mb-6">
                  Founded in 2023, KnowYourCandidate has become Nepal's most trusted source for 
                  candidate profiles, election analysis, and civic education content.
                </p>
                <Button variant="hero">Learn More About Our Work</Button>
              </div>
              <div className="bg-secondary rounded-2xl aspect-video flex items-center justify-center">
                <img src="/placeholder.svg" alt="Our mission" className="w-full h-full object-cover rounded-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                Our Values
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
                What We Stand For
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={value.title} className="text-center shadow-card animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="pt-8 pb-6">
                    <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                      <value.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                Our Team
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
                Meet the People Behind the Platform
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {team.map((member, index) => (
                <div key={member.name} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="w-32 h-32 mx-auto bg-secondary rounded-full overflow-hidden mb-4">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <Mail className="w-12 h-12 mx-auto mb-4 opacity-80" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Get in Touch
            </h2>
            <p className="text-primary-foreground/70 max-w-xl mx-auto mb-8">
              Have questions, feedback, or want to collaborate? We'd love to hear from you.
            </p>
            <Button variant="accent" size="lg">
              Contact Us
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
