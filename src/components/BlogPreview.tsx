"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, User, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetLatestBlogPostsQuery } from "@/lib/graphql/generated";
import { format } from "date-fns";

const BlogPreview = () => {
  const { data, isLoading, error } = useGetLatestBlogPostsQuery({ limit: 3 });

  const posts = data?.allBlogPost ?? [];
  const featuredPost = posts[0];
  const regularPosts = posts.slice(1);

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return "";
    try {
      return format(new Date(dateString), "MMM d, yyyy");
    } catch {
      return dateString;
    }
  };

  if (error) {
    return null;
  }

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

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No articles available.</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Featured Post */}
            {featuredPost && (
              <Link href={`/blog/${featuredPost.slug?.current}`}>
                <Card className="overflow-hidden border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elevated cursor-pointer group h-full">
                  <CardContent className="p-0 flex flex-col h-full">
                    <div className="aspect-[16/10] bg-secondary overflow-hidden relative">
                      {featuredPost.featuredImage?.asset?.url ? (
                        <Image
                          src={featuredPost.featuredImage.asset.url}
                          alt={featuredPost.title ?? ""}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-muted">
                          <span className="text-4xl text-muted-foreground">
                            {featuredPost.title?.charAt(0) ?? "?"}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      {featuredPost.category && (
                        <Badge className="mb-3 bg-accent text-accent-foreground w-fit">
                          {featuredPost.category}
                        </Badge>
                      )}
                      <h3 className="font-serif text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-3">
                        {featuredPost.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 flex-1">
                        {featuredPost.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-auto">
                        {featuredPost.author?.name && (
                          <span className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {featuredPost.author.name}
                          </span>
                        )}
                        {featuredPost.readTime && (
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {featuredPost.readTime}
                          </span>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )}

            {/* Regular Posts */}
            <div className="flex flex-col gap-6">
              {regularPosts.map((post) => (
                <Link key={post._id} href={`/blog/${post.slug?.current}`}>
                  <Card
                    className="overflow-hidden border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elevated cursor-pointer group"
                  >
                    <CardContent className="p-0 flex">
                      <div className="w-1/3 aspect-square bg-secondary overflow-hidden relative">
                        {post.featuredImage?.asset?.url ? (
                          <Image
                            src={post.featuredImage.asset.url}
                            alt={post.title ?? ""}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-muted">
                            <span className="text-2xl text-muted-foreground">
                              {post.title?.charAt(0) ?? "?"}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 p-4">
                        {post.category && (
                          <Badge variant="secondary" className="mb-2 text-xs">
                            {post.category}
                          </Badge>
                        )}
                        <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                          {post.title}
                        </h3>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          {post.publishedAt && <span>{formatDate(post.publishedAt)}</span>}
                          {post.publishedAt && post.readTime && <span>•</span>}
                          {post.readTime && <span>{post.readTime}</span>}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogPreview;
