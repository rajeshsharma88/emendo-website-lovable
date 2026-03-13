import { motion } from "framer-motion";

const brands = [
  "Lakme", "HUL", "Papermate", "Luxor Writing Instruments", "Perfetti Van Melle",
  "Reliance Infocomm", "Vodafone", "MTS", "Metro Cash & Carry", "Modern Foods",
  "P Mark Food Products", "Nourish Organics", "Bliss by Anju", "SIL Products",
  "Freestyle Libre by Abbott", "Chukde Spices", "Desai Brothers", "Dhampur Green",
  "Glanbia Nutrition", "Godrej Tyson", "Panchwati Digestive", "SPG Group",
  "Truangle", "Go Group", "Little Hip Boutique", "Risata Patisserie",
  "Belgian Fries Co", "Atmatva", "Lluvia Tea", "Ambrosaa", "Radish Hospitality",
  "SHARAN", "PBW Foods", "PBW Foundation",
];

export function BrandsWorkedWith() {
  return (
    <section className="section-padding gradient-hero overflow-hidden">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Trusted By Leading Brands
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2 mb-4">
            Brands We Have Worked With
          </h2>
          <p className="text-muted-foreground">
            Experience across strategy, growth initiatives and new product development.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {brands.map((brand, index) => (
            <motion.div
              key={brand}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              className="px-5 py-3 bg-card rounded-lg border border-border shadow-card text-sm font-medium text-foreground hover:border-primary/30 hover:shadow-elevated transition-all duration-300"
            >
              {brand}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
