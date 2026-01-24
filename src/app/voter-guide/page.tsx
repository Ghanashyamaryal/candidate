import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FileText, CheckCircle, MapPin, Calendar,
  Clock, AlertCircle, HelpCircle, ArrowRight,
  Users, Building, Phone, Globe, Mail,
  Shield, BookOpen, Vote, Landmark, Info
} from "lucide-react";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Voter Guide - How to Vote in Nepal | निर्वाचन गाइड",
  description: "Complete guide to voting in Nepal's elections. Learn about voter registration through Election Commission Nepal, required documents like citizenship certificate, polling procedures, and your rights as a Nepali voter.",
  path: "/voter-guide",
  tags: ["voter guide", "how to vote", "voter registration", "Nepal elections", "voting rights", "Election Commission Nepal", "मतदाता परिचयपत्र"],
});

const votingSteps = [
  {
    number: 1,
    title: "Check Your Registration",
    nepaliTitle: "दर्ता जाँच गर्नुहोस्",
    description: "Visit the Election Commission of Nepal website (election.gov.np) or your local District Election Office to verify your name appears on the voter roll.",
    icon: CheckCircle,
    tips: [
      "Search using your citizenship certificate number",
      "Check that your name, age, and address are correct",
      "Report any errors immediately to your local election office"
    ]
  },
  {
    number: 2,
    title: "Obtain Your Voter ID Card",
    nepaliTitle: "मतदाता परिचयपत्र लिनुहोस्",
    description: "Get your voter ID card (मतदाता परिचयपत्र) from your local District Election Office. You'll need your citizenship certificate for verification.",
    icon: FileText,
    tips: [
      "Bring your original citizenship certificate",
      "Provide 2 passport-sized photos",
      "The voter ID is free of charge"
    ]
  },
  {
    number: 3,
    title: "Find Your Polling Station",
    nepaliTitle: "मतदान केन्द्र पत्ता लगाउनुहोस्",
    description: "Locate your assigned polling station (मतदान केन्द्र). You can only vote at the specific station assigned to your registered address.",
    icon: MapPin,
    tips: [
      "Check your voter ID for polling station details",
      "Visit the ECN website to find your station",
      "Polling stations are usually at local schools or government buildings"
    ]
  },
  {
    number: 4,
    title: "Cast Your Vote",
    nepaliTitle: "मतदान गर्नुहोस्",
    description: "Visit your polling station on election day between 7:00 AM and 5:00 PM. Follow the official voting procedure to cast your ballot.",
    icon: Vote,
    tips: [
      "Arrive early to avoid long queues",
      "Your finger will be marked with indelible ink after voting",
      "Keep your ballot secret"
    ]
  },
];

const eligibilityRequirements = [
  {
    title: "Nepali Citizenship",
    description: "Must be a citizen of Nepal with a valid citizenship certificate (नागरिकता प्रमाणपत्र)",
    icon: Shield
  },
  {
    title: "Minimum Age 18",
    description: "Must have completed 18 years of age on or before the final voter list publication date",
    icon: Users
  },
  {
    title: "Voter Registration",
    description: "Must be registered in the voter roll of your constituency",
    icon: FileText
  },
  {
    title: "Sound Mind",
    description: "Must not be declared of unsound mind by a court",
    icon: CheckCircle
  },
  {
    title: "Not Disqualified",
    description: "Must not be disqualified under the Election Offences and Punishment Act",
    icon: AlertCircle
  }
];

const requiredDocuments = [
  {
    document: "Citizenship Certificate (नागरिकता प्रमाणपत्र)",
    description: "Primary identity document for all Nepali citizens",
    mandatory: true
  },
  {
    document: "Voter ID Card (मतदाता परिचयपत्र)",
    description: "Issued by Election Commission Nepal for registered voters",
    mandatory: true
  },
  {
    document: "National ID Card (राष्ट्रिय परिचयपत्र)",
    description: "Alternatively accepted if voter ID is unavailable",
    mandatory: false
  }
];

