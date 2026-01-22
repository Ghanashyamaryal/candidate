import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  X, Plus, Scale, GraduationCap, Briefcase, 
  MapPin, FileText, Award, Wallet
} from "lucide-react";

// All candidates for selection
const allCandidates = [
  {
    id: 1,
    name: "Ram Bahadur Sharma",
    party: "Nepali Congress",
    constituency: "Kathmandu-1",
    position: "Parliamentary Candidate",
    image: "/placeholder.svg",
    partyColor: "bg-red-500",
    education: "MA Political Science",
    experience: "15 years",
    age: 52,
    manifesto: [
      "Improve public transportation",
      "Create 10,000 new jobs",
      "Reform education system",
      "Clean drinking water for all",
      "Reduce corruption"
    ],
    assets: "NPR 3.5 Crore",
    achievements: 4,
    criminalRecord: "None"
  },
  {
    id: 2,
    name: "Sita Devi Thapa",
    party: "CPN-UML",
    constituency: "Lalitpur-2",
    position: "Parliamentary Candidate",
    image: "/placeholder.svg",
    partyColor: "bg-blue-600",
    education: "PhD Economics",
    experience: "12 years",
    age: 48,
    manifesto: [
      "Economic growth focus",
      "Industrial development",
      "Healthcare reform",
      "Women empowerment",
      "Infrastructure projects"
    ],
    assets: "NPR 2.8 Crore",
    achievements: 6,
    criminalRecord: "None"
  },
  {
    id: 3,
    name: "Krishna Prasad Oli",
    party: "Maoist Centre",
    constituency: "Bhaktapur-1",
    position: "Parliamentary Candidate",
    image: "/placeholder.svg",
    partyColor: "bg-red-700",
    education: "BA Law",
    experience: "20 years",
    age: 55,
    manifesto: [
      "Land reform",
      "Social justice",
      "Federal strengthening",
      "Employment guarantee",
      "Agricultural modernization"
    ],
    assets: "NPR 1.9 Crore",
    achievements: 8,
    criminalRecord: "None"
  },
  {
    id: 4,
    name: "Gita Kumari Rai",
    party: "RSP",
    constituency: "Morang-3",
    position: "Parliamentary Candidate",
    image: "/placeholder.svg",
    partyColor: "bg-orange-500",
    education: "MBA",
    experience: "8 years",
    age: 42,
    manifesto: [
      "Youth employment",
      "Digital Nepal",
      "Clean politics",
      "Education reform",
      "Health insurance for all"
    ],
    assets: "NPR 1.2 Crore",
    achievements: 3,
    criminalRecord: "None"
  },
  {
    id: 5,
    name: "Bishnu Prasad Gautam",
    party: "Nepali Congress",
    constituency: "Pokhara-1",
    position: "Provincial Candidate",
    image: "/placeholder.svg",
    partyColor: "bg-red-500",
    education: "BSc Engineering",
    experience: "10 years",
    age: 45,
    manifesto: [
      "Tourism development",
      "Environmental protection",
      "Local governance",
      "Road connectivity",
      "Skill development"
    ],
    assets: "NPR 2.1 Crore",
    achievements: 5,
    criminalRecord: "None"
  },
  {
    id: 6,
    name: "Kamala Shrestha",
    party: "CPN-UML",
    constituency: "Chitwan-2",
    position: "Parliamentary Candidate",
    image: "/placeholder.svg",
    partyColor: "bg-blue-600",
    education: "MA Sociology",
    experience: "18 years",
    age: 50,
    manifesto: [
      "Social welfare",
      "Senior citizen support",
      "Women's rights",
      "Community development",
      "Cultural preservation"
    ],
    assets: "NPR 2.5 Crore",
    achievements: 7,
    criminalRecord: "None"
  },
];

