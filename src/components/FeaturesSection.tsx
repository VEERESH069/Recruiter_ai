import { FileSearch, ListChecks, Calendar, BarChart3, Plug, Users } from "lucide-react";

const features = [
  {
    icon: FileSearch,
    title: "AI Resume Screening",
    description: "Automatically parse and rank candidates using advanced NLP. No more manual resume scanning.",
    gradient: "from-primary to-accent-violet",
  },
  {
    icon: ListChecks,
    title: "Automated Shortlisting",
    description: "AI identifies top candidates and generates smart shortlists based on your criteria.",
    gradient: "from-accent-purple to-primary",
  },
  {
    icon: Calendar,
    title: "Smart Interview Scheduling",
    description: "Calendar integration with automatic reminders, rescheduling, and candidate communication.",
    gradient: "from-primary to-accent-purple",
  },
  {
    icon: BarChart3,
    title: "Candidate Analytics",
    description: "Real-time insights into your hiring pipeline, conversion rates, and time-to-hire metrics.",
    gradient: "from-accent-violet to-primary",
  },
  {
    icon: Plug,
    title: "ATS Integrations",
    description: "Seamlessly connect with Greenhouse, Lever, Workday, and 50+ other platforms.",
    gradient: "from-primary to-accent",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Share candidate profiles, collect feedback, and make hiring decisions together.",
    gradient: "from-accent-purple to-accent-violet",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <FileSearch className="w-4 h-4" />
            Features
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Everything You Need to{" "}
            <span className="text-gradient">Hire Smarter</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful AI tools that automate every step of your recruiting workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group relative glass-card rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {/* Gradient border effect on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                <div className={`absolute inset-x-0 bottom-0 h-1 rounded-b-2xl bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="relative">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                    <Icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
