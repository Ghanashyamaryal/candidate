import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Users, Search } from "lucide-react";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Constituencies - Electoral Districts of Nepal",
  description: "Explore all 165 federal constituencies and 330 provincial constituencies across Nepal's 7 provinces.",
  path: "/constituencies",
  tags: ["constituencies", "electoral districts", "Nepal provinces", "voting districts"],
});

const provinces = [
  { id: 1, name: "Koshi Province", capital: "Biratnagar", federalSeats: 28, provincialSeats: 56, districts: 14 },
  { id: 2, name: "Madhesh Province", capital: "Janakpur", federalSeats: 32, provincialSeats: 64, districts: 8 },
  { id: 3, name: "Bagmati Province", capital: "Hetauda", federalSeats: 33, provincialSeats: 66, districts: 13 },
  { id: 4, name: "Gandaki Province", capital: "Pokhara", federalSeats: 18, provincialSeats: 36, districts: 11 },
  { id: 5, name: "Lumbini Province", capital: "Deukhuri", federalSeats: 26, provincialSeats: 52, districts: 12 },
  { id: 6, name: "Karnali Province", capital: "Birendranagar", federalSeats: 12, provincialSeats: 24, districts: 10 },
  { id: 7, name: "Sudurpashchim Province", capital: "Godawari", federalSeats: 16, provincialSeats: 32, districts: 9 },
];

const constituencies = [
  { id: 1, name: "Kathmandu-1", province: "Bagmati", district: "Kathmandu", type: "Urban", voters: 185000, currentMP: "Ram Bahadur Sharma" },
  { id: 2, name: "Kathmandu-2", province: "Bagmati", district: "Kathmandu", type: "Urban", voters: 178000, currentMP: "Sita Devi Thapa" },
  { id: 3, name: "Lalitpur-1", province: "Bagmati", district: "Lalitpur", type: "Urban", voters: 165000, currentMP: "Krishna Prasad Oli" },
  { id: 4, name: "Lalitpur-2", province: "Bagmati", district: "Lalitpur", type: "Semi-Urban", voters: 145000, currentMP: "Gita Kumari Rai" },
  { id: 5, name: "Bhaktapur-1", province: "Bagmati", district: "Bhaktapur", type: "Urban", voters: 132000, currentMP: "Bishnu Prasad Gautam" },
  { id: 6, name: "Morang-1", province: "Koshi", district: "Morang", type: "Urban", voters: 175000, currentMP: "Kamala Shrestha" },
  { id: 7, name: "Morang-2", province: "Koshi", district: "Morang", type: "Semi-Urban", voters: 158000, currentMP: "Hari Prasad Koirala" },
  { id: 8, name: "Chitwan-1", province: "Bagmati", district: "Chitwan", type: "Urban", voters: 168000, currentMP: "Anita Gurung" },
];

export default function ConstituenciesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                Constituencies
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
                Electoral Districts of Nepal
              </h1>
              <p className="text-lg text-muted-foreground">
                Explore all 165 federal and 330 provincial constituencies across Nepal's 7 provinces.
              </p>
            </div>
          </div>
        </section>

        {/* Province Overview */}
        <section className="py-12 border-b border-border">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
              Provinces at a Glance
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {provinces.map((province) => (
                <Card key={province.id} className="shadow-card hover:shadow-elevated transition-shadow">
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-2">{province.name}</h3>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>Capital: {province.capital}</p>
                      <p>Federal Seats: {province.federalSeats}</p>
                      <p>Districts: {province.districts}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="py-6 border-b border-border bg-card sticky top-16 z-40">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search constituency..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="All Provinces" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Provinces</SelectItem>
                  {provinces.map((p) => (
                    <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="urban">Urban</SelectItem>
                  <SelectItem value="semi-urban">Semi-Urban</SelectItem>
                  <SelectItem value="rural">Rural</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Constituencies List */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-6">
              <p className="text-muted-foreground">
                Showing <span className="text-foreground font-medium">{constituencies.length}</span> constituencies
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {constituencies.map((constituency, index) => (
                <Card
                  key={constituency.id}
                  className="border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elevated animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-serif text-lg font-bold text-foreground">
                          {constituency.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {constituency.district}, {constituency.province}
                        </p>
                      </div>
                      <Badge variant="secondary">{constituency.type}</Badge>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{constituency.voters.toLocaleString()} registered voters</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>Current MP: {constituency.currentMP}</span>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full mt-4" size="sm">
                      View Candidates
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-8">
              <Button variant="outline">Load More Constituencies</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
