import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, User, ArrowRight } from "lucide-react";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Election News & Analysis Blog",
  description: "Stay informed with expert analysis, educational guides, and the latest updates on Nepal's political landscape. Read about electoral systems, party positions, voter guides, and election insights.",
  path: "/blog",
  type: "website",
  tags: ["election news", "political analysis", "voter guide", "Nepal politics", "election insights"],
});

const blogPosts = [
  {
    id: 1,
    title: "Understanding Nepal's Electoral System: A Complete Guide",
    excerpt: "Learn about the mixed electoral system, proportional representation, and how your vote translates into representation in Nepal's parliament.",
    category: "Education",
    author: "Editorial Team",
    date: "Jan 15, 2025",
    readTime: "8 min read",
    image: "/placeholder.svg",
  },
  {
    id: 2,
    title: "2082 Election: Key Issues and Party Positions",
    excerpt: "A comprehensive analysis of major campaign issues and where different political parties stand on economy, federalism, and governance.",
    category: "Analysis",
    author: "Political Desk",
    date: "Jan 12, 2025",
    readTime: "6 min read",
    image: "/placeholder.svg",
  },
  {
    id: 3,
    title: "How to Verify Your Voter Registration Status",
    excerpt: "Step-by-step guide to checking and updating your voter registration before the election deadline.",
    category: "Guide",
    author: "Civic Team",
    date: "Jan 10, 2025",
    readTime: "4 min read",
    image: "/placeholder.svg",
  },
  {
    id: 4,
    title: "Women in Nepal Politics: Progress and Challenges",
    excerpt: "Examining the representation of women in Nepal's political landscape and what the 2082 election means for gender equality.",
    category: "Feature",
    author: "Gender Desk",
    date: "Jan 8, 2025",
    readTime: "7 min read",
    image: "/placeholder.svg",
  },
  {
    id: 5,
    title: "Local vs Federal Elections: What's the Difference?",
    excerpt: "Understanding the distinction between local and federal elections and why both matter for Nepal's democracy.",
    category: "Education",
    author: "Editorial Team",
    date: "Jan 5, 2025",
    readTime: "5 min read",
    image: "/placeholder.svg",
  },
  {
    id: 6,
    title: "Youth Voter Turnout: Trends and Predictions for 2082",
    excerpt: "Analyzing the patterns of youth participation in elections and what it means for the upcoming polls.",
    category: "Analysis",
    author: "Research Team",
    date: "Jan 3, 2025",
    readTime: "6 min read",
    image: "/placeholder.svg",
  },
];

const categories = ["All", "Education", "Analysis", "Guide", "Feature", "Opinion"];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                Blog & Insights
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
                Election News & Analysis
              </h1>
              <p className="text-lg text-muted-foreground">
                Stay informed with expert analysis, educational guides, and the latest updates on Nepal's political landscape.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-6 border-b border-border bg-card">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === "All" ? "default" : "outline"}
                  size="sm"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <Card
                  key={post.id}
                  className="overflow-hidden border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elevated cursor-pointer group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-0">
                    <div className="aspect-[16/10] bg-secondary overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <Badge variant="secondary" className="mb-3">
                        {post.category}
                      </Badge>
                      <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {post.author}
                          </span>
                        </div>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Articles
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
