import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  ArrowRight, Award, Briefcase, GraduationCap, TrendingUp,
  Building2, ShoppingCart, Globe, Target, CheckCircle2, Linkedin
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { CalendlyButton } from "@/components/sections/CalendlyCTA";
import sandeepPhoto from "@/assets/sandeep-marwaha.jpg";

const expertise = [
  { icon: TrendingUp, title: "Business Strategy & P&L Leadership" },
  { icon: ShoppingCart, title: "E-commerce & Omnichannel Retail" },
  { icon: Target, title: "Sales & Distribution Expansion" },
  { icon: Globe, title: "Digital & Social Media Marketing" },
  { icon: Building2, title: "Market Entry & GTM Strategy" },
  { icon: Briefcase, title: "Consumer Insights & Product Launches" },
];

const achievements = [
  {
    title: "Modern Foods FMCG Growth",
    description: "Scaled business from scratch to ₹50Cr+ in 18 months by establishing distribution across 125+ cities with contract manufacturing and e-commerce operations.",
  },
  {
    title: "Metro Cash & Carry Leadership",
    description: "Led North & East India operations managing ₹2400Cr+ business, optimizing supply chain and vendor partnerships across 10,000+ SKUs.",
  },
  {
    title: "Future Group Expansion",
    description: "Spearheaded East India expansion, growing revenue from ₹200Cr to ₹1200Cr in 3 years, opening 20+ new stores.",
  },
  {
    title: "Vodafone Market Share",
    description: "Led Punjab & HP operations to achieve 2% revenue market share gain through optimized enterprise and retail sales.",
  },
  {
    title: "MTS India Turnaround",
    description: "Turned around Maharashtra & Goa operations, achieving data leadership within 6 months of taking charge.",
  },
];

const education = [
  {
    degree: "MBA (Marketing & Systems)",
    institution: "Faculty of Management Studies (FMS), Delhi University",
    icon: GraduationCap,
  },
  {
    degree: "B.E. (Electronics & Communications)",
    institution: "Punjab Engineering College, Chandigarh",
    icon: GraduationCap,
  },
  {
    degree: "Digital Marketing Certifications",
    institution: "Manipal, Udemy (Google & Facebook Marketing, SEO)",
    icon: Award,
  },
  {
    degree: "Leadership Coaching",
    institution: "Kevin Donaldson Leadership Program",
    icon: Award,
  },
];

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="gradient-hero section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                About Emendo
              </span>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-2 mb-6">
                Scaling Consumer Businesses with
                <span className="text-gradient"> Strategic Excellence</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Emendo Growth Consulting is led by Sandeep Marwaha, a seasoned business leader with over 30 years 
                of experience in driving revenue growth, optimizing operations, and implementing technology-driven 
                solutions in consumer-facing businesses.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button variant="cta" size="lg" asChild>
                  <Link to="/contact">
                    Work With Us
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="https://linkedin.com/in/sandeepmarwaha" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-4 h-4" />
                    Connect on LinkedIn
                  </a>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <img
                src={sandeepPhoto}
                alt="Sandeep Marwaha"
                className="rounded-2xl shadow-elevated w-full max-w-md mx-auto"
              />
              <div className="absolute -bottom-4 -left-4 bg-card p-4 rounded-xl shadow-card">
                <div className="text-sm font-medium text-muted-foreground">Founder & Principal Consultant</div>
                <div className="text-xl font-serif font-bold text-foreground">Sandeep Marwaha</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Expertise */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Core Expertise
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Deep expertise across multiple domains enabling holistic business transformation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertise.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 p-5 bg-card rounded-xl border border-border"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="font-medium text-foreground">{item.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Track Record */}
      <section className="section-padding gradient-hero">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Proven Track Record
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A history of delivering transformational results across diverse industries and business contexts
            </p>
          </motion.div>

          <div className="space-y-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card p-6 rounded-xl border border-border shadow-card"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Education & Certifications
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {education.map((item, index) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-6 bg-card rounded-xl border border-border"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{item.degree}</h3>
                  <p className="text-sm text-muted-foreground">{item.institution}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Experience */}
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-6">
              Advisory & Consulting Experience
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed">
              Provided strategic consulting to PE firms, mid-sized FMCG brands, and startups, 
              optimizing sales, retail operations, and business processes. Collaborated with 
              Bain & Company on cash & carry market entry strategy and advised IIM Lucknow 
              Enterprise Incubation Cell on startup mentoring and funding.
            </p>
            <CalendlyButton variant="hero" size="xl" />
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
