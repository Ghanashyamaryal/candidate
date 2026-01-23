import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FileText } from "lucide-react";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Terms of Use - KnowYourCandidate",
  description: "Read the terms and conditions governing your use of the KnowYourCandidate platform.",
  path: "/terms",
  tags: ["terms of use", "terms and conditions", "legal"],
});

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <FileText className="w-12 h-12 mx-auto text-accent mb-4" />
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                Terms of Use
              </h1>
              <p className="text-lg text-muted-foreground">
                Last updated: January 2025
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto prose prose-slate dark:prose-invert">
              <h2>Acceptance of Terms</h2>
              <p>
                By accessing or using the KnowYourCandidate website (knowyourcandidate.com.np),
                you agree to be bound by these Terms of Use. If you do not agree to these terms,
                please do not use our services.
              </p>

              <h2>Description of Service</h2>
              <p>
                KnowYourCandidate is a non-partisan platform providing information about political
                candidates, parties, and elections in Nepal. Our goal is to help citizens make
                informed voting decisions by providing verified, unbiased information.
              </p>

              <h2>Use of Content</h2>
              <h3>Permitted Use</h3>
              <ul>
                <li>You may access and view content for personal, non-commercial use</li>
                <li>You may share links to our content on social media</li>
                <li>Educational institutions may use our content for teaching purposes with attribution</li>
                <li>Journalists may quote our content with proper attribution</li>
              </ul>

              <h3>Prohibited Use</h3>
              <ul>
                <li>Reproducing, distributing, or modifying content without permission</li>
                <li>Using content for commercial purposes without license</li>
                <li>Scraping or automated data collection without authorization</li>
                <li>Using our platform to spread misinformation or propaganda</li>
                <li>Impersonating KnowYourCandidate or our team members</li>
              </ul>

              <h2>User Conduct</h2>
              <p>When using our platform, you agree not to:</p>
              <ul>
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe on intellectual property rights</li>
                <li>Transmit harmful code or malware</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with the proper functioning of the website</li>
                <li>Submit false or misleading information</li>
              </ul>

              <h2>Intellectual Property</h2>
              <p>
                All content on this website, including text, graphics, logos, and software,
                is the property of KnowYourCandidate or its content suppliers and is protected
                by copyright laws. The KnowYourCandidate name and logo are trademarks.
              </p>

              <h2>Disclaimer of Warranties</h2>
              <p>
                Our services are provided "as is" without warranties of any kind. While we
                strive for accuracy, we do not guarantee that all information is complete,
                accurate, or up-to-date. Political information may change frequently.
              </p>

              <h2>Limitation of Liability</h2>
              <p>
                KnowYourCandidate shall not be liable for any indirect, incidental, special,
                or consequential damages arising from your use of our services. Our total
                liability shall not exceed the amount paid by you, if any, for accessing
                our services.
              </p>

              <h2>Third-Party Links</h2>
              <p>
                Our website contains links to external websites. We are not responsible for
                the content or practices of these third-party sites. Linking does not imply
                endorsement.
              </p>

              <h2>Modifications</h2>
              <p>
                We reserve the right to modify these Terms of Use at any time. Changes will
                be effective immediately upon posting. Your continued use of the website
                constitutes acceptance of modified terms.
              </p>

              <h2>Termination</h2>
              <p>
                We may terminate or suspend your access to our services at any time, without
                notice, for conduct that we believe violates these terms or is harmful to
                other users or our platform.
              </p>

              <h2>Governing Law</h2>
              <p>
                These terms shall be governed by and construed in accordance with the laws
                of Nepal. Any disputes shall be subject to the exclusive jurisdiction of
                the courts of Nepal.
              </p>

              <h2>Contact</h2>
              <p>
                For questions about these Terms of Use, please contact us at:
              </p>
              <ul>
                <li>Email: legal@knowyourcandidate.com.np</li>
                <li>Address: Kathmandu, Nepal</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
