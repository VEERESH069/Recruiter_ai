import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "How does AI screening work?",
    answer: "Our AI analyzes resumes against your job requirements, evaluating skills, experience, and cultural fit. It uses natural language processing to understand context, not just keywords, ranking candidates by their true match percentage. The AI learns from your hiring decisions to improve accuracy over time.",
  },
  {
    question: "Does RecruiterAI integrate with our existing ATS?",
    answer: "Yes! RecruiterAI integrates seamlessly with popular ATS platforms including Greenhouse, Lever, Workday, BambooHR, and more. Our API allows for custom integrations, and our team can help set up connections to your existing workflow within 24 hours.",
  },
  {
    question: "What's the pricing structure?",
    answer: "We offer flexible pricing based on your hiring volume. Plans start at ₹15,000/month for startups (up to 10 hires/month), with custom enterprise pricing for larger organizations. All plans include a 14-day free trial with no credit card required.",
  },
  {
    question: "How long does setup take?",
    answer: "Most companies are up and running within 2 hours. Simply connect your job boards, import your existing job descriptions, and RecruiterAI starts working immediately. Our onboarding team provides hands-on support to ensure a smooth transition.",
  },
  {
    question: "Is candidate data secure?",
    answer: "Absolutely. We're SOC 2 Type II certified and GDPR compliant. All data is encrypted at rest and in transit, stored on secure cloud infrastructure with regular security audits. Candidates can request data deletion at any time, and we never sell or share personal information.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <HelpCircle className="w-4 h-4" />
              FAQ
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Frequently Asked{" "}
              <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about RecruiterAI.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`item-${idx}`}
                className="bg-background rounded-xl border border-border/50 px-6 data-[state=open]:shadow-lg transition-shadow"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