const votingDos = [
  "Carry your voter ID card or citizenship certificate",
  "Arrive at least 30 minutes before closing time",
  "Check your name on the voter list at the entrance",
  "Get your finger inked after receiving the ballot",
  "Mark your choice clearly with the provided stamp",
  "Fold the ballot paper properly before depositing",
  "Exit the polling station promptly after voting"
];

const votingDonts = [
  "Bring mobile phones inside the voting booth",
  "Take photographs of your ballot paper",
  "Wear party symbols, caps, or campaign clothing",
  "Discuss candidates or politics inside the station",
  "Attempt to influence other voters",
  "Reveal your vote to anyone",
  "Loiter around the polling station after voting"
];

const electionTypes = [
  {
    title: "Federal Parliament Elections",
    nepaliTitle: "प्रतिनिधि सभा निर्वाचन",
    description: "Election of 275 members to the House of Representatives (प्रतिनिधि सभा)",
    details: [
      "165 members elected through First-Past-The-Post (FPTP)",
      "110 members elected through Proportional Representation (PR)",
      "FPTP: One vote per constituency",
      "PR: One vote for a political party"
    ],
    icon: Landmark
  },
  {
    title: "Provincial Assembly Elections",
    nepaliTitle: "प्रदेश सभा निर्वाचन",
    description: "Election of 550 members across Nepal's 7 provinces",
    details: [
      "330 members through FPTP system",
      "220 members through PR system",
      "Each province has its own assembly",
      "Held simultaneously with federal elections"
    ],
    icon: Building
  },
  {
    title: "Local Level Elections",
    nepaliTitle: "स्थानीय तह निर्वाचन",
    description: "Election of over 35,000 representatives in 753 local units",
    details: [
      "6 Metropolitan Cities (महानगरपालिका)",
      "11 Sub-Metropolitan Cities (उपमहानगरपालिका)",
      "276 Municipalities (नगरपालिका)",
      "460 Rural Municipalities (गाउँपालिका)"
    ],
    icon: Users
  }
];

const provinces = [
  { name: "Koshi Province", nepali: "कोशी प्रदेश", capital: "Biratnagar", constituencies: 28 },
  { name: "Madhesh Province", nepali: "मधेश प्रदेश", capital: "Janakpur", constituencies: 32 },
  { name: "Bagmati Province", nepali: "बागमती प्रदेश", capital: "Hetauda", constituencies: 33 },
  { name: "Gandaki Province", nepali: "गण्डकी प्रदेश", capital: "Pokhara", constituencies: 18 },
  { name: "Lumbini Province", nepali: "लुम्बिनी प्रदेश", capital: "Deukhuri", constituencies: 26 },
  { name: "Karnali Province", nepali: "कर्णाली प्रदेश", capital: "Birendranagar", constituencies: 12 },
  { name: "Sudurpashchim Province", nepali: "सुदूरपश्चिम प्रदेश", capital: "Godawari", constituencies: 16 }
];

const importantContacts = [
  {
    name: "Election Commission of Nepal",
    nepali: "निर्वाचन आयोग नेपाल",
    phone: "01-4228664",
    email: "info@election.gov.np",
    website: "https://election.gov.np"
  },
  {
    name: "National ID Management Center",
    nepali: "राष्ट्रिय परिचयपत्र व्यवस्थापन केन्द्र",
    phone: "01-5970001",
    website: "https://donidcr.gov.np"
  }
];

const specialProvisions = [
  {
    title: "Persons with Disabilities",
    description: "Can bring an assistant to help cast their vote. Polling stations should have accessible facilities.",
    icon: Users
  },
  {
    title: "Senior Citizens",
    description: "Priority queuing at polling stations for voters above 60 years of age.",
    icon: Users
  },
  {
    title: "Pregnant Women",
    description: "Priority service and seating arrangements at polling stations.",
    icon: Users
  },
  {
    title: "Security Personnel",
    description: "Can vote at designated polling stations regardless of their regular constituency.",
    icon: Shield
  }
];

