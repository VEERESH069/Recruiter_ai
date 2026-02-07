import { useEffect, useState } from "react";

interface ResumeCard {
  id: number;
  name: string;
  role: string;
  status: "Strong Fit" | "Maybe" | "Reject";
  score: number;
}

const mockCandidates: ResumeCard[] = [
  { id: 1, name: "Priya Sharma", role: "Software Engineer", status: "Strong Fit", score: 94 },
  { id: 2, name: "Rahul Mehta", role: "Product Manager", status: "Maybe", score: 72 },
  { id: 3, name: "Ananya Singh", role: "UI/UX Designer", status: "Strong Fit", score: 88 },
  { id: 4, name: "Vikram Patel", role: "Data Analyst", status: "Reject", score: 45 },
  { id: 5, name: "Sneha Gupta", role: "Marketing Lead", status: "Strong Fit", score: 91 },
  { id: 6, name: "Arjun Kumar", role: "DevOps Engineer", status: "Maybe", score: 68 },
];

const statusMessages = {
  "Strong Fit": "This one's worth your time.",
  "Maybe": "Needs a closer look.",
  "Reject": "Not a fit for this role.",
};

const statusColors = {
  "Strong Fit": "bg-primary text-primary-foreground",
  "Maybe": "bg-accent-purple text-foreground",
  "Reject": "bg-muted text-muted-foreground",
};

const LivePreview = () => {
  const [visibleCards, setVisibleCards] = useState<ResumeCard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (currentIndex < mockCandidates.length) {
        setVisibleCards((prev) => [...prev, mockCandidates[currentIndex]]);
        setCurrentIndex((prev) => prev + 1);
      } else {
        // Reset and loop
        setVisibleCards([]);
        setCurrentIndex(0);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 bg-primary rounded-full animate-pulse-soft" />
        <span className="text-sm font-medium text-foreground">Screening Live</span>
      </div>
      <p className="text-xs text-muted-foreground mb-4">
        Parsing experience, skills, and role alignment…
      </p>

      <div className="flex-1 space-y-3 overflow-hidden">
        {visibleCards.map((card, index) => (
          <div
            key={`${card.id}-${index}`}
            className="bg-card border border-border rounded-xl p-4 animate-slide-in-right shadow-sm"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-accent flex items-center justify-center">
                  <span className="text-sm font-bold text-foreground">
                    {card.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{card.name}</p>
                  <p className="text-xs text-muted-foreground">{card.role}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-foreground">{card.score}%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[card.status]}`}
                >
                  {card.status}
                </span>
                <span className="text-xs text-muted-foreground mt-1 italic">
                  {statusMessages[card.status]}
                </span>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((dot) => (
                  <div
                    key={dot}
                    className={`w-1.5 h-1.5 rounded-full ${
                      dot <= Math.ceil(card.score / 20) ? "bg-primary" : "bg-muted"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}

        {visibleCards.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4 animate-pulse-soft">
              <svg className="w-8 h-8 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-muted-foreground text-sm">Waiting for candidates...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LivePreview;
