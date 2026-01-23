import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Eye, Heart, Globe, ArrowRight } from "lucide-react";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Our Mission - Empowering Informed Democracy",
  description: "Learn about KnowYourCandidate's mission to empower Nepali citizens with transparent, verified political information for informed voting decisions.",
  path: "/mission",
  tags: ["mission", "vision", "democracy", "transparency", "civic engagement"],
});

const pillars = [
  {
    icon: Eye,
    title: "Transparency",
    description: "We believe voters deserve complete, unfiltered access to information about their candidates and representatives.",
  },
  {
    icon: Target,
    title: "Accuracy",
    description: "Every piece of information on our platform is verified through multiple sources to ensure reliability.",
  },
  {
    icon: Heart,
    title: "Non-Partisan",
    description: "We maintain strict neutrality, presenting facts without bias or endorsement of any political party.",
  },
  {
    icon: Globe,
    title: "Accessibility",
    description: "Political information should be available to every citizen, regardless of location or technical expertise.",
  },
];

const goals = [
  "Provide comprehensive profiles of all election candidates",
  "Make asset declarations and political history easily accessible",
  "Educate voters about the electoral process and their rights",
  "Enable informed comparisons between candidates",
  "Promote civic participation and voter turnout",
  "Bridge the information gap between citizens and politicians",
];

export default function MissionPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-20 bg-hero-gradient text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Target className="w-16 h-16 mx-auto mb-6 opacity-90" />
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">
                Our Mission
              </h1>
              <p className="text-xl text-primary-foreground/90">
                To empower every Nepali citizen with the information they need to make
                informed voting decisions and actively participate in shaping their democracy.
              </p>
            </div>
          </div>
        </section>

        {/* Vision Statement */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                Our Vision
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                A Nepal Where Every Vote is Informed
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                We envision a Nepal where citizens have easy access to verified information
                about their political candidates, where transparency is the norm in politics,
                and where every voter can make decisions based on facts rather than propaganda.
              </p>
              <p className="text-lg text-muted-foreground">
                By bridging the information gap between politicians and citizens, we aim to
                strengthen Nepal's democracy and foster a culture of accountability in public service.
              </p>
            </div>
          </div>
        </section>

        {/* Pillars */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                Our Pillars
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
                What Guides Us
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pillars.map((pillar, index) => (
                <Card
                  key={pillar.title}
                  className="text-center shadow-card animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="pt-8 pb-6">
                    <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                      <pillar.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {pillar.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Goals */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <span className="text-accent font-medium text-sm uppercase tracking-wider">
                  Our Goals
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
                  What We're Working Towards
                </h2>
              </div>

              <div className="space-y-4">
                {goals.map((goal, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-accent font-bold text-sm">{index + 1}</span>
                    </div>
                    <p className="text-foreground">{goal}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Join Our Mission
            </h2>
            <p className="text-primary-foreground/70 max-w-xl mx-auto mb-8">
              Help us build a more informed democracy. Volunteer, contribute data, or spread the word.
            </p>
            <Button variant="accent" size="lg">
              Get Involved
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
