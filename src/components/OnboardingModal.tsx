import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft, Sparkles } from "lucide-react";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import OnboardingStep1 from "@/components/onboarding/OnboardingStep1";
import OnboardingStep2 from "@/components/onboarding/OnboardingStep2";
import OnboardingStep3 from "@/components/onboarding/OnboardingStep3";
import LivePreview from "@/components/onboarding/LivePreview";

interface OnboardingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const stepMessages = [
  "Hey — I'm RecruiterAI. Think of me as your in-house recruiter who never sleeps.",
  "Got it. This helps me calibrate hiring speed vs depth.",
  "Clear role definitions lead to better hires. I'll optimize for that.",
];

const OnboardingModal = ({ open, onOpenChange }: OnboardingModalProps) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [companySize, setCompanySize] = useState("");
  const [roles, setRoles] = useState<string[]>([]);
  const [hiringGoal, setHiringGoal] = useState("");

  const { displayedText, isComplete } = useTypingEffect(
    stepMessages[step - 1],
    30,
    300
  );

  const progress = (step / 3) * 100;

  const canProceed = () => {
    switch (step) {
      case 1:
        return companySize !== "";
      case 2:
        return roles.length > 0;
      case 3:
        return hiringGoal !== "";
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Final step - redirect to dashboard
      onOpenChange(false);
      navigate("/dashboard");
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl h-[85vh] p-0 gap-0 overflow-hidden bg-background border-none">
        <div className="flex h-full">
          {/* Left side - Form */}
          <div className="flex-1 flex flex-col p-8 overflow-y-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-lg text-foreground">RecruiterAI</span>
              </div>

              {/* Typing message */}
              <div className="min-h-[60px]">
                <p className="text-xl text-foreground">
                  {displayedText}
                  <span className={`inline-block w-0.5 h-5 bg-primary ml-1 ${isComplete ? "opacity-0" : "animate-blink"}`} />
                </p>
              </div>

              {/* Progress */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Step {step} of 3</span>
                  <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </div>

            {/* Step content */}
            <div className="flex-1">
              {step === 1 && (
                <OnboardingStep1 value={companySize} onChange={setCompanySize} />
              )}
              {step === 2 && (
                <OnboardingStep2 value={roles} onChange={setRoles} />
              )}
              {step === 3 && (
                <OnboardingStep3 value={hiringGoal} onChange={setHiringGoal} />
              )}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between pt-6 border-t border-border mt-auto">
              <Button
                variant="ghost"
                onClick={handleBack}
                disabled={step === 1}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
              <Button
                variant="hero"
                onClick={handleNext}
                disabled={!canProceed()}
                className="gap-2"
              >
                {step === 3 ? "Launch My AI Recruiter" : "Continue"}
                <ArrowRight className="w-4 h-4" />
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-3">
                You can review everything. Nothing is automatic without you.
              </p>
            </div>
          </div>

          {/* Right side - Live Preview */}
          <div className="hidden lg:flex w-[400px] bg-gradient-to-br from-primary/5 via-accent-purple/5 to-accent/5 border-l border-border p-6 flex-col">
            <div className="text-center mb-4">
              <h4 className="font-semibold text-foreground mb-1">Live AI Preview</h4>
              <p className="text-xs text-muted-foreground">
                See how RecruiterAI processes candidates
              </p>
            </div>
            <div className="flex-1 overflow-hidden">
              <LivePreview />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OnboardingModal;
