"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MapPin,
  Calendar,
  GraduationCap,
  Briefcase,
  Facebook,
  Twitter,
  Globe,
  Phone,
  Mail,
  ArrowLeft,
  Scale,
  FileText,
  Users,
  Award,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useGetCandidateBySlugQuery } from "@/lib/graphql/generated";

export default function CandidateDetailPage() {
  const params = useParams();
  const slug = params.id as string;

  const { data, isLoading, error } = useGetCandidateBySlugQuery({ slug });

  const candidate = data?.allCandidate?.[0];

  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://knowyourcandidate.com.np";

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <span className="ml-2 text-muted-foreground">
            Loading candidate...
          </span>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !candidate) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="flex flex-col items-center justify-center py-20">
          <AlertCircle className="h-12 w-12 text-destructive mb-4" />
          <h1 className="text-xl font-semibold mb-2">Candidate Not Found</h1>
          <p className="text-muted-foreground mb-4">
            We couldn't find the candidate you're looking for.
          </p>
          <Link href="/candidates">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Candidates
            </Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: candidate.name,
    jobTitle: candidate.position,
    affiliation: candidate.party
      ? {
          "@type": "Organization",
          name: candidate.party.name,
        }
      : undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: candidate.constituency,
      addressCountry: "NP",
    },
    description: candidate.bio,
    image: candidate.image?.asset?.url,
    url: `${baseUrl}/candidates/${candidate.slug?.current}`,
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
                <Link
                  href="/candidates"
                  className="text-muted-foreground hover:text-foreground flex items-center gap-1"
                >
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
                <div className="w-48 h-48 rounded-xl overflow-hidden bg-muted shadow-elevated relative">
                  {candidate.image?.asset?.url ? (
                    <Image
                      src={candidate.image.asset.url}
                      alt={candidate.name ?? ""}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-6xl text-muted-foreground">
                        {candidate.name?.charAt(0) ?? "?"}
                      </span>
                    </div>
                  )}
                </div>

                {/* Basic Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {candidate.party?.hexColor && (
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: candidate.party.hexColor }}
                      />
                    )}
                    {candidate.position && (
                      <Badge variant="secondary">{candidate.position}</Badge>
                    )}
                  </div>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
                    {candidate.name}
                  </h1>
                  {candidate.party?.name && (
                    <p className="text-xl text-accent font-medium mb-4">
                      {candidate.party.name}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-4 text-muted-foreground">
                    {candidate.constituency && (
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {candidate.constituency}
                      </span>
                    )}
                    {candidate.age && (
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Age: {candidate.age}
                      </span>
                    )}
                    {candidate.education && (
                      <span className="flex items-center gap-1">
                        <GraduationCap className="h-4 w-4" />
                        {candidate.education.split(",")[0]}
                      </span>
                    )}
                    {candidate.experience && (
                      <span className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" />
                        {candidate.experience} experience
                      </span>
                    )}
                  </div>

                  <div className="flex gap-3 mt-6">
                    <Link href={`/compare?candidates=${candidate._id}`}>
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
                <div className="overflow-x-auto -mx-4 px-4 mb-8 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                  <TabsList className="w-max min-w-full justify-start border-b rounded-none bg-transparent h-auto p-0">
                    <TabsTrigger
                      value="overview"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent whitespace-nowrap"
                    >
                      Overview
                    </TabsTrigger>
                    <TabsTrigger
                      value="manifesto"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent whitespace-nowrap"
                    >
                      Manifesto
                    </TabsTrigger>
                    <TabsTrigger
                      value="history"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent whitespace-nowrap"
                    >
                      Political History
                    </TabsTrigger>
                    <TabsTrigger
                      value="assets"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent whitespace-nowrap"
                    >
                      Assets
                    </TabsTrigger>
                    <TabsTrigger
                      value="contact"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent whitespace-nowrap"
                    >
                      Contact
                    </TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="overview" className="space-y-8">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-serif text-xl font-bold mb-4 flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        Biography
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {candidate.bio || "Biography not available."}
                      </p>
                    </CardContent>
                  </Card>

                  {candidate.achievements &&
                    candidate.achievements.length > 0 && (
                      <Card>
                        <CardContent className="p-6">
                          <h3 className="font-serif text-xl font-bold mb-4 flex items-center gap-2">
                            <Award className="h-5 w-5 text-primary" />
                            Key Achievements
                          </h3>
                          <ul className="space-y-3">
                            {candidate.achievements.map(
                              (achievement, index) => (
                                <li
                                  key={index}
                                  className="flex items-start gap-3"
                                >
                                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-medium shrink-0">
                                    {index + 1}
                                  </span>
                                  <span className="text-muted-foreground">
                                    {achievement}
                                  </span>
                                </li>
                              ),
                            )}
                          </ul>
                        </CardContent>
                      </Card>
                    )}
                </TabsContent>

                <TabsContent value="manifesto">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-serif text-xl font-bold mb-6">
                        Election Promises
                      </h3>
                      {candidate.manifesto && candidate.manifesto.length > 0 ? (
                        <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
                          {candidate.manifesto.map((promise, index) => (
                            <li key={index} className="text-base">
                              {promise}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-muted-foreground">
                          Manifesto not available.
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="history">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-serif text-xl font-bold mb-6">
                        Political Journey
                      </h3>
                      {candidate.politicalHistory &&
                      candidate.politicalHistory.length > 0 ? (
                        <div className="space-y-6">
                          {candidate.politicalHistory.map((item, index) => (
                            <div
                              key={index}
                              className="relative pl-8 pb-6 border-l-2 border-primary/30 last:pb-0"
                            >
                              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary" />
                              <p className="text-sm text-accent font-medium">
                                {item?.year}
                              </p>
                              <h4 className="font-semibold text-foreground">
                                {item?.position}
                              </h4>
                              <p className="text-muted-foreground text-sm">
                                {item?.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted-foreground">
                          Political history not available.
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="assets">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-serif text-xl font-bold mb-6">
                        Asset Declaration
                      </h3>
                      {candidate.assetDeclaration ? (
                        <>
                          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {candidate.assetDeclaration.property && (
                              <div className="p-4 rounded-lg bg-secondary/50">
                                <p className="text-sm text-muted-foreground">
                                  Property
                                </p>
                                <p className="text-lg font-semibold text-foreground">
                                  {candidate.assetDeclaration.property}
                                </p>
                              </div>
                            )}
                            {candidate.assetDeclaration.cash && (
                              <div className="p-4 rounded-lg bg-secondary/50">
                                <p className="text-sm text-muted-foreground">
                                  Cash
                                </p>
                                <p className="text-lg font-semibold text-foreground">
                                  {candidate.assetDeclaration.cash}
                                </p>
                              </div>
                            )}
                            {candidate.assetDeclaration.investments && (
                              <div className="p-4 rounded-lg bg-secondary/50">
                                <p className="text-sm text-muted-foreground">
                                  Investments
                                </p>
                                <p className="text-lg font-semibold text-foreground">
                                  {candidate.assetDeclaration.investments}
                                </p>
                              </div>
                            )}
                            {candidate.assetDeclaration.vehicles && (
                              <div className="p-4 rounded-lg bg-secondary/50">
                                <p className="text-sm text-muted-foreground">
                                  Vehicles
                                </p>
                                <p className="text-lg font-semibold text-foreground">
                                  {candidate.assetDeclaration.vehicles}
                                </p>
                              </div>
                            )}
                            {candidate.assetDeclaration.loans && (
                              <div className="p-4 rounded-lg bg-secondary/50">
                                <p className="text-sm text-muted-foreground">
                                  Loans
                                </p>
                                <p className="text-lg font-semibold text-foreground">
                                  {candidate.assetDeclaration.loans}
                                </p>
                              </div>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mt-4">
                            * Asset declaration as submitted to the Election
                            Commission of Nepal
                          </p>
                        </>
                      ) : (
                        <p className="text-muted-foreground">
                          Asset declaration not available.
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="contact">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-serif text-xl font-bold mb-6">
                        Contact Information
                      </h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          {candidate.address && (
                            <div className="flex items-center gap-3">
                              <MapPin className="h-5 w-5 text-primary" />
                              <span className="text-muted-foreground">
                                {candidate.address}
                              </span>
                            </div>
                          )}
                          {candidate.phone && (
                            <div className="flex items-center gap-3">
                              <Phone className="h-5 w-5 text-primary" />
                              <span className="text-muted-foreground">
                                {candidate.phone}
                              </span>
                            </div>
                          )}
                          {candidate.email && (
                            <div className="flex items-center gap-3">
                              <Mail className="h-5 w-5 text-primary" />
                              <span className="text-muted-foreground">
                                {candidate.email}
                              </span>
                            </div>
                          )}
                          {candidate.website && (
                            <div className="flex items-center gap-3">
                              <Globe className="h-5 w-5 text-primary" />
                              <a
                                href={
                                  candidate.website.startsWith("http")
                                    ? candidate.website
                                    : `https://${candidate.website}`
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline"
                              >
                                {candidate.website}
                              </a>
                            </div>
                          )}
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-medium">Social Media</h4>
                          <div className="flex gap-3">
                            {candidate.facebook && (
                              <a
                                href={`https://facebook.com/${candidate.facebook}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Button variant="outline" size="icon">
                                  <Facebook className="h-5 w-5" />
                                </Button>
                              </a>
                            )}
                            {candidate.twitter && (
                              <a
                                href={`https://twitter.com/${candidate.twitter.replace("@", "")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Button variant="outline" size="icon">
                                  <Twitter className="h-5 w-5" />
                                </Button>
                              </a>
                            )}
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
