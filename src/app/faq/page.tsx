import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { HelpCircle, Mail } from "lucide-react";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "FAQ - Frequently Asked Questions",
  description: "Find answers to common questions about voting, elections, and using KnowYourCandidate platform.",
  path: "/faq",
  tags: ["FAQ", "questions", "voting help", "election information"],
});

const faqs = [
  {
    category: "Voting & Elections",
    questions: [
      {
        q: "Who is eligible to vote in Nepal?",
        a: "Any Nepali citizen who is 18 years or older on election day, is registered in the voter roll, and has not been disqualified by law is eligible to vote. You must have a valid voter ID card or citizenship certificate to vote.",
      },
      {
        q: "How do I register to vote?",
        a: "You can register to vote at your local election office or ward office. You'll need to bring your citizenship certificate, two passport-size photos, and proof of residence. Registration typically closes 35 days before the election.",
      },
      {
        q: "What documents do I need to bring to vote?",
        a: "You need to bring either your Voter ID card issued by the Election Commission or your Citizenship Certificate. Make sure the photo and details match your registration.",
      },
      {
        q: "Can I vote if I'm not in my registered constituency on election day?",
        a: "No, you can only vote at the polling station assigned to your registered address. If you've moved, you should update your voter registration before the deadline.",
      },
      {
        q: "What happens if my name is not on the voter list?",
        a: "If your name is missing, visit your local election office immediately with your documents. You may be able to file a complaint and get added if the deadline hasn't passed.",
      },
    ],
  },
  {
    category: "About KnowYourCandidate",
    questions: [
      {
        q: "What is KnowYourCandidate?",
        a: "KnowYourCandidate is Nepal's non-partisan platform providing verified information about political candidates, parties, and elections. We help citizens make informed voting decisions through comprehensive candidate profiles and election resources.",
      },
      {
        q: "How do you verify candidate information?",
        a: "We gather information from official sources including the Election Commission, party manifestos, public records, and verified news sources. All information is cross-checked before publishing.",
      },
      {
        q: "Is KnowYourCandidate affiliated with any political party?",
        a: "No, we are strictly non-partisan and do not support or endorse any political party or candidate. Our mission is to provide factual, unbiased information to all voters.",
      },
      {
        q: "How can I report incorrect information?",
        a: "If you find any inaccuracies, please contact us through our contact page or email us at corrections@knowyourcandidate.com.np. We take accuracy seriously and will investigate all reports.",
      },
    ],
  },
  {
    category: "Using the Platform",
    questions: [
      {
        q: "How do I find candidates in my constituency?",
        a: "Go to the Candidates page and use the filters to select your district and constituency. You can also search by candidate name or party.",
      },
      {
        q: "Can I compare multiple candidates?",
        a: "Yes! Use our Compare feature to view side-by-side comparisons of candidates' education, experience, manifesto points, and asset declarations.",
      },
      {
        q: "Is the information available in Nepali?",
        a: "We are working on providing Nepali language support. Currently, most content is in English, but candidate names and some details are available in both languages.",
      },
      {
        q: "How often is the information updated?",
        a: "We update candidate profiles regularly, especially during election periods. Major updates are made when new information becomes available from official sources.",
      },
    ],
  },
  {
    category: "Electoral System",
    questions: [
      {
        q: "How does Nepal's mixed electoral system work?",
        a: "Nepal uses a mixed system: 165 members are elected through First-Past-The-Post (FPTP) from single-member constituencies, and 110 members through Proportional Representation (PR) based on nationwide party votes.",
      },
      {
        q: "What is the difference between federal and provincial elections?",
        a: "Federal elections choose members of the national House of Representatives (275 seats). Provincial elections choose members of the 7 Provincial Assemblies. Both are held simultaneously.",
      },
      {
        q: "How are local elections different?",
        a: "Local elections choose mayors, deputy mayors, ward chairpersons, and ward members for 753 local units (6 metropolitan cities, 11 sub-metropolitan cities, 276 municipalities, and 460 rural municipalities).",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <HelpCircle className="w-12 h-12 mx-auto text-accent mb-4" />
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h1>
              <p className="text-lg text-muted-foreground">
                Find answers to common questions about voting, elections, and using our platform.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Sections */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto space-y-12">
              {faqs.map((section, sectionIndex) => (
                <div key={section.category} className="animate-fade-in" style={{ animationDelay: `${sectionIndex * 0.1}s` }}>
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                    {section.category}
                  </h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    {section.questions.map((faq, index) => (
                      <AccordionItem
                        key={index}
                        value={`${section.category}-${index}`}
                        className="bg-card border border-border rounded-lg px-4"
                      >
                        <AccordionTrigger className="text-left font-medium hover:no-underline">
                          {faq.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                          {faq.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <Mail className="w-12 h-12 mx-auto mb-4 opacity-80" />
            <h2 className="font-serif text-2xl font-bold mb-4">
              Still Have Questions?
            </h2>
            <p className="text-primary-foreground/70 max-w-xl mx-auto mb-8">
              Can't find what you're looking for? Our team is here to help.
            </p>
            <Button variant="accent" size="lg">
              Contact Us
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
