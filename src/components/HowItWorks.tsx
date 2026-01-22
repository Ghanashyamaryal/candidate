import { Search, FileText, CheckCircle, Vote } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Search Candidates",
    description: "Use our powerful search to find candidates by name, party, constituency, or election type.",
  },
  {
    icon: FileText,
    title: "Review Profiles",
    description: "Access comprehensive information including background, education, political history, and manifesto.",
  },
  {
    icon: CheckCircle,
    title: "Compare & Verify",
    description: "Compare candidates side-by-side and verify information through our trusted sources.",
  },
  {
    icon: Vote,
    title: "Vote Informed",
    description: "Make your democratic choice backed by knowledge and understanding.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Simple Process
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2">
            How It Works
          </h2>
          <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
            Four simple steps to become an informed voter in Nepal's democracy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={step.title} 
              className="relative text-center animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Step number */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>
              
              {/* Icon */}
              <div className="w-20 h-20 mx-auto bg-card rounded-2xl shadow-card flex items-center justify-center mb-6 group-hover:shadow-elevated transition-shadow">
                <step.icon className="w-8 h-8 text-primary" />
              </div>
              
              {/* Content */}
              <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
              
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-[60%] w-[80%] border-t-2 border-dashed border-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
