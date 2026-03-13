import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Who is this consulting service for?",
    answer: "Our services are designed for founders, CXOs, and leadership teams of consumer brands, FMCG companies, food & beverage businesses, retail chains, and D2C/emerging brands. Whether you're a startup looking to scale or an established company seeking a turnaround, we tailor our approach to your stage and challenges.",
  },
  {
    question: "What kind of growth challenges do you help solve?",
    answer: "We address a wide range of challenges including stagnant revenue growth, distribution expansion, new product launch strategy, e-commerce channel development, operational inefficiencies, sales team structuring, pricing and margin optimization, and go-to-market planning. Our expertise spans the entire value chain of consumer businesses.",
  },
  {
    question: "How does the engagement process work?",
    answer: "It starts with a free 30-minute diagnostic call where we understand your business challenges. Based on that, we propose a tailored engagement — from a focused strategy sprint to an embedded advisory role. Each engagement includes clear deliverables, timelines, and measurable outcomes so you see tangible progress.",
  },
  {
    question: "What happens during the free consultation?",
    answer: "During the 30-minute call, we discuss your current business situation, key challenges, and growth aspirations. We provide initial high-level observations and recommendations, and outline how our services could help address your specific needs. There's absolutely no obligation — it's a conversation to see if we're the right fit.",
  },
  {
    question: "Do you work with early-stage brands or only established companies?",
    answer: "We work with both. For early-stage brands and startups, we offer mentoring, business plan development, and go-to-market strategy. For established companies, we provide deeper engagements like embedded advisory, sales transformation, and operational optimization. Our pricing tiers are designed to be accessible at every stage.",
  },
];

export function FAQ() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2 mb-4">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-serif text-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
