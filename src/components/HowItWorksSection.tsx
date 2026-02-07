import { FileText, Mail, CheckCircle, Calendar, XCircle, Database, Clock, Users } from "lucide-react";

interface FlowNode {
  id: string;
  label: string;
  type: "start" | "process" | "decision" | "end-success" | "end-pool";
  icon: React.ReactNode;
}

interface FlowchartProps {
  title: string;
  description: string;
  nodes: FlowNode[];
}

const nodeStyles = {
  start: "bg-accent-purple border-accent-violet",
  process: "bg-primary/10 border-primary",
  decision: "bg-accent border-primary rotate-45",
  "end-success": "bg-primary/20 border-primary",
  "end-pool": "bg-muted border-muted-foreground/30",
};

const FlowchartNode = ({ node }: { node: FlowNode }) => {
  const isDecision = node.type === "decision";
  
  return (
    <div className="flex flex-col items-center">
      <div
        className={`
          ${isDecision ? "w-16 h-16" : "px-4 py-3 min-w-[120px]"}
          ${nodeStyles[node.type]}
          border-2 rounded-xl flex items-center justify-center gap-2
          shadow-sm transition-all duration-200 hover:shadow-md hover:scale-105
        `}
      >
        <div className={isDecision ? "-rotate-45 flex flex-col items-center gap-1" : "flex items-center gap-2"}>
          <span className="flex-shrink-0">{node.icon}</span>
          <span className={`text-xs font-medium text-center ${isDecision ? "" : ""}`}>
            {node.label}
          </span>
        </div>
      </div>
    </div>
  );
};

const ConnectorLine = ({ variant = "vertical" }: { variant?: "vertical" | "horizontal" | "branch" }) => {
  if (variant === "vertical") {
    return (
      <div className="flex justify-center py-2">
        <div className="w-0.5 h-8 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
      </div>
    );
  }
  return (
    <div className="flex items-center px-2">
      <div className="h-0.5 w-8 bg-gradient-to-r from-primary to-primary/50 rounded-full" />
    </div>
  );
};

const Flowchart = ({ title, description }: FlowchartProps) => {
  return (
    <div className="bg-card rounded-2xl p-6 lg:p-8 shadow-lg border border-border/50 hover:shadow-xl transition-shadow duration-300">
      <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-6">{description}</p>
      
      <div className="flex flex-col items-center">
        {/* Start Node */}
        <FlowchartNode
          node={{
            id: "1",
            label: "New Application",
            type: "start",
            icon: <FileText className="w-4 h-4" />,
          }}
        />
        <ConnectorLine />
        
        {/* AI Screening */}
        <FlowchartNode
          node={{
            id: "2",
            label: "AI Resume Screening",
            type: "process",
            icon: <Users className="w-4 h-4" />,
          }}
        />
        <ConnectorLine />
        
        {/* Send Questions */}
        <FlowchartNode
          node={{
            id: "3",
            label: "Send Screening Questions",
            type: "process",
            icon: <Mail className="w-4 h-4" />,
          }}
        />
        <ConnectorLine />
        
        {/* Decision */}
        <FlowchartNode
          node={{
            id: "4",
            label: "Score > 75%?",
            type: "decision",
            icon: <CheckCircle className="w-4 h-4" />,
          }}
        />
        
        {/* Branches */}
        <div className="flex items-start gap-4 mt-4">
          <div className="flex flex-col items-center">
            <span className="text-xs font-medium text-primary mb-2">YES</span>
            <FlowchartNode
              node={{
                id: "5",
                label: "Schedule Interview",
                type: "end-success",
                icon: <Calendar className="w-4 h-4" />,
              }}
            />
          </div>
          
          <div className="flex flex-col items-center">
            <span className="text-xs font-medium text-muted-foreground mb-2">NO</span>
            <FlowchartNode
              node={{
                id: "6",
                label: "Add to Talent Pool",
                type: "end-pool",
                icon: <Database className="w-4 h-4" />,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const HowItWorksSection = () => {
  const flowcharts = [
    {
      title: "Automated Candidate Screening",
      description: "AI ranks top 20% of candidates and schedules interviews automatically.",
      nodes: [],
    },
    {
      title: "Interview Scheduling",
      description: "Smart calendar integration with automatic reminders and rescheduling.",
      nodes: [],
    },
    {
      title: "Offer Management",
      description: "Streamlined offer letters with e-signatures and onboarding triggers.",
      nodes: [],
    },
  ];

  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Clock className="w-4 h-4" />
            How It Works
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            AI Recruiting Software That Works{" "}
            <span className="text-gradient">Like Your Own HR Team</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Build custom hiring workflows in minutes. No coding required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {flowcharts.map((chart, idx) => (
            <Flowchart key={idx} {...chart} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
