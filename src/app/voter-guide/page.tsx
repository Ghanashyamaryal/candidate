import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FileText, CheckCircle, MapPin, Calendar,
  Clock, AlertCircle, HelpCircle, ArrowRight
} from "lucide-react";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Voter Guide - How to Vote in Nepal",
  description: "Complete guide to voting in Nepal. Learn about voter registration, required documents, polling procedures, and your rights as a voter.",
  path: "/voter-guide",
  tags: ["voter guide", "how to vote", "voter registration", "Nepal elections", "voting rights"],
});

const steps = [
  {
    number: 1,
    title: "Check Your Registration",
    description: "Verify your name on the voter roll at your local election office or online through the Election Commission website.",
    icon: CheckCircle,
  },
  {
    number: 2,
    title: "Get Your Voter ID",
    description: "Ensure you have a valid voter ID card or citizenship certificate. If not, apply at your local election office.",
    icon: FileText,
  },
  {
    number: 3,
    title: "Find Your Polling Station",
    description: "Locate your designated polling station. You can only vote at the station assigned to your registered address.",
    icon: MapPin,
  },
  {
    number: 4,
    title: "Vote on Election Day",
    description: "Visit your polling station during voting hours (7 AM - 5 PM). Bring your voter ID and follow the voting procedure.",
    icon: Calendar,
  },
];

const requirements = [
  "Valid Voter ID Card or Citizenship Certificate",
  "Be at least 18 years old on election day",
  "Be a Nepali citizen",
  "Be registered in the voter roll",
  "Not be disqualified by law",
];

const dos = [
  "Carry your voter ID to the polling station",
  "Arrive early to avoid long queues",
  "Mark the ballot paper clearly",
  "Fold the ballot paper before putting in the box",
  "Leave the polling station after voting",
];

const donts = [
  "Share photos of your ballot",
  "Discuss politics inside the polling station",
  "Wear party symbols or colors",
  "Influence other voters",
  "Take your mobile phone to the voting booth",
];

export default function VoterGuidePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                Voter Guide
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
                Your Complete Guide to Voting
              </h1>
              <p className="text-lg text-muted-foreground">
                Everything you need to know about voting in Nepal's elections - from registration to casting your ballot.
              </p>
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8 text-center">
              How to Vote - Step by Step
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <Card
                  key={step.number}
                  className="relative shadow-card animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="pt-8 pb-6 text-center">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                      {step.number}
                    </div>
                    <step.icon className="w-10 h-10 mx-auto text-accent mb-4" />
                    <h3 className="font-serif text-lg font-bold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Requirements */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-8 text-center">
                Eligibility Requirements
              </h2>

              <Card className="shadow-card">
                <CardContent className="p-6">
                  <ul className="space-y-4">
                    {requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <span className="text-foreground">{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Do's and Don'ts */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8 text-center">
              Voting Do's and Don'ts
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="border-green-200 shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <h3 className="font-serif text-xl font-bold text-green-700">Do's</h3>
                  </div>
                  <ul className="space-y-3">
                    {dos.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-green-600 mt-1">✓</span>
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-red-200 shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertCircle className="h-6 w-6 text-red-600" />
                    <h3 className="font-serif text-xl font-bold text-red-700">Don'ts</h3>
                  </div>
                  <ul className="space-y-3">
                    {donts.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-red-600 mt-1">✗</span>
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Important Dates */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Clock className="w-12 h-12 mx-auto text-accent mb-4" />
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                Important Dates
              </h2>
              <p className="text-muted-foreground mb-8">
                Mark these dates on your calendar for the upcoming 2082 elections.
              </p>

              <div className="grid sm:grid-cols-3 gap-4">
                <Card className="shadow-card">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-primary">Oct 15</p>
                    <p className="text-sm text-muted-foreground">Last day for voter registration</p>
                  </CardContent>
                </Card>
                <Card className="shadow-card">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-primary">Nov 1</p>
                    <p className="text-sm text-muted-foreground">Final voter roll published</p>
                  </CardContent>
                </Card>
                <Card className="shadow-card">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-primary">Nov 20</p>
                    <p className="text-sm text-muted-foreground">Election Day</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <HelpCircle className="w-12 h-12 mx-auto text-accent mb-4" />
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
              Need More Help?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Visit the Election Commission of Nepal website or contact your local election office for more information.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero">
                Check Voter Status
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
              <Button variant="outline">
                Find Polling Station
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
