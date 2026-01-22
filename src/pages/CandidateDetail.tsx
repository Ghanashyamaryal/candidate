import { useParams, Link } from "react-router-dom";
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

// Mock candidate data - in real app, fetch from API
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
    name: "Ram Bahadur Sharma",
    party: "Nepali Congress",
    constituency: "Kathmandu-1",
    position: "Parliamentary Candidate",
    image: "/placeholder.svg",
    partyColor: "bg-red-500",
    education: "MA Political Science, Tribhuvan University",
    experience: "15 years",
    age: 52,
    dob: "1972-05-15",
    address: "Baluwatar, Kathmandu",
    phone: "+977-9841234567",
    email: "ram.sharma@example.com",
    website: "www.ramsharma.com.np",
    facebook: "rambahadursharma",
    twitter: "@rambs_np",
    bio: "Ram Bahadur Sharma is a seasoned politician with over 15 years of experience in public service. He has been actively involved in community development and has championed various social causes including education reform and infrastructure development in Kathmandu.",
    manifesto: [
      "Improve public transportation in Kathmandu Valley",
      "Create 10,000 new jobs through small business support",
      "Reform education system with focus on technical skills",
      "Clean drinking water for all households",
      "Reduce corruption through transparent governance"
    ],
    achievements: [
      "Built 5 community schools in rural Kathmandu",
      "Led earthquake relief efforts in 2015",
      "Established women's cooperative supporting 500+ families",
      "Improved road infrastructure in 3 municipalities"
    ],
    assetDeclaration: {
      property: "NPR 2.5 Crore",
      cash: "NPR 45 Lakh",
      investments: "NPR 80 Lakh",
      vehicles: "2 vehicles",
      loans: "NPR 20 Lakh"
    },
    politicalHistory: [
      { year: "2017-Present", position: "Provincial Assembly Member", description: "Served in Bagmati Province Assembly" },
      { year: "2013-2017", position: "Ward Chairman", description: "Ward 10, Kathmandu Metropolitan City" },
      { year: "2008-2013", position: "NC Youth Wing Leader", description: "Led youth mobilization campaigns" }
    ]
  }
};

const CandidateDetail = () => {
  const { id } = useParams();
  const candidate = candidatesData[id || "1"] || candidatesData["1"];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Breadcrumb */}
        <div className="bg-secondary/30 py-4 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/candidates" className="text-muted-foreground hover:text-foreground flex items-center gap-1">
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
                  <Link to={`/compare?candidates=${candidate.id}`}>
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
  );
};

export default CandidateDetail;
