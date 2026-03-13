import { motion } from "framer-motion";
import { ShoppingBag, Coffee, Tag, Store, Rocket } from "lucide-react";

const industries = [
  { icon: ShoppingBag, name: "FMCG", description: "Fast-moving consumer goods strategy, distribution, and brand building" },
  { icon: Coffee, name: "Food & Beverage", description: "Product development, supply chain optimization, and market expansion" },
  { icon: Tag, name: "Consumer Brands", description: "Brand positioning, portfolio management, and growth acceleration" },
  { icon: Store, name: "Retail", description: "Store operations, category management, and omnichannel strategy" },
  { icon: Rocket, name: "D2C / Emerging Brands", description: "Launch strategy, e-commerce enablement, and scaling playbooks" },
];

export function Industries() {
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
            Industries We Serve
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2 mb-4">
            Deep Expertise Across Sectors
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-card rounded-xl border border-border shadow-card hover:shadow-elevated hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <industry.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif font-semibold text-foreground mb-2">{industry.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{industry.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
