import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Founder & CEO, Nourish Organics",
    text: "Sandeep's strategic guidance was instrumental in scaling our distribution from 15 to 125+ cities. His deep understanding of FMCG distribution and retail operations helped us achieve 3x revenue growth in just 18 months.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Director, Consumer Products Company",
    text: "Working with Emendo transformed our go-to-market strategy. Sandeep's hands-on approach and decades of experience in modern retail gave us a clear roadmap that delivered measurable results within the first quarter.",
    rating: 5,
  },
  {
    name: "Amit Verma",
    role: "Co-Founder, D2C Food Brand",
    text: "As a startup founder, Sandeep's mentoring was invaluable. He helped us build a solid 5-year plan, optimize our product portfolio, and prepare for our Series A. His network and credibility in the industry opened doors we couldn't have on our own.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Client Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Real impact stories from founders and leaders who've partnered with us.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-card p-8 rounded-2xl border border-border shadow-card relative"
            >
              <Quote className="w-10 h-10 text-primary/15 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              <div>
                <div className="font-semibold text-foreground">{testimonial.name}</div>
                <div className="text-xs text-muted-foreground">{testimonial.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
