interface ConversationBubbleProps {
  name: string;
  role: string;
  quote: string;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  delay?: number;
}

const positionClasses = {
  "top-left": "md:absolute md:left-0 md:top-0 md:-translate-x-4 lg:-translate-x-8",
  "top-right": "md:absolute md:right-0 md:top-0 md:translate-x-4 lg:translate-x-8",
  "bottom-left": "md:absolute md:left-0 md:bottom-0 md:-translate-x-4 lg:-translate-x-8",
  "bottom-right": "md:absolute md:right-0 md:bottom-0 md:translate-x-4 lg:translate-x-8",
};

const animationClasses = {
  "top-left": "animate-float",
  "top-right": "animate-float-delayed",
  "bottom-left": "animate-float-delayed",
  "bottom-right": "animate-float",
};

const ConversationBubble = ({ name, role, quote, position }: ConversationBubbleProps) => {
  return (
    <div
      className={`
        ${positionClasses[position]}
        ${animationClasses[position]}
        w-full md:w-72 lg:w-80
        bg-card rounded-2xl p-5 shadow-bubble
        border border-border/50
        backdrop-blur-sm
        transition-all duration-300 hover:shadow-lg hover:scale-[1.02]
      `}
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-full gradient-accent flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-semibold text-foreground">
            {name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-sm text-foreground truncate">{name}</p>
          <p className="text-xs text-muted-foreground truncate">{role}</p>
        </div>
      </div>
      <p className="text-sm text-secondary-foreground leading-relaxed italic">
        "{quote}"
      </p>
    </div>
  );
};

export default ConversationBubble;
