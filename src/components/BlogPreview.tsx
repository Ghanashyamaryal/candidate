import Link from "next/link";
import { ArrowRight, Clock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const blogPosts = [
  {
    id: 1,
    title: "Understanding Nepal's Electoral System: A Complete Guide",
    excerpt: "Learn about the mixed electoral system, proportional representation, and how your vote translates into representation.",
    category: "Education",
    author: "Editorial Team",
    date: "Jan 15, 2025",
    readTime: "8 min read",
    image: "/placeholder.svg",
    featured: true,
  },
  {
    id: 2,
    title: "2082 Election: Key Issues and Party Positions",
    excerpt: "A comprehensive analysis of major campaign issues and where different political parties stand.",
    category: "Analysis",
    author: "Political Desk",
    date: "Jan 12, 2025",
    readTime: "6 min read",
    image: "/placeholder.svg",
  },
  {
    id: 3,
    title: "How to Verify Your Voter Registration Status",
    excerpt: "Step-by-step guide to checking and updating your voter registration before the election.",
    category: "Guide",
    author: "Civic Team",
    date: "Jan 10, 2025",
    readTime: "4 min read",
    image: "/placeholder.svg",
  },
];

const BlogPreview = () => {
  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              Latest Updates
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
              Election Insights & News
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              Stay informed with our expert analysis, guides, and breaking news.
            </p>
          </div>
          <Link href="/blog">
            <Button variant="outline" className="self-start md:self-auto">
              View All Articles
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Post */}
          {featuredPost && (
            <Card className="overflow-hidden border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elevated cursor-pointer group">
              <CardContent className="p-0">
                <div className="aspect-[16/10] bg-secondary overflow-hidden">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <Badge className="mb-3 bg-accent text-accent-foreground">
                    {featuredPost.category}
                  </Badge>
                  <h3 className="font-serif text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-3">
                    {featuredPost.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {featuredPost.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Regular Posts */}
          <div className="flex flex-col gap-6">
            {regularPosts.map((post) => (
              <Card 
                key={post.id} 
                className="overflow-hidden border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elevated cursor-pointer group"
              >
                <CardContent className="p-0 flex">
                  <div className="w-1/3 aspect-square bg-secondary overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 p-4">
                    <Badge variant="secondary" className="mb-2 text-xs">
                      {post.category}
                    </Badge>
                    <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                      {post.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
