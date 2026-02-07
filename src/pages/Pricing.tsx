import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Check, Zap, Star, Building2 } from "lucide-react";

const plans = [
  {
    id: "starter",
    name: "Starter",
    description: "For small teams getting started",
    icon: Zap,
    monthlyPrice: 15000,
    yearlyPrice: 144000,
    features: [
      "AI resume screening",
      "Up to 10 job postings",
      "Basic analytics",
      "Email support",
      "5 team members",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    id: "growth",
    name: "Growth",
    description: "For growing companies",
    icon: Star,
    monthlyPrice: 35000,
    yearlyPrice: 336000,
    features: [
      "Everything in Starter",
      "Advanced AI scoring",
      "ATS integrations",
      "Priority support",
      "Unlimited job postings",
      "Custom workflows",
      "Advanced analytics",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For hiring that actually scales",
    icon: Building2,
    monthlyPrice: null,
    yearlyPrice: null,
    features: [
      "Everything in Growth",
      "Custom AI models",
      "Dedicated account manager",
      "SLA & compliance",
      "SSO & advanced security",
      "Custom integrations",
      "On-premise option",
    ],
    cta: "Talk to Sales",
    popular: false,
  },
];

const Pricing = () => {
  const navigate = useNavigate();
  const [isYearly, setIsYearly] = useState(false);

  const formatPrice = (price: number | null) => {
    if (price === null) return "Custom";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleCTA = (planId: string) => {
    if (planId === "enterprise") {
      // Would open contact form
      navigate("/get-started");
    } else {
      navigate("/free-trial");
    }
  };

  return (
    <div className="min-h-screen bg-background">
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

      {/* Hero */}
      <section className="pt-32 pb-16 gradient-hero">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Simple, Transparent{" "}
              <span className="text-gradient">Pricing</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-4">
              Start free. Scale as you grow. No hidden fees.
            </p>
            <p className="text-base text-primary font-medium mb-10">
              Pick the plan that matches how seriously you hire.
            </p>

            {/* Toggle */}
            <div className="flex items-center justify-center gap-4">
              <span className={`font-medium ${!isYearly ? "text-foreground" : "text-muted-foreground"}`}>
                Monthly
              </span>
              <Switch checked={isYearly} onCheckedChange={setIsYearly} />
              <span className={`font-medium ${isYearly ? "text-foreground" : "text-muted-foreground"}`}>
                Yearly
              </span>
              {isYearly && (
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  Save 20%
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 -mt-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;

              return (
                <div
                  key={plan.id}
                  className={`
                    relative rounded-2xl p-8 transition-all duration-300
                    ${plan.popular
                      ? "glass-card border-2 border-primary shadow-2xl scale-105 z-10 glow-primary"
                      : "glass-card border border-border hover:border-primary/50 hover:shadow-xl"
                    }
                  `}
                >
                  {/* Popular Badge */}
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-accent-purple text-primary-foreground text-sm font-bold shadow-lg">
                      Most teams land here
                    </div>
                  )}

                  {/* Header */}
                  <div className="text-center mb-6">
                    <div className={`
                      w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center
                      ${plan.popular ? "gradient-primary" : "bg-muted"}
                    `}>
                      <Icon className={`w-7 h-7 ${plan.popular ? "text-primary-foreground" : "text-muted-foreground"}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-8">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-bold text-foreground">
                        {formatPrice(price)}
                      </span>
                      {price !== null && (
                        <span className="text-muted-foreground">
                          /{isYearly ? "year" : "month"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 flex-shrink-0 ${plan.popular ? "text-primary" : "text-muted-foreground"}`} />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    variant={plan.popular ? "hero" : "outline"}
                    className="w-full h-12"
                    onClick={() => handleCTA(plan.id)}
                  >
                    {plan.cta}
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
