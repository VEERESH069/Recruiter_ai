import { useEffect, useRef } from "react";

const platforms = [
  { name: "LinkedIn", logo: "in" },
  { name: "Naukri.com", logo: "N" },
  { name: "Indeed", logo: "IN" },
  { name: "AngelList", logo: "AL" },
  { name: "Instahyre", logo: "IH" },
  { name: "Wellfound", logo: "WF" },
  { name: "IIMJobs", logo: "IIM" },
  { name: "Glassdoor", logo: "GD" },
  { name: "Monster", logo: "M" },
  { name: "Cutshort", logo: "CS" },
];

// Duplicate for seamless loop
const allPlatforms = [...platforms, ...platforms];

const PlatformLogo = ({ name, logo }: { name: string; logo: string }) => {
  return (
    <div className="flex-shrink-0 group cursor-pointer">
      <div className="w-32 h-16 sm:w-40 sm:h-20 bg-card rounded-xl border border-border/50 flex items-center justify-center gap-2 px-4 transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-lg">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-muted flex items-center justify-center transition-colors group-hover:bg-primary/10">
          <span className="text-xs sm:text-sm font-bold text-muted-foreground group-hover:text-primary transition-colors">
            {logo}
          </span>
        </div>
        <span className="text-xs sm:text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors truncate">
          {name}
        </span>
      </div>
    </div>
  );
};

const HireEverywhereSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    let scrollPosition = 0;

    const scroll = () => {
      scrollPosition += 0.5;
      if (scrollContainer.scrollWidth / 2 <= scrollPosition) {
        scrollPosition = 0;
      }
      scrollContainer.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    // Pause on hover
    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => {
      animationId = requestAnimationFrame(scroll);
    };

    scrollContainer.addEventListener("mouseenter", handleMouseEnter);
    scrollContainer.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      scrollContainer.removeEventListener("mouseenter", handleMouseEnter);
      scrollContainer.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section id="platforms" className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Post Once,{" "}
            <span className="text-gradient">Reach Everywhere</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            RecruiterAI automatically syncs your job postings across all major platforms.
          </p>
        </div>

        {/* Infinite Scroll Container */}
        <div className="relative overflow-hidden">
          {/* Gradient fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-card to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-card to-transparent z-10 pointer-events-none" />
          
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-hidden py-4"
            style={{ scrollBehavior: "auto" }}
          >
            {allPlatforms.map((platform, idx) => (
              <PlatformLogo key={idx} {...platform} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HireEverywhereSection;
