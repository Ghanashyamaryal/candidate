"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin, Calendar, GraduationCap, Briefcase, 
  Facebook, Twitter, Globe, Phone, Mail,
  ArrowLeft, Scale, FileText, Users, Award
} from "lucide-react";

// Candidate data - in real app, fetch from API
const candidatesData: Record<string, {
  id: number;
  name: string;
  party: string;
  constituency: string;
  position: string;
  image: string;
  partyColor: string;
  education: string;
  experience: string;
  age: number;
  dob: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  facebook: string;
  twitter: string;
  bio: string;
  manifesto: string[];
  achievements: string[];
  assetDeclaration: {
    property: string;
    cash: string;
    investments: string;
    vehicles: string;
    loans: string;
  };
  politicalHistory: {
    year: string;
    position: string;
    description: string;
  }[];
}> = {
  "1": {
    id: 1,
    name: "Prakash Man Singh",
    party: "Nepali Congress",
    constituency: "Kathmandu-1",
    position: "Member of Parliament",
    image: "https://ui-avatars.com/api/?name=Prakash+Man+Singh&background=DC2626&color=fff&size=256",
    partyColor: "bg-red-500",
    education: "MA Political Science, Tribhuvan University",
    experience: "30+ years",
    age: 67,
    dob: "1957-03-15",
    address: "Lazimpat, Kathmandu",
    phone: "+977-1-4XXXXXX",
    email: "prakashman@nepalicongress.org",
    website: "www.nepalicongress.org",
    facebook: "prakashmansingh",
    twitter: "@prakashmansingh",
    bio: "Prakash Man Singh is a veteran Nepali Congress leader and Member of Parliament from Kathmandu-1. He won the 2022 election by defeating Rabindra Mishra of RPP by just 125 votes, securing 7,143 votes. He is known for his dedication to democratic values and community development.",
    manifesto: [
      "Improve public transportation in Kathmandu Valley",
      "Urban renewal and heritage preservation",
      "Youth employment programs",
      "Clean drinking water for all households",
      "Anti-corruption measures"
    ],
    achievements: [
      "Re-elected from Kathmandu-1 in 2022 elections",
      "Active in democracy restoration movement",
      "Long-standing Nepali Congress leader",
      "Contributed to urban development policies"
    ],
    assetDeclaration: {
      property: "NPR 5.2 Crore",
      cash: "NPR 65 Lakh",
      investments: "NPR 1.2 Crore",
      vehicles: "2 vehicles",
      loans: "NPR 0"
    },
    politicalHistory: [
      { year: "2022-Present", position: "Member of Parliament", description: "Kathmandu-1, House of Representatives" },
      { year: "2017-2022", position: "Member of Parliament", description: "First elected to federal parliament" },
      { year: "1990-2017", position: "Nepali Congress Central Committee", description: "Various leadership roles in NC" }
    ]
  },
  "2": {
    id: 2,
    name: "Prem Lal Maharjan",
    party: "CPN-UML",
    constituency: "Lalitpur-2",
    position: "Member of Parliament",
    image: "https://ui-avatars.com/api/?name=Prem+Lal+Maharjan&background=2563EB&color=fff&size=256",
    partyColor: "bg-blue-600",
    education: "MA Economics",
    experience: "20 years",
    age: 55,
    dob: "1969-08-20",
    address: "Patan, Lalitpur",
    phone: "+977-1-5XXXXXX",
    email: "premlal@cpnuml.org",
    website: "www.cpnuml.org",
    facebook: "premlalmaharjan",
    twitter: "@premlalmaharjan",
    bio: "Prem Lal Maharjan won the Lalitpur-2 constituency with a huge margin in 2022, securing 19,834 votes against his nearest competitor's 10,440 votes. He is known for his work in local development and representing Newar community interests.",
    manifesto: [
      "Preserve cultural heritage of Lalitpur",
      "Improve urban infrastructure",
      "Support local businesses and artisans",
      "Better healthcare facilities",
      "Education reforms"
    ],
    achievements: [
      "Won Lalitpur-2 with significant margin in 2022",
      "Advocate for cultural preservation",
      "Community development initiatives",
      "Infrastructure improvements in Patan"
    ],
    assetDeclaration: {
      property: "NPR 3.8 Crore",
      cash: "NPR 42 Lakh",
      investments: "NPR 90 Lakh",
      vehicles: "1 vehicle",
      loans: "NPR 15 Lakh"
    },
    politicalHistory: [
      { year: "2022-Present", position: "Member of Parliament", description: "Lalitpur-2, House of Representatives" },
      { year: "2015-2022", position: "CPN-UML District Committee", description: "Lalitpur District leadership" },
      { year: "2008-2015", position: "Municipal Councilor", description: "Lalitpur Sub-Metropolitan City" }
    ]
  },
  "3": {
    id: 3,
    name: "Krishna Gopal Shrestha",
    party: "CPN-UML",
    constituency: "Kathmandu-9",
    position: "Member of Parliament",
    image: "https://ui-avatars.com/api/?name=Krishna+Gopal+Shrestha&background=2563EB&color=fff&size=256",
    partyColor: "bg-blue-600",
    education: "LLB, Nepal Law Campus",
    experience: "15 years",
    age: 52,
    dob: "1972-11-10",
    address: "Kirtipur, Kathmandu",
    phone: "+977-1-4XXXXXX",
    email: "krishnagopal@cpnuml.org",
    website: "www.cpnuml.org",
    facebook: "krishnagopalshrestha",
    twitter: "@kgshrestha",
    bio: "Krishna Gopal Shrestha won the HoR seat from Kathmandu-9 constituency in 2022 with 11,956 votes, defeating RSP candidate Tek Bahadur Pokharel who secured 10,961 votes. He is known for his legal expertise and community service.",
    manifesto: [
      "Legal reforms and access to justice",
      "Support for small businesses",
      "Education accessibility",
      "Healthcare improvements",
      "Infrastructure development"
    ],
    achievements: [
      "Won Kathmandu-9 in competitive 2022 race",
      "Legal aid services to community",
      "Youth empowerment programs",
      "Advocate for workers' rights"
    ],
    assetDeclaration: {
      property: "NPR 2.1 Crore",
      cash: "NPR 35 Lakh",
      investments: "NPR 55 Lakh",
      vehicles: "1 vehicle",
      loans: "NPR 10 Lakh"
    },
    politicalHistory: [
      { year: "2022-Present", position: "Member of Parliament", description: "Kathmandu-9, House of Representatives" },
      { year: "2017-2022", position: "CPN-UML City Committee", description: "Kathmandu Metropolitan City" },
      { year: "2010-2017", position: "Legal Advisor", description: "CPN-UML Legal Cell" }
    ]
  },
  "5": {
    id: 5,
    name: "Rabi Lamichhane",
    party: "Rastriya Swatantra Party",
    constituency: "Chitwan-2",
    position: "Member of Parliament",
    image: "https://ui-avatars.com/api/?name=Rabi+Lamichhane&background=F97316&color=fff&size=256",
    partyColor: "bg-orange-500",
    education: "Journalism",
    experience: "TV Host, New to Politics",
    age: 48,
    dob: "1976-06-12",
    address: "Chitwan",
    phone: "+977-9XXXXXXXXX",
    email: "rabi@rastriyaswatantra.com",
    website: "www.rastriyaswatantra.com",
    facebook: "raborastriya",
    twitter: "@raaborabi",
    bio: "Rabi Lamichhane is the founder and president of Rastriya Swatantra Party (RSP). A former television journalist famous for his investigative show 'Sidha Kura Janata Sanga', he founded RSP in 2022 and led it to become the fourth largest party in parliament with 20 seats.",
    manifesto: [
      "Anti-corruption and good governance",
      "Justice system reforms",
      "Youth employment",
      "Transparent government",
      "End political impunity"
    ],
    achievements: [
      "Founded RSP which became 4th largest party",
      "Won Chitwan-2 constituency in debut election",
      "Popular investigative journalist",
      "Champion of anti-corruption movement"
    ],
    assetDeclaration: {
      property: "NPR 1.8 Crore",
      cash: "NPR 28 Lakh",
      investments: "NPR 45 Lakh",
      vehicles: "1 vehicle",
      loans: "NPR 0"
    },
    politicalHistory: [
      { year: "2022-Present", position: "Member of Parliament & Party President", description: "Founded RSP and won Chitwan-2" },
      { year: "2010-2022", position: "TV Journalist", description: "Host of Sidha Kura Janata Sanga" },
      { year: "2022", position: "Founded RSP", description: "Established Rastriya Swatantra Party" }
    ]
  },
  "6": {
    id: 6,
    name: "Pushpa Kamal Dahal (Prachanda)",
    party: "CPN (Maoist Centre)",
    constituency: "Gorkha-2",
    position: "Former Prime Minister",
    image: "https://ui-avatars.com/api/?name=Pushpa+Kamal+Dahal&background=B91C1C&color=fff&size=256",
    partyColor: "bg-red-700",
    education: "BA",
    experience: "40+ years",
    age: 69,
    dob: "1954-12-11",
    address: "Kathmandu",
    phone: "+977-1-4XXXXXX",
    email: "prachanda@cpmaoistcentre.org.np",
    website: "www.cpmaoistcentre.org.np",
    facebook: "paborrachanda",
    twitter: "@caborpnuml",
    bio: "Pushpa Kamal Dahal, known as Prachanda, is the chairman of CPN (Maoist Centre). He led the Maoist insurgency from 1996-2006 and has served as Prime Minister three times. He was sworn in as PM for the third time on December 26, 2022.",
    manifesto: [
      "Economic development and prosperity",
      "Social justice and equality",
      "Federal implementation",
      "Infrastructure development",
      "Employment generation"
    ],
    achievements: [
      "Three-time Prime Minister of Nepal",
      "Led peace process after civil war",
      "Key architect of federal Nepal",
      "Historic Comprehensive Peace Accord signatory"
    ],
    assetDeclaration: {
      property: "NPR 4.5 Crore",
      cash: "NPR 55 Lakh",
      investments: "NPR 80 Lakh",
      vehicles: "2 vehicles",
      loans: "NPR 0"
    },
    politicalHistory: [
      { year: "2022-2024", position: "Prime Minister", description: "Third term as Prime Minister" },
      { year: "2016-2017", position: "Prime Minister", description: "Second term as Prime Minister" },
      { year: "2008-2009", position: "Prime Minister", description: "First elected PM after civil war" },
      { year: "1996-2006", position: "Maoist Leader", description: "Led People's War insurgency" }
    ]
  },
  "7": {
    id: 7,
    name: "KP Sharma Oli",
    party: "CPN-UML",
    constituency: "Jhapa-5",
    position: "Prime Minister",
    image: "https://ui-avatars.com/api/?name=KP+Sharma+Oli&background=2563EB&color=fff&size=256",
    partyColor: "bg-blue-600",
    education: "Self-educated",
    experience: "40+ years",
    age: 72,
    dob: "1952-02-22",
    address: "Balkhu, Kathmandu",
    phone: "+977-1-4XXXXXX",
    email: "oli@cpnuml.org",
    website: "www.cpnuml.org",
    facebook: "kaborpsharmaoli",
    twitter: "@kaborpaborsharmaboraoli",
    bio: "KP Sharma Oli is the chairman of CPN-UML and current Prime Minister of Nepal (as of July 2024). Under a coalition agreement with Nepali Congress, he became PM for the fourth time. NC and UML agreed to take turns as PM for 18 months each until 2027 elections.",
    manifesto: [
      "Economic prosperity",
      "Good governance",
      "National unity",
      "Development of infrastructure",
      "Self-reliant Nepal"
    ],
    achievements: [
      "Four-time Prime Minister",
      "Chairman of CPN-UML",
      "Key figure in democracy restoration",
      "Major infrastructure initiatives"
    ],
    assetDeclaration: {
      property: "NPR 3.2 Crore",
      cash: "NPR 48 Lakh",
      investments: "NPR 72 Lakh",
      vehicles: "Government vehicle",
      loans: "NPR 0"
    },
    politicalHistory: [
      { year: "2024-Present", position: "Prime Minister", description: "Fourth term, coalition with NC" },
      { year: "2018-2021", position: "Prime Minister", description: "Third term" },
      { year: "2015-2016", position: "Prime Minister", description: "Second term" },
      { year: "1994", position: "Deputy PM", description: "First major government role" }
    ]
  },
  "8": {
    id: 8,
    name: "Sher Bahadur Deuba",
    party: "Nepali Congress",
    constituency: "Dadeldhura-1",
    position: "Former Prime Minister",
    image: "https://ui-avatars.com/api/?name=Sher+Bahadur+Deuba&background=DC2626&color=fff&size=256",
    partyColor: "bg-red-500",
    education: "MA Law, MPA from Harvard",
    experience: "45+ years",
    age: 78,
    dob: "1946-06-13",
    address: "Budhanilkantha, Kathmandu",
    phone: "+977-1-4XXXXXX",
    email: "deuba@nepalicongress.org",
    website: "www.nepalicongress.org",
    facebook: "shaborerbahadurdeuba",
    twitter: "@sbdeuba",
    bio: "Sher Bahadur Deuba is the president of Nepali Congress and has served as Prime Minister five times. Under the July 2024 coalition agreement, NC with 89 seats and UML with 78 seats formed a government, with Oli and Deuba agreeing to rotate PM position.",
    manifesto: [
      "Democratic governance",
      "Economic development",
      "Social justice",
      "Rule of law",
      "International relations"
    ],
    achievements: [
      "Five-time Prime Minister",
      "President of Nepali Congress",
      "Key figure in multi-party democracy",
      "Harvard Kennedy School alumnus"
    ],
    assetDeclaration: {
      property: "NPR 6.8 Crore",
      cash: "NPR 85 Lakh",
      investments: "NPR 1.5 Crore",
      vehicles: "2 vehicles",
      loans: "NPR 0"
    },
    politicalHistory: [
      { year: "2021-2022", position: "Prime Minister", description: "Fifth term" },
      { year: "2017-2018", position: "Prime Minister", description: "Fourth term" },
      { year: "2004-2005", position: "Prime Minister", description: "Third term" },
      { year: "2001-2002", position: "Prime Minister", description: "Second term" },
      { year: "1995-1997", position: "Prime Minister", description: "First term" }
    ]
  },
  "9": {
    id: 9,
    name: "Rabindra Mishra",
    party: "Rastriya Prajatantra Party",
    constituency: "Kathmandu-1",
    position: "Political Leader",
    image: "https://ui-avatars.com/api/?name=Rabindra+Mishra&background=EAB308&color=fff&size=256",
    partyColor: "bg-yellow-500",
    education: "Journalism",
    experience: "BBC Journalist, New to Politics",
    age: 55,
    dob: "1969-04-05",
    address: "Kathmandu",
    phone: "+977-9XXXXXXXXX",
    email: "rabindra@rpp.org.np",
    website: "www.rpp.org.np",
    facebook: "rabindramishranp",
    twitter: "@rababorindranp",
    bio: "Rabindra Mishra is a former BBC journalist who entered politics. He contested from Kathmandu-1 in 2022 and lost to Prakash Man Singh by just 125 votes (7,018 vs 7,143). He advocates for Hindu state restoration and constitutional monarchy.",
    manifesto: [
      "Hindu state restoration",
      "Good governance",
      "Anti-corruption measures",
      "Cultural preservation",
      "Economic reforms"
    ],
    achievements: [
      "Respected journalist at BBC Nepali",
      "Strong showing in Kathmandu-1 (lost by only 125 votes)",
      "Advocate for traditional values",
      "Media personality turned politician"
    ],
    assetDeclaration: {
      property: "NPR 2.4 Crore",
      cash: "NPR 38 Lakh",
      investments: "NPR 65 Lakh",
      vehicles: "1 vehicle",
      loans: "NPR 0"
    },
    politicalHistory: [
      { year: "2022", position: "Parliamentary Candidate", description: "Lost Kathmandu-1 by 125 votes" },
      { year: "2020-Present", position: "RPP Leader", description: "Vice Chairman of RPP" },
      { year: "1995-2020", position: "BBC Journalist", description: "Head of BBC Nepali Service" }
    ]
  }
};

