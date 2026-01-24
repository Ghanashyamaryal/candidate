"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, User, ArrowRight, Loader2 } from "lucide-react";
import { useGetAllBlogPostsQuery } from "@/lib/graphql/generated";
import { format } from "date-fns";

const categories = ["All", "Education", "Analysis", "Guide", "Feature", "Opinion"];

export default function BlogContent() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { data, isLoading, error } = useGetAllBlogPostsQuery();

  const posts = data?.allBlogPost ?? [];

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") return posts;
    return posts.filter((post) => post.category === selectedCategory);
  }, [posts, selectedCategory]);

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return "";
    try {
      return format(new Date(dateString), "MMM d, yyyy");
    } catch {
      return dateString;
    }
  };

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
                  variant={category === selectedCategory ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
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
            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2 text-muted-foreground">Loading articles...</span>
              </div>
            ) : error ? (
              <div className="text-center py-20">
                <p className="text-destructive">Failed to load articles. Please try again later.</p>
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground">No articles found in this category.</p>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredPosts.map((post, index) => (
                    <Link key={post._id} href={`/blog/${post.slug?.current}`}>
                      <Card
                        className="overflow-hidden border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elevated cursor-pointer group animate-fade-in h-full"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <CardContent className="p-0 flex flex-col h-full">
                          <div className="aspect-[16/10] bg-secondary overflow-hidden relative">
                            {post.featuredImage?.asset?.url ? (
                              <Image
                                src={post.featuredImage.asset.url}
                                alt={post.title ?? ""}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-muted">
                                <span className="text-4xl text-muted-foreground">
                                  {post.title?.charAt(0) ?? "?"}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="p-5 flex flex-col flex-1">
                            {post.category && (
                              <Badge variant="secondary" className="mb-3 w-fit">
                                {post.category}
                              </Badge>
                            )}
                            <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                              {post.title}
                            </h3>
                            <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1">
                              {post.excerpt}
                            </p>
                            <div className="flex items-center justify-between text-sm text-muted-foreground mt-auto">
                              <div className="flex items-center gap-3">
                                {post.author?.name && (
                                  <span className="flex items-center gap-1">
                                    <User className="h-4 w-4" />
                                    {post.author.name}
                                  </span>
                                )}
                              </div>
                              {post.readTime && (
                                <span className="flex items-center gap-1">
                                  <Clock className="h-4 w-4" />
                                  {post.readTime}
                                </span>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
