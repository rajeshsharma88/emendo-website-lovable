import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, Target, Users, Lightbulb, Rocket, ShoppingCart, Globe, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { Testimonials } from "@/components/sections/Testimonials";
import { BrandsWorkedWith } from "@/components/sections/BrandsWorkedWith";
import { Industries } from "@/components/sections/Industries";
import { FAQ } from "@/components/sections/FAQ";
import { CalendlyButton, CALENDLY_URL } from "@/components/sections/CalendlyCTA";
import heroBanner from "@/assets/hero-banner.png";
import sandeepPhoto from "@/assets/sandeep-marwaha.jpg";

const services = [
  {
    icon: TrendingUp,
    title: "Business Diagnostics",
    description: "Identify growth gaps, optimize operations, and build a clear roadmap for scale.",
    href: "/services/diagnostics",
  },
  {
    icon: Target,
    title: "Sales & Distribution Strategy",
    description: "Design omnichannel sales structures, KPIs, and go-to-market plans that deliver results.",
    href: "/services/sales",
  },
  {
    icon: ShoppingCart,
    title: "Modern Retail Operations",
    description: "Optimize store performance, category management, pricing, and customer loyalty.",
    href: "/services/retail",
  },
  {
    icon: Lightbulb,
    title: "Product Portfolio & Launch",
    description: "From consumer insights to launch execution — build products that win in market.",
    href: "/services/product",
  },
  {
    icon: Users,
    title: "Embedded Advisory",
    description: "An experienced CXO working alongside your team to drive transformation from within.",
    href: "/services/embedded",
  },
  {
    icon: Rocket,
    title: "Startup Mentoring",
    description: "Strategic guidance for founders — goal setting, growth roadmaps, and investor readiness.",
    href: "/services/startup",
  },
  {
    icon: Globe,
    title: "E-commerce & Quick Commerce",
    description: "Channel strategy, digital readiness, and profitability modeling for online growth.",
    href: "/services/ecommerce",
  },
];

const achievements = [
  { number: "₹50Cr+", label: "Business Scaled in 18 Months" },
  { number: "₹2400Cr+", label: "Revenue Managed" },
  { number: "30+", label: "Years of Experience" },
  { number: "125+", label: "Cities Distribution Network" },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative gradient-hero overflow-hidden">
        <div className="container-custom section-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Emendo Growth Consulting
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary leading-tight">
                Growth Strategy for Consumer Brands That Want to{" "}
                <span className="text-gradient">Scale</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Helping founders and leadership teams identify opportunities, sharpen strategy, and accelerate growth.
              </p>
              <p className="text-sm text-muted-foreground italic">
                Experience across FMCG, consumer products and emerging brands.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <CalendlyButton variant="cta" size="xl" />
                <Button variant="hero" size="xl" asChild>
                  <Link to="/services">Explore Services</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <img
                src={heroBanner}
                alt="Strategic Growth Consulting for Consumer Brands"
                className="w-full rounded-2xl shadow-elevated"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-12">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-primary-foreground/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Consulting Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Outcome-driven consulting solutions tailored to drive growth, optimize operations, and maximize profitability.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  to={service.href}
                  className="block h-full p-6 bg-card rounded-xl shadow-card hover:shadow-elevated transition-all duration-300 border border-border hover:border-primary/30 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button variant="outline" size="lg" asChild>
              <Link to="/services">
                View All Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Industries */}
      <Industries />

      {/* Brands Worked With */}
      <BrandsWorkedWith />

      {/* About Preview Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                About Emendo
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2 mb-6">
                Meet Your Growth Partner
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Led by Sandeep Marwaha, a seasoned business leader with 30+ years of experience in scaling consumer businesses, 
                e-commerce transformation, and sales excellence. Having managed ₹2400Cr+ businesses and scaled startups from 
                scratch to ₹50Cr+ in record time.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "MBA from FMS Delhi, B.E. from Punjab Engineering College",
                  "Former leadership roles at Metro Cash & Carry, Future Group",
                  "Expertise in FMCG, Retail, E-commerce & Digital Transformation",
                  "Strategic advisor to PE firms and IIM Incubation cells",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" size="lg" asChild>
                <Link to="/about">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div className="relative">
                <img
                  src={sandeepPhoto}
                  alt="Sandeep Marwaha"
                  className="rounded-2xl shadow-elevated w-full max-w-md mx-auto"
                />
                <div className="absolute -bottom-6 -right-6 bg-card p-4 rounded-xl shadow-card">
                  <div className="text-2xl font-bold text-primary">30+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ */}
      <FAQ />

      {/* CTA Section */}
      <section className="bg-primary section-padding">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
              Ready to Accelerate Your Growth?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Schedule a free 30-minute diagnostic call to discuss your business challenges and explore growth opportunities.
            </p>
            <CalendlyButton variant="hero" size="xl" />
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