const Compare = () => {
  const [selectedCandidates, setSelectedCandidates] = useState<number[]>([1, 2]);

  const addCandidate = (id: string) => {
    const numId = parseInt(id);
    if (!selectedCandidates.includes(numId) && selectedCandidates.length < 4) {
      setSelectedCandidates([...selectedCandidates, numId]);
    }
  };

  const removeCandidate = (id: number) => {
    setSelectedCandidates(selectedCandidates.filter(c => c !== id));
  };

  const candidatesToCompare = selectedCandidates.map(id => 
    allCandidates.find(c => c.id === id)!
  ).filter(Boolean);

  const availableCandidates = allCandidates.filter(
    c => !selectedCandidates.includes(c.id)
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-12 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Scale className="h-8 w-8 text-primary" />
              </div>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Compare Candidates
              </h1>
              <p className="text-muted-foreground">
                Compare up to 4 candidates side-by-side to make an informed voting decision.
              </p>
            </div>
          </div>
        </section>

        {/* Candidate Selection */}
        <section className="py-6 border-b border-border bg-card sticky top-16 z-40">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-sm text-muted-foreground">Comparing:</span>
              {candidatesToCompare.map(candidate => (
                <Badge 
                  key={candidate.id} 
                  variant="secondary"
                  className="flex items-center gap-2 py-1.5 px-3"
                >
                  <span className={`w-2 h-2 ${candidate.partyColor} rounded-full`} />
                  {candidate.name}
                  <button 
                    onClick={() => removeCandidate(candidate.id)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
              {selectedCandidates.length < 4 && availableCandidates.length > 0 && (
                <Select onValueChange={addCandidate}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Add candidate..." />
                  </SelectTrigger>
                  <SelectContent>
                    {availableCandidates.map(candidate => (
                      <SelectItem key={candidate.id} value={candidate.id.toString()}>
                        {candidate.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            {candidatesToCompare.length < 2 ? (
              <Card className="p-12 text-center">
                <Plus className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Select at least 2 candidates</h3>
                <p className="text-muted-foreground">
                  Use the dropdown above to add candidates for comparison.
                </p>
              </Card>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="text-left p-4 bg-secondary/50 font-medium text-muted-foreground w-48">
                        Criteria
                      </th>
                      {candidatesToCompare.map(candidate => (
                        <th key={candidate.id} className="p-4 bg-secondary/50 min-w-[200px]">
                          <div className="flex flex-col items-center gap-3">
                            <div className="w-20 h-20 rounded-full overflow-hidden bg-muted">
                              <img 
                                src={candidate.image} 
                                alt={candidate.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-2 mb-1">
                                <span className={`w-3 h-3 ${candidate.partyColor} rounded-full`} />
                                <span className="text-xs text-accent">{candidate.party}</span>
                              </div>
                              <Link 
                                to={`/candidates/${candidate.id}`}
                                className="font-serif font-bold text-foreground hover:text-primary transition-colors"
                              >
                                {candidate.name}
                              </Link>
                            </div>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {/* Constituency */}
                    <tr className="border-b border-border">
                      <td className="p-4 font-medium flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        Constituency
                      </td>
                      {candidatesToCompare.map(candidate => (
                        <td key={candidate.id} className="p-4 text-center">
                          {candidate.constituency}
                        </td>
                      ))}
                    </tr>

                    {/* Position */}
                    <tr className="border-b border-border bg-secondary/20">
                      <td className="p-4 font-medium flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-primary" />
                        Position
                      </td>
                      {candidatesToCompare.map(candidate => (
                        <td key={candidate.id} className="p-4 text-center">
                          <Badge variant="secondary">{candidate.position}</Badge>
                        </td>
                      ))}
                    </tr>

                    {/* Age */}
                    <tr className="border-b border-border">
                      <td className="p-4 font-medium">Age</td>
                      {candidatesToCompare.map(candidate => (
                        <td key={candidate.id} className="p-4 text-center">
                          {candidate.age} years
                        </td>
                      ))}
                    </tr>

                    {/* Education */}
                    <tr className="border-b border-border bg-secondary/20">
                      <td className="p-4 font-medium flex items-center gap-2">
                        <GraduationCap className="h-4 w-4 text-primary" />
                        Education
                      </td>
                      {candidatesToCompare.map(candidate => (
                        <td key={candidate.id} className="p-4 text-center">
                          {candidate.education}
                        </td>
                      ))}
                    </tr>

                    {/* Experience */}
                    <tr className="border-b border-border">
                      <td className="p-4 font-medium">Experience</td>
                      {candidatesToCompare.map(candidate => (
                        <td key={candidate.id} className="p-4 text-center">
                          {candidate.experience}
                        </td>
                      ))}
                    </tr>

                    {/* Assets */}
                    <tr className="border-b border-border bg-secondary/20">
                      <td className="p-4 font-medium flex items-center gap-2">
                        <Wallet className="h-4 w-4 text-primary" />
                        Total Assets
                      </td>
                      {candidatesToCompare.map(candidate => (
                        <td key={candidate.id} className="p-4 text-center font-medium">
                          {candidate.assets}
                        </td>
                      ))}
                    </tr>

                    {/* Achievements */}
                    <tr className="border-b border-border">
                      <td className="p-4 font-medium flex items-center gap-2">
                        <Award className="h-4 w-4 text-primary" />
                        Achievements
                      </td>
                      {candidatesToCompare.map(candidate => (
                        <td key={candidate.id} className="p-4 text-center">
                          {candidate.achievements} notable
                        </td>
                      ))}
                    </tr>

                    {/* Criminal Record */}
                    <tr className="border-b border-border bg-secondary/20">
                      <td className="p-4 font-medium">Criminal Record</td>
                      {candidatesToCompare.map(candidate => (
                        <td key={candidate.id} className="p-4 text-center">
                          <Badge variant={candidate.criminalRecord === "None" ? "default" : "destructive"}>
                            {candidate.criminalRecord}
                          </Badge>
                        </td>
                      ))}
                    </tr>

                    {/* Manifesto */}
                    <tr className="border-b border-border">
                      <td className="p-4 font-medium flex items-center gap-2">
                        <FileText className="h-4 w-4 text-primary" />
                        Key Promises
                      </td>
                      {candidatesToCompare.map(candidate => (
                        <td key={candidate.id} className="p-4">
                          <ul className="text-sm text-left space-y-2">
                            {candidate.manifesto.slice(0, 3).map((item, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <span className="text-accent">•</span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>

                    {/* Actions */}
                    <tr>
                      <td className="p-4"></td>
                      {candidatesToCompare.map(candidate => (
                        <td key={candidate.id} className="p-4 text-center">
                          <Link to={`/candidates/${candidate.id}`}>
                            <Button variant="outline" size="sm">
                              View Full Profile
                            </Button>
                          </Link>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Tips */}
        <section className="py-8 bg-secondary/30">
          <div className="container mx-auto px-4">
            <Card className="p-6">
              <h3 className="font-serif text-lg font-bold mb-4">Tips for Comparing Candidates</h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                <div>
                  <strong className="text-foreground">Check Experience:</strong> Look at their political history and what they've achieved in previous roles.
                </div>
                <div>
                  <strong className="text-foreground">Review Manifesto:</strong> Compare their promises and see which align with your priorities.
                </div>
                <div>
                  <strong className="text-foreground">Verify Assets:</strong> Asset declarations help understand their financial transparency.
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Compare;
