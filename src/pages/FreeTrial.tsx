import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Zap, FileSearch, ListChecks, Calendar, Sparkles } from "lucide-react";

const features = [
  {
    icon: FileSearch,
    title: "AI Resume Screening",
    description: "Automatically parse and rank candidates based on job requirements",
  },
  {
    icon: ListChecks,
    title: "Automated Shortlisting",
    description: "AI identifies top candidates and generates smart shortlists",
  },
  {
    icon: Calendar,
    title: "Interview Scheduling",
    description: "Calendar integration with automatic reminders and rescheduling",
  },
];

const FreeTrial = () => {
  const navigate = useNavigate();
  const [isStarting, setIsStarting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleStartTrial = () => {
    setShowConfetti(true);
    setTimeout(() => {
      setIsStarting(true);
      
      // Animate progress
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => navigate("/dashboard"), 500);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
    }, 1000);
  };

  if (isStarting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center max-w-md w-full px-4">
          <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-8">
            <Zap className="w-10 h-10 text-primary-foreground animate-pulse-soft" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Setting up your hiring workspace…
          </h2>
          <Progress value={progress} className="h-3 mb-4" />
          <p className="text-muted-foreground">
            {progress < 30 && "Setting up your account..."}
            {progress >= 30 && progress < 60 && "Configuring AI models..."}
            {progress >= 60 && progress < 90 && "Preparing your dashboard..."}
            {progress >= 90 && "Almost ready!"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">
                Recruiter<span className="text-primary">AI</span>
              </span>
            </Link>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login">Log In</Link>
              </Button>
              <Button variant="default" size="sm" asChild>
                <Link to="/get-started">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: "-10px",
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            >
              <div
                className="w-3 h-3 rounded-sm"
                style={{
                  backgroundColor: ["#3B82F6", "#D0BCFF", "#A5D8FF", "#B197FC"][Math.floor(Math.random() * 4)],
                  transform: `rotate(${Math.random() * 360}deg)`,
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              14-Day Free Trial
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Try RecruiterAI{" "}
              <span className="text-gradient">Free for 14 Days</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-4">
              No credit card. Full access. Real results.
            </p>
            <p className="text-base text-primary font-medium mb-10">
              No demos. No sales pressure. Just try it.
            </p>

            {/* CTA Button */}
            <Button
              variant="hero"
              size="xl"
              onClick={handleStartTrial}
              className="text-lg px-12"
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-background rounded-2xl p-8 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl"
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 to-accent-purple/0 group-hover:from-primary/5 group-hover:to-accent-purple/5 transition-all duration-300" />
                  
                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-primary/30">
                      <Icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FreeTrial;