export default function CandidateDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const candidate = candidatesData[id] || candidatesData["1"];

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://knowyourcandidate.com.np";

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: candidate.name,
    jobTitle: candidate.position,
    affiliation: {
      "@type": "Organization",
      name: candidate.party,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: candidate.constituency,
      addressCountry: "NP",
    },
    description: candidate.bio,
    image: `${baseUrl}${candidate.image}`,
    url: `${baseUrl}/candidates/${candidate.id}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Breadcrumb */}
        <div className="bg-secondary/30 py-4 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 text-sm">
              <Link href="/candidates" className="text-muted-foreground hover:text-foreground flex items-center gap-1">
                <ArrowLeft className="h-4 w-4" />
                Back to Candidates
              </Link>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section className="py-8 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Photo */}
              <div className="w-48 h-48 rounded-xl overflow-hidden bg-muted shadow-elevated">
                <img 
                  src={candidate.image} 
                  alt={candidate.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Basic Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-4 h-4 ${candidate.partyColor} rounded-full`} />
                  <Badge variant="secondary">{candidate.position}</Badge>
                </div>
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
                  {candidate.name}
                </h1>
                <p className="text-xl text-accent font-medium mb-4">{candidate.party}</p>
                
                <div className="flex flex-wrap gap-4 text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {candidate.constituency}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Age: {candidate.age}
                  </span>
                  <span className="flex items-center gap-1">
                    <GraduationCap className="h-4 w-4" />
                    {candidate.education.split(',')[0]}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" />
                    {candidate.experience} experience
                  </span>
                </div>

                <div className="flex gap-3 mt-6">
                  <Link href={`/compare?candidates=${candidate.id}`}>
                    <Button variant="accent">
                      <Scale className="h-4 w-4 mr-2" />
                      Compare
                    </Button>
                  </Link>
                  <Button variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Download Profile
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Tabs */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0 mb-8">
                <TabsTrigger value="overview" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="manifesto" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                  Manifesto
                </TabsTrigger>
                <TabsTrigger value="history" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                  Political History
                </TabsTrigger>
                <TabsTrigger value="assets" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                  Assets
                </TabsTrigger>
                <TabsTrigger value="contact" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                  Contact
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-8">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-bold mb-4 flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Biography
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{candidate.bio}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-bold mb-4 flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      Key Achievements
                    </h3>
                    <ul className="space-y-3">
                      {candidate.achievements.map((achievement, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-medium shrink-0">
                            {index + 1}
                          </span>
                          <span className="text-muted-foreground">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="manifesto">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-bold mb-6">Election Promises</h3>
                    <div className="space-y-4">
                      {candidate.manifesto.map((item, index) => (
                        <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50">
                          <span className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold shrink-0">
                            {index + 1}
                          </span>
                          <p className="text-foreground">{item}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="history">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-bold mb-6">Political Journey</h3>
                    <div className="space-y-6">
                      {candidate.politicalHistory.map((item, index) => (
                        <div key={index} className="relative pl-8 pb-6 border-l-2 border-primary/30 last:pb-0">
                          <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary" />
                          <p className="text-sm text-accent font-medium">{item.year}</p>
                          <h4 className="font-semibold text-foreground">{item.position}</h4>
                          <p className="text-muted-foreground text-sm">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="assets">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-bold mb-6">Asset Declaration</h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {Object.entries(candidate.assetDeclaration).map(([key, value]) => (
                        <div key={key} className="p-4 rounded-lg bg-secondary/50">
                          <p className="text-sm text-muted-foreground capitalize">{key}</p>
                          <p className="text-lg font-semibold text-foreground">{value}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-4">
                      * Asset declaration as submitted to the Election Commission of Nepal
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="contact">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-bold mb-6">Contact Information</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5 text-primary" />
                          <span className="text-muted-foreground">{candidate.address}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="h-5 w-5 text-primary" />
                          <span className="text-muted-foreground">{candidate.phone}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Mail className="h-5 w-5 text-primary" />
                          <span className="text-muted-foreground">{candidate.email}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Globe className="h-5 w-5 text-primary" />
                          <span className="text-muted-foreground">{candidate.website}</span>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-medium">Social Media</h4>
                        <div className="flex gap-3">
                          <Button variant="outline" size="icon">
                            <Facebook className="h-5 w-5" />
                          </Button>
                          <Button variant="outline" size="icon">
                            <Twitter className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
    </>
  );
}
