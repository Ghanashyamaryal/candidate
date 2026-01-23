import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AlertTriangle } from "lucide-react";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Disclaimer - KnowYourCandidate",
  description: "Important disclaimers about the information provided on KnowYourCandidate platform.",
  path: "/disclaimer",
  tags: ["disclaimer", "legal notice", "information accuracy"],
});

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <AlertTriangle className="w-12 h-12 mx-auto text-accent mb-4" />
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                Disclaimer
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
              <h2>General Information</h2>
              <p>
                The information provided on KnowYourCandidate (knowyourcandidate.com.np) is for
                general informational purposes only. While we strive to provide accurate and
                up-to-date information about political candidates, parties, and elections in Nepal,
                we make no representations or warranties of any kind, express or implied, about
                the completeness, accuracy, reliability, or availability of the information.
              </p>

              <h2>Non-Partisan Status</h2>
              <p>
                KnowYourCandidate is a strictly non-partisan organization. We do not:
              </p>
              <ul>
                <li>Endorse any political party, candidate, or ideology</li>
                <li>Accept funding from political parties or candidates</li>
                <li>Provide voting recommendations</li>
                <li>Express political opinions</li>
              </ul>
              <p>
                Our mission is solely to provide factual information to help citizens make
                their own informed decisions.
              </p>

              <h2>Accuracy of Information</h2>
              <p>
                Political information can change rapidly. Despite our best efforts:
              </p>
              <ul>
                <li>Candidate information may become outdated</li>
                <li>Asset declarations are based on publicly available data</li>
                <li>Party positions may change over time</li>
                <li>Electoral boundaries may be modified by authorities</li>
              </ul>
              <p>
                We encourage users to verify critical information through official sources
                such as the Election Commission of Nepal.
              </p>

              <h2>No Legal or Professional Advice</h2>
              <p>
                The content on this website does not constitute legal, political, or professional
                advice. For specific questions about voting rights, registration, or legal matters
                related to elections, please consult appropriate authorities or legal professionals.
              </p>

              <h2>Third-Party Content</h2>
              <p>
                Our website may include information sourced from:
              </p>
              <ul>
                <li>Government publications and election commission data</li>
                <li>Political party manifestos and official statements</li>
                <li>News media and journalistic sources</li>
                <li>Public records and official documents</li>
              </ul>
              <p>
                We do not control and are not responsible for the accuracy of third-party content.
                Attribution is provided where applicable.
              </p>

              <h2>External Links</h2>
              <p>
                This website contains links to external websites operated by third parties.
                We have no control over the content and practices of these sites and cannot
                accept responsibility for their respective privacy policies or content.
              </p>

              <h2>User-Submitted Information</h2>
              <p>
                If you report corrections or submit information about candidates:
              </p>
              <ul>
                <li>We will verify information before publishing</li>
                <li>We reserve the right to reject unverifiable claims</li>
                <li>You are responsible for the accuracy of information you submit</li>
                <li>Submitting false information may have legal consequences</li>
              </ul>

              <h2>Limitation of Liability</h2>
              <p>
                In no event shall KnowYourCandidate, its directors, employees, partners, or
                affiliates be liable for any indirect, incidental, special, consequential, or
                punitive damages resulting from:
              </p>
              <ul>
                <li>Your use or inability to use our services</li>
                <li>Any errors or inaccuracies in the content</li>
                <li>Decisions made based on information on our website</li>
                <li>Unauthorized access to our servers or your personal information</li>
              </ul>

              <h2>Changes to Disclaimer</h2>
              <p>
                We reserve the right to modify this disclaimer at any time. Changes will be
                effective immediately upon posting on this page.
              </p>

              <h2>Contact Us</h2>
              <p>
                If you have questions about this disclaimer or believe any information on our
                website is inaccurate, please contact us:
              </p>
              <ul>
                <li>Email: corrections@knowyourcandidate.com.np</li>
                <li>Address: Kathmandu, Nepal</li>
              </ul>

              <h2>Governing Law</h2>
              <p>
                This disclaimer is governed by and construed in accordance with the laws of Nepal.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
