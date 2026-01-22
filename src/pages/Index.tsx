import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ElectionCountdown from "@/components/ElectionCountdown";
import FeaturedCandidates from "@/components/FeaturedCandidates";
import HowItWorks from "@/components/HowItWorks";
import StatsSection from "@/components/StatsSection";
import BlogPreview from "@/components/BlogPreview";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ElectionCountdown />
        <FeaturedCandidates />
        <StatsSection />
        <HowItWorks />
        <BlogPreview />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
