import { useState } from "react";
import { Button } from "@/components/ui/button";
import ConversationBubble from "@/components/ConversationBubble";
import OnboardingModal from "@/components/OnboardingModal";
import { ArrowRight, Play } from "lucide-react";

const conversations = [
  {
    name: "Sarah K.",
    role: "Founder at TechStart",
    quote: "Candidates wait 3 weeks for replies while I'm juggling everything. We're losing great talent to competitors.",
    position: "top-left" as const,
  },
  {
    name: "Rahul M.",
    role: "Hiring Manager at GrowthCo",
    quote: "Posted on LinkedIn. Got 200 applications. Skimmed through 20. Hired on gut feeling. They quit in 2 months.",
    position: "top-right" as const,
  },
  {
    name: "Priya S.",
    role: "CEO at InnovateLabs",
    quote: "I'm the CEO, product lead, AND now doing HR? There's zero time to read 200 resumes properly.",
    position: "bottom-left" as const,
  },
  {
    name: "Amit T.",
    role: "Head of HR at ScaleUp",
    quote: "Our best candidate accepted another offer while we were still scheduling interviews. This keeps happening.",
    position: "bottom-right" as const,
  },
];

const HeroSection = () => {
  const [showOnboarding, setShowOnboarding] = useState(false);

  const scrollToTimeline = () => {
    const timeline = document.getElementById("interactive-timeline");
    if (timeline) {
      timeline.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section className="relative min-h-screen gradient-hero pt-24 pb-16 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-purple/20 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col items-center">
            {/* Conversation bubbles - Mobile: stacked, Desktop: positioned around hero */}
            <div className="w-full max-w-7xl relative">
              {/* Mobile bubbles grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12 md:hidden">
                {conversations.map((conv, idx) => (
                  <ConversationBubble key={idx} {...conv} />
                ))}
              </div>

              {/* Desktop positioned bubbles */}
              <div className="hidden md:block relative min-h-[600px] lg:min-h-[700px]">
                {/* Top row bubbles */}
                <div className="absolute left-0 top-0 w-72 lg:w-80">
                  <ConversationBubble {...conversations[0]} />
                </div>
                <div className="absolute right-0 top-0 w-72 lg:w-80">
                  <ConversationBubble {...conversations[1]} />
                </div>

                {/* Central Hero Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center max-w-2xl lg:max-w-3xl px-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in-up">
                      <span className="w-2 h-2 bg-primary rounded-full animate-pulse-soft" />
                      AI-Powered Recruiting Platform
                    </div>
                    
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                      Every Hire,{" "}
                      <span className="text-gradient">Faster and Better</span>
                    </h1>
                    
                    <p className="text-lg lg:text-xl text-muted-foreground mb-4 max-w-xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                      Stop losing great candidates to slow, manual hiring processes. 
                      Let AI handle the heavy lifting while you focus on building your team.
                    </p>
                    
                    <p className="text-sm text-primary font-medium mb-8 animate-fade-in-up" style={{ animationDelay: "0.25s" }}>
                      I'll handle screening. You focus on choosing.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                      <Button variant="hero" size="xl" onClick={() => setShowOnboarding(true)}>
                        Start Hiring Smarter
                        <ArrowRight className="w-5 h-5" />
                      </Button>
                      <Button variant="heroOutline" size="xl" onClick={scrollToTimeline}>
                        <Play className="w-5 h-5" />
                        See How It Works
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Bottom row bubbles */}
                <div className="absolute left-0 bottom-0 w-72 lg:w-80">
                  <ConversationBubble {...conversations[2]} />
                </div>
                <div className="absolute right-0 bottom-0 w-72 lg:w-80">
                  <ConversationBubble {...conversations[3]} />
                </div>
              </div>

              {/* Mobile Hero Content */}
              <div className="md:hidden text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse-soft" />
                  AI-Powered Recruiting Platform
                </div>
                
                <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                  Every Hire,{" "}
                  <span className="text-gradient">Faster and Better</span>
                </h1>
                
                <p className="text-base text-muted-foreground mb-4 max-w-md mx-auto">
                  Stop losing great candidates to slow, manual hiring processes. 
                  Let AI handle the heavy lifting while you focus on building your team.
                </p>
                
                <p className="text-sm text-primary font-medium mb-8">
                  I'll handle screening. You focus on choosing.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button variant="hero" size="lg" className="w-full sm:w-auto" onClick={() => setShowOnboarding(true)}>
                    Start Hiring Smarter
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                  <Button variant="heroOutline" size="lg" className="w-full sm:w-auto" onClick={scrollToTimeline}>
                    <Play className="w-5 h-5" />
                    See How It Works
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <OnboardingModal open={showOnboarding} onOpenChange={setShowOnboarding} />
    </>
  );
};

export default HeroSection;
