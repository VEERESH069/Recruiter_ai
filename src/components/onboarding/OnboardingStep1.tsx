import { Building2, Users, Building, Factory } from "lucide-react";

interface OnboardingStep1Props {
  value: string;
  onChange: (value: string) => void;
}

const companySizes = [
  { id: "1-10", label: "1-10", description: "Early stage", icon: Building2 },
  { id: "11-50", label: "11-50", description: "Growing team", icon: Users },
  { id: "51-200", label: "51-200", description: "Scaling up", icon: Building },
  { id: "200+", label: "200+", description: "Enterprise", icon: Factory },
];

const OnboardingStep1 = ({ value, onChange }: OnboardingStep1Props) => {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-foreground mb-2">
          How large is your company?
        </h3>
        <p className="text-muted-foreground text-sm">
          This helps us customize your hiring experience
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {companySizes.map((size) => {
          const Icon = size.icon;
          const isSelected = value === size.id;

          return (
            <button
              key={size.id}
              onClick={() => onChange(size.id)}
              className={`
                relative p-6 rounded-xl border-2 transition-all duration-300
                hover:scale-105 hover:shadow-lg
                ${isSelected
                  ? "border-primary bg-primary/10 shadow-lg"
                  : "border-border bg-card hover:border-primary/50"
                }
              `}
            >
              <div className="flex flex-col items-center gap-3">
                <div
                  className={`
                    w-12 h-12 rounded-xl flex items-center justify-center transition-colors
                    ${isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}
                  `}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-center">
                  <p className="font-bold text-lg text-foreground">{size.label}</p>
                  <p className="text-xs text-muted-foreground">{size.description}</p>
                </div>
              </div>
              {isSelected && (
                <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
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

export default OnboardingStep1;
