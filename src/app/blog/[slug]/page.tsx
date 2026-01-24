"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, User, Calendar, Loader2, AlertCircle } from "lucide-react";
import { useGetBlogPostBySlugQuery } from "@/lib/graphql/generated";
import { PortableText } from "@portabletext/react";
import { format } from "date-fns";

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;

  const { data, isLoading, error } = useGetBlogPostBySlugQuery({ slug });

  const post = data?.allBlogPost?.[0];

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return "";
    try {
      return format(new Date(dateString), "MMMM d, yyyy");
    } catch {
      return dateString;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <span className="ml-2 text-muted-foreground">Loading article...</span>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="flex flex-col items-center justify-center py-20">
          <AlertCircle className="h-12 w-12 text-destructive mb-4" />
          <h1 className="text-xl font-semibold mb-2">Article Not Found</h1>
          <p className="text-muted-foreground mb-4">We couldn't find the article you're looking for.</p>
          <Link href="/blog">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Breadcrumb */}
        <div className="bg-secondary/30 py-4 border-b border-border">
          <div className="container mx-auto px-4">
            <Link href="/blog" className="text-muted-foreground hover:text-foreground flex items-center gap-1 text-sm">
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
          </div>
        </div>

        {/* Article Header */}
        <article className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              {post.category && (
                <Badge variant="secondary" className="mb-4">
                  {post.category}
                </Badge>
              )}

              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                {post.title}
              </h1>

              {post.excerpt && (
                <p className="text-xl text-muted-foreground mb-8">
                  {post.excerpt}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8 pb-8 border-b border-border">
                {post.author && (
                  <div className="flex items-center gap-3">
                    {post.author.image?.asset?.url ? (
                      <Image
                        src={post.author.image.asset.url}
                        alt={post.author.name ?? ""}
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                        <User className="h-5 w-5" />
                      </div>
                    )}
                    <span className="font-medium text-foreground">{post.author.name}</span>
                  </div>
                )}
                {post.publishedAt && (
                  <span className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {formatDate(post.publishedAt)}
                  </span>
                )}
                {post.readTime && (
                  <span className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {post.readTime}
                  </span>
                )}
              </div>

              {/* Featured Image */}
              {post.featuredImage?.asset?.url && (
                <div className="relative aspect-[16/9] mb-12 rounded-xl overflow-hidden">
                  <Image
                    src={post.featuredImage.asset.url}
                    alt={post.title ?? ""}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              )}

              {/* Content */}
              <div className="prose prose-lg max-w-none">
                {post.contentRaw && (
                  <PortableText value={post.contentRaw} />
                )}
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
