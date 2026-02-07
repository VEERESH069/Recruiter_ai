import { useState } from "react";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";

interface OnboardingStep2Props {
  value: string[];
  onChange: (value: string[]) => void;
}

const suggestedRoles = [
  "Software Engineer",
  "Product Manager",
  "UI/UX Designer",
  "Data Analyst",
  "Marketing Manager",
  "Sales Representative",
  "Customer Success",
  "HR Manager",
  "DevOps Engineer",
  "Content Writer",
];

const OnboardingStep2 = ({ value, onChange }: OnboardingStep2Props) => {
  const [inputValue, setInputValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredSuggestions = suggestedRoles.filter(
    (role) =>
      role.toLowerCase().includes(inputValue.toLowerCase()) &&
      !value.includes(role)
  );

  const addRole = (role: string) => {
    if (!value.includes(role) && role.trim()) {
      onChange([...value, role]);
      setInputValue("");
      setShowSuggestions(false);
    }
  };

  const removeRole = (role: string) => {
    onChange(value.filter((r) => r !== role));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && inputValue.trim()) {
      e.preventDefault();
      addRole(inputValue.trim());
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-foreground mb-2">
          What roles are you hiring for?
        </h3>
        <p className="text-muted-foreground text-sm">
          Add one or more roles you're looking to fill
        </p>
      </div>

      <div className="space-y-4">
        {/* Selected roles */}
        {value.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {value.map((role) => (
              <span
                key={role}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium animate-scale-in"
              >
                {role}
                <button
                  onClick={() => removeRole(role)}
                  className="hover:bg-primary-foreground/20 rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Input with suggestions */}
        <div className="relative">
          <Input
            placeholder="Type a role and press Enter..."
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            onKeyDown={handleKeyDown}
            className="h-12 text-base"
          />

          {showSuggestions && inputValue && filteredSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-lg z-10 overflow-hidden animate-fade-in">
              {filteredSuggestions.slice(0, 5).map((role) => (
                <button
                  key={role}
                  onClick={() => addRole(role)}
                  className="w-full px-4 py-3 text-left hover:bg-muted transition-colors text-foreground"
                >
                  {role}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Quick suggestions */}
        {value.length === 0 && (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">Popular roles:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedRoles.slice(0, 6).map((role) => (
                <button
                  key={role}
                  onClick={() => addRole(role)}
                  className="px-3 py-1.5 rounded-full bg-muted text-muted-foreground text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  + {role}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OnboardingStep2;
