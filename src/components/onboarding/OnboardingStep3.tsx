import { Zap, Target, TrendingUp } from "lucide-react";

interface OnboardingStep3Props {
  value: string;
  onChange: (value: string) => void;
}

const hiringGoals = [
  {
    id: "speed",
    label: "Speed",
    description: "I'll prioritize fast, qualified shortlists.",
    icon: Zap,
    color: "from-primary to-accent-violet",
  },
  {
    id: "quality",
    label: "Quality",
    description: "I'll focus on signal, not volume.",
    icon: Target,
    color: "from-accent-purple to-primary",
  },
  {
    id: "scale",
    label: "Scale",
    description: "I'll automate everything that slows teams down.",
    icon: TrendingUp,
    color: "from-accent to-accent-purple",
  },
];

const OnboardingStep3 = ({ value, onChange }: OnboardingStep3Props) => {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-foreground mb-2">
          What's your primary hiring goal?
        </h3>
        <p className="text-muted-foreground text-sm">
          We'll optimize your AI recruiter accordingly
        </p>
      </div>

      <div className="space-y-3">
        {hiringGoals.map((goal) => {
          const Icon = goal.icon;
          const isSelected = value === goal.id;

          return (
            <button
              key={goal.id}
              onClick={() => onChange(goal.id)}
              className={`
                w-full p-5 rounded-xl border-2 transition-all duration-300
                hover:scale-[1.02] hover:shadow-lg
                flex items-center gap-4
                ${isSelected
                  ? "border-primary bg-primary/10 shadow-lg"
                  : "border-border bg-card hover:border-primary/50"
                }
              `}
            >
              <div
                className={`
                  w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0
                  bg-gradient-to-br ${goal.color}
                `}
              >
                <Icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="text-left flex-1">
                <p className="font-bold text-lg text-foreground">{goal.label}</p>
                <p className="text-sm text-muted-foreground">{goal.description}</p>
              </div>
              {isSelected && (
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default OnboardingStep3;
