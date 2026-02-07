import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "We went from 6 weeks to hire a developer to just 10 days. RecruiterAI handled everything from screening to scheduling. Game changer for our 5-person startup.",
    name: "Rahul Mehta",
    title: "Founder",
    company: "TechStart Solutions",
    initials: "RM",
  },
  {
    quote: "The AI screening is incredibly accurate. We've reduced our bad hires by 60% and our HR team finally has time for strategic work instead of resume scanning.",
    name: "Priya Sharma",
    title: "Head of Talent",
    company: "GrowthScale Inc",
    initials: "PS",
  },
  {
    quote: "RecruiterAI paid for itself in the first month. We saved over ₹5 lakhs in agency fees and filled 12 positions in record time.",
    name: "Vikram Singh",
    title: "CEO",
    company: "InnovateTech Labs",
    initials: "VS",
  },
];

const TestimonialCard = ({ testimonial, featured = false }: { testimonial: typeof testimonials[0]; featured?: boolean }) => {
  return (
    <div
      className={`
        relative bg-card rounded-2xl p-6 lg:p-8 border border-border/50 
        transition-all duration-300 hover:shadow-xl
        ${featured ? "shadow-lg lg:scale-105" : "shadow-sm"}
      `}
    >
      {/* Quote icon */}
      <div className="absolute -top-3 -left-3 w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
        <Quote className="w-5 h-5 text-primary-foreground" />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4 mt-2">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-accent-violet text-accent-violet" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-foreground leading-relaxed mb-6 text-sm lg:text-base">
        "{testimonial.quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full gradient-accent flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-bold text-foreground">{testimonial.initials}</span>
        </div>
        <div>
          <p className="font-semibold text-foreground">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">
            {testimonial.title}, {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  );
};

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-28 gradient-hero">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Star className="w-4 h-4" />
            Customer Stories
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Trusted by{" "}
            <span className="text-gradient">500+ Companies</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            See what hiring teams are saying about RecruiterAI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, idx) => (
            <TestimonialCard
              key={idx}
              testimonial={testimonial}
              featured={idx === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