export default function VoterGuidePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-16 md:py-20 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <span className="inline-block bg-accent/10 text-accent px-4 py-1 rounded-full font-medium text-sm mb-4">
                मतदाता गाइड • Voter Guide
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Your Complete Guide to Voting in Nepal
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Everything you need to know about exercising your democratic right. From voter registration to casting your ballot - we've got you covered.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="lg" asChild>
                  <Link href="https://election.gov.np" target="_blank" rel="noopener noreferrer">
                    Check Voter Status
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="#steps">
                    Learn How to Vote
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="py-12 border-b">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">17.9M+</p>
                <p className="text-sm text-muted-foreground">Registered Voters</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">165</p>
                <p className="text-sm text-muted-foreground">FPTP Constituencies</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">753</p>
                <p className="text-sm text-muted-foreground">Local Units</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">7</p>
                <p className="text-sm text-muted-foreground">Provinces</p>
              </div>
            </div>
          </div>
        </section>

        {/* Voting Steps */}
        <section id="steps" className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                How to Vote - Step by Step
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Follow these four simple steps to successfully cast your vote in Nepal's elections.
              </p>
            </div>

            <div className="max-w-5xl mx-auto space-y-8">
              {votingSteps.map((step, index) => (
                <Card
                  key={step.number}
                  className="shadow-card overflow-hidden animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row">
                      <div className="bg-primary/5 p-6 md:p-8 md:w-1/3 flex flex-col items-center justify-center text-center">
                        <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                          {step.number}
                        </div>
                        <step.icon className="w-10 h-10 text-accent mb-3" />
                        <h3 className="font-serif text-xl font-bold text-foreground">
                          {step.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {step.nepaliTitle}
                        </p>
                      </div>
                      <div className="p-6 md:p-8 md:w-2/3">
                        <p className="text-foreground mb-4">{step.description}</p>
                        <div className="bg-secondary/50 rounded-lg p-4">
                          <p className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                            <Info className="h-4 w-4 text-accent" />
                            Tips:
                          </p>
                          <ul className="space-y-2">
                            {step.tips.map((tip, i) => (
                              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Eligibility Requirements */}
        <section className="py-16 md:py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Who Can Vote?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                You must meet all the following eligibility requirements as per Nepal's Constitution and election laws.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {eligibilityRequirements.map((req, index) => (
                <Card key={index} className="shadow-card">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                        <req.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{req.title}</h3>
                        <p className="text-sm text-muted-foreground">{req.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Required Documents */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Required Documents
                </h2>
                <p className="text-muted-foreground">
                  Make sure you have these documents ready before heading to the polling station.
                </p>
              </div>

              <div className="space-y-4">
                {requiredDocuments.map((doc, index) => (
                  <Card key={index} className={`shadow-card ${doc.mandatory ? 'border-l-4 border-l-primary' : 'border-l-4 border-l-muted'}`}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-start gap-4">
                          <FileText className="h-6 w-6 text-primary mt-1" />
                          <div>
                            <h3 className="font-semibold text-foreground">{doc.document}</h3>
                            <p className="text-sm text-muted-foreground">{doc.description}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${doc.mandatory ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                          {doc.mandatory ? 'Required' : 'Alternative'}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Do's and Don'ts */}
        <section className="py-16 md:py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Voting Day Do's and Don'ts
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Follow these guidelines to ensure a smooth voting experience and comply with election rules.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <Card className="border-green-200 dark:border-green-900 shadow-card">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-green-700 dark:text-green-500">Do's</h3>
                  </div>
                  <ul className="space-y-4">
                    {votingDos.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-red-200 dark:border-red-900 shadow-card">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                      <AlertCircle className="h-6 w-6 text-red-600" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-red-700 dark:text-red-500">Don'ts</h3>
                  </div>
                  <ul className="space-y-4">
                    {votingDonts.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 shrink-0" />
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Types of Elections */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Types of Elections in Nepal
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Nepal holds three types of elections under its federal democratic system established by the 2015 Constitution.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {electionTypes.map((election, index) => (
                <Card key={index} className="shadow-card">
                  <CardContent className="p-6 md:p-8">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                      <election.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-1">
                      {election.title}
                    </h3>
                    <p className="text-sm text-accent mb-3">{election.nepaliTitle}</p>
                    <p className="text-muted-foreground text-sm mb-4">{election.description}</p>
                    <ul className="space-y-2">
                      {election.details.map((detail, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Provinces */}
        <section className="py-16 md:py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Nepal's 7 Provinces
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Nepal is divided into 7 provinces, each with its own provincial assembly and government.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid gap-4">
                {provinces.map((province, index) => (
                  <Card key={index} className="shadow-card">
                    <CardContent className="p-4 md:p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary">
                            {index + 1}
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{province.name}</h3>
                            <p className="text-sm text-muted-foreground">{province.nepali}</p>
                          </div>
                        </div>
                        <div className="flex gap-6 md:gap-8 text-sm ml-14 md:ml-0">
                          <div>
                            <p className="text-muted-foreground">Capital</p>
                            <p className="font-medium text-foreground">{province.capital}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Constituencies</p>
                            <p className="font-medium text-foreground">{province.constituencies}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Special Provisions */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Special Provisions for Voters
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The Election Commission has made special arrangements to ensure inclusive voting.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {specialProvisions.map((provision, index) => (
                <Card key={index} className="shadow-card">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                        <provision.icon className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{provision.title}</h3>
                        <p className="text-sm text-muted-foreground">{provision.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Polling Hours */}
        <section className="py-16 md:py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <Clock className="w-12 h-12 mx-auto text-accent mb-4" />
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Polling Hours
                </h2>
              </div>

              <Card className="shadow-card overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-2">
                    <div className="bg-primary p-8 text-center text-primary-foreground">
                      <p className="text-lg mb-2">Polling Opens</p>
                      <p className="text-5xl font-bold">7:00 AM</p>
                      <p className="mt-2 text-primary-foreground/80">बिहान ७:०० बजे</p>
                    </div>
                    <div className="bg-primary/90 p-8 text-center text-primary-foreground">
                      <p className="text-lg mb-2">Polling Closes</p>
                      <p className="text-5xl font-bold">5:00 PM</p>
                      <p className="mt-2 text-primary-foreground/80">साँझ ५:०० बजे</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="mt-6 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-amber-800 dark:text-amber-200">Important Note</p>
                    <p className="text-sm text-amber-700 dark:text-amber-300">
                      Anyone in the queue before 5:00 PM will be allowed to vote. Make sure to arrive with enough time before closing. Bring water and be prepared to wait during peak hours.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Important Contacts
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Need help with voter registration or have questions? Contact these official bodies.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {importantContacts.map((contact, index) => (
                <Card key={index} className="shadow-card">
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-bold text-foreground mb-1">
                      {contact.name}
                    </h3>
                    <p className="text-sm text-accent mb-4">{contact.nepali}</p>

                    <div className="space-y-3">
                      {contact.phone && (
                        <div className="flex items-center gap-3 text-sm">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span className="text-foreground">{contact.phone}</span>
                        </div>
                      )}
                      {contact.email && (
                        <div className="flex items-center gap-3 text-sm">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <a href={`mailto:${contact.email}`} className="text-primary hover:underline">
                            {contact.email}
                          </a>
                        </div>
                      )}
                      {contact.website && (
                        <div className="flex items-center gap-3 text-sm">
                          <Globe className="h-4 w-4 text-muted-foreground" />
                          <a href={contact.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                            {contact.website.replace('https://', '')}
                          </a>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 text-center">
            <BookOpen className="w-16 h-16 mx-auto text-accent mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to Make Your Voice Heard?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Now that you know how to vote, take the next step. Explore the candidates in your constituency and make an informed decision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <Link href="/candidates">
                  Explore Candidates
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/how-elections-work">
                  Learn More About Elections
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
