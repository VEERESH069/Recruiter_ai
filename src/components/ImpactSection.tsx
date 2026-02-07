import { TrendingUp, Clock, Users, FileCheck, Target, DollarSign, ShieldCheck } from "lucide-react";

const metrics = [
  {
    value: "10x",
    label: "Faster Screening",
    description: "AI parses and ranks 250+ applications per day vs 25 manually",
    icon: TrendingUp,
    barHeight: "90%",
    color: "from-primary to-accent-violet",
  },
  {
    value: "70%",
    label: "Faster Time-to-Hire",
    description: "Average hiring timeline drops from 42 days to just 12 days",
    icon: Clock,
    barHeight: "70%",
    color: "from-accent-purple to-primary",
  },
  {
    value: "25x",
    label: "More Interview Capacity",
    description: "AI conducts 200+ automated screening interviews daily vs 8 manual calls",
    icon: Users,
    barHeight: "85%",
    color: "from-primary to-accent",
  },
  {
    value: "95%",
    label: "Application Completion",
    description: "Smart application forms reduce candidate drop-off dramatically",
    icon: FileCheck,
    barHeight: "95%",
    color: "from-accent-violet to-primary",
  },
  {
    value: "89%",
    label: "More Qualified Applications",
    description: "AI job description optimizer attracts higher-quality candidate pipelines",
    icon: Target,
    barHeight: "89%",
    color: "from-primary to-accent-purple",
  },
  {
    value: "80%",
    label: "Lower Recruitment Costs",
    description: "vs traditional recruiting agencies and multiple software subscriptions",
    icon: DollarSign,
    barHeight: "80%",
    color: "from-accent to-primary",
  },
  {
    value: "50%",
    label: "Reduction in Bad Hires",
    description: "AI skills assessment and matching improves hiring accuracy dramatically",
    icon: ShieldCheck,
    barHeight: "50%",
    color: "from-accent-purple to-accent-violet",
  },
];

const ImpactSection = () => {
  return (
    <section id="impact" className="py-20 lg:py-28 gradient-hero">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <TrendingUp className="w-4 h-4" />
            Impact & Results
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            The RecruiterAI{" "}
            <span className="text-gradient">Advantage</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            These numbers come from teams who replaced manual screening with me.
          </p>
        </div>

        {/* Metrics Bar Chart */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 lg:gap-6 mb-16">
          {metrics.map((metric, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center group"
            >
              {/* Bar Container */}
              <div className="relative w-full h-48 lg:h-64 bg-card rounded-2xl border border-border/50 overflow-hidden mb-4 shadow-sm group-hover:shadow-lg transition-shadow">
                {/* Bar Fill */}
                <div
                  className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t ${metric.color} rounded-b-xl transition-all duration-700 ease-out`}
                  style={{ height: metric.barHeight }}
                >
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.8),transparent_70%)]" />
                </div>
                
                {/* Value */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl lg:text-3xl font-bold text-foreground drop-shadow-sm">
                    {metric.value}
                  </span>
                </div>
              </div>
              
              {/* Label */}
              <p className="text-sm font-semibold text-center text-foreground mb-1">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Benefit Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {metrics.slice(0, 4).map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div
                key={idx}
                className="relative bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-lg transition-all duration-300 group overflow-hidden"
              >
                {/* Gradient border effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${metric.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${metric.color}`} />
                
                <div className="relative">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <span className="text-2xl font-bold text-foreground">{metric.value}</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{metric.label}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{metric.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
