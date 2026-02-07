import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Briefcase, Users, Brain, ListChecks, Calendar, ArrowRight } from "lucide-react";

const timelineSteps = [
  {
    id: 1,
    icon: Briefcase,
    title: "Job Posted",
    description: "Clear input leads to better output.",
    delay: 0,
  },
  {
    id: 2,
    icon: Users,
    title: "Candidates Flow In",
    description: "Applications stream in from all major platforms.",
    delay: 1,
  },
  {
    id: 3,
    icon: Brain,
    title: "AI Screens & Scores",
    description: "I score every candidate the same way. No bias. No fatigue.",
    delay: 2,
  },
  {
    id: 4,
    icon: ListChecks,
    title: "Shortlist Generated",
    description: "You only see candidates worth reviewing.",
    delay: 3,
  },
  {
    id: 5,
    icon: Calendar,
    title: "Interviews Scheduled",
    description: "I coordinate interviews so you don't have to.",
    delay: 4,
  },
];

const InteractiveTimeline = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= timelineSteps.length) {
          return 0;
        }
        return prev + 1;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      id="interactive-timeline"
      className="py-20 lg:py-28 bg-foreground text-primary-foreground relative overflow-hidden"
    >
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-medium mb-6">
            <Brain className="w-4 h-4" />
            See It In Action
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            How RecruiterAI{" "}
            <span className="text-primary">Automates</span> Hiring
          </h2>
          <p className="text-lg text-primary-foreground/70">
            Watch your hiring workflow transform in real-time
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Progress line */}
          <div className="absolute top-12 left-0 right-0 h-1 bg-primary-foreground/10 hidden lg:block">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent-purple transition-all duration-500 ease-out"
              style={{ width: `${(activeStep / timelineSteps.length) * 100}%` }}
            />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4">
            {timelineSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index < activeStep;
              const isCurrent = index === activeStep - 1;

              return (
                <div
                  key={step.id}
                  className={`
                    flex flex-col items-center text-center transition-all duration-500
                    ${isActive ? "opacity-100 translate-y-0" : "opacity-40 translate-y-4"}
                  `}
                  style={{ transitionDelay: `${step.delay * 0.2}s` }}
                >
                  {/* Icon */}
                  <div
                    className={`
                      w-24 h-24 rounded-2xl flex items-center justify-center mb-4
                      transition-all duration-500 relative
                      ${isActive
                        ? "bg-gradient-to-br from-primary to-accent-purple shadow-lg"
                        : "bg-primary-foreground/10"
                      }
                      ${isCurrent ? "scale-110 ring-4 ring-primary/50" : ""}
                    `}
                  >
                    <Icon className={`w-10 h-10 ${isActive ? "text-primary-foreground" : "text-primary-foreground/50"}`} />
                    
                    {/* Pulse effect on current step */}
                    {isCurrent && (
                      <div className="absolute inset-0 rounded-2xl bg-primary/20 animate-ping" />
                    )}
                  </div>

                  {/* Content */}
                  <h3 className={`font-bold text-lg mb-2 transition-colors ${isActive ? "text-primary-foreground" : "text-primary-foreground/50"}`}>
                    {step.title}
                  </h3>
                  <p
                    className={`
                      text-sm transition-all duration-500
                      ${isActive ? "opacity-100 max-h-20" : "opacity-0 max-h-0"}
                    `}
                  >
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button
            variant="hero"
            size="xl"
            onClick={() => navigate("/free-trial")}
            className="bg-primary hover:bg-primary/90"
          >
            Experience This Live
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default InteractiveTimeline;
