import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  TrendingUp, Target, ShoppingCart, Lightbulb, Users, Rocket, 
  Globe, Check, ArrowRight 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { CalendlyButton } from "@/components/sections/CalendlyCTA";

const services = [
  {
    id: "diagnostics",
    icon: TrendingUp,
    title: "Business Diagnostics",
    description: "Comprehensive assessment of your business health to identify growth opportunities, operational gaps, and strategic priorities.",
    features: [
      "360° Business Health Assessment",
      "Market & Competitive Analysis",
      "Revenue & Profitability Deep-Dive",
      "Growth Opportunity Mapping",
      "Actionable Recommendations Report",
    ],
    pricing: [
      { name: "Discovery", price: "Free", description: "30-minute diagnostic call", features: ["Initial business assessment", "Key challenge identification", "High-level recommendations"] },
      { name: "Silver", price: "₹1,00,000", description: "Essential Diagnostics", features: ["Detailed business audit", "Sales & brand analysis", "Market positioning review", "Written recommendations report"] },
      { name: "Gold", price: "₹2,50,000", description: "Comprehensive Diagnostics", features: ["Full business health assessment", "In-depth market research", "Competitive intelligence", "Growth roadmap development", "Implementation support"] },
    ],
  },
  {
    id: "sales",
    icon: Target,
    title: "Sales & Distribution Strategy",
    description: "End-to-end omnichannel sales strategy design and execution support to maximize market reach and revenue growth.",
    features: [
      "Omnichannel Sales Strategy & Structure",
      "Channel Margins & Process Optimization",
      "Inter-Channel Harmony & Conflict Resolution",
      "Sales Organization Design & Role Definition",
      "Business Planning & Distribution KPIs",
      "Go-to-Market Strategy & Execution",
      "Coverage Planning & Route Optimization",
      "Incentive Plan Design & Implementation",
      "Business Turnaround & Profitability Restoration",
    ],
    pricing: [
      { name: "Strategy", price: "₹3,00,000", description: "Strategy Development", features: ["Sales strategy blueprint", "Channel structure design", "KPI framework", "Implementation roadmap"] },
      { name: "Execution", price: "₹5,00,000", description: "Strategy + Execution Support", features: ["Complete strategy development", "3-month execution support", "Team training & alignment", "Progress tracking & optimization"] },
    ],
  },
  {
    id: "retail",
    icon: ShoppingCart,
    title: "Modern Retail & Cash Carry Operations",
    description: "Transform your retail operations with proven strategies for store optimization, category management, and customer engagement.",
    features: [
      "Store Operations & Cost Optimization",
      "Buying & Merchandising Strategy",
      "Customer-Led Category Management",
      "Localized Assortment Planning",
      "Pricing, Promotions & Margin Optimization",
      "Team Structure & Talent Development",
      "Customer Loyalty Program Design",
      "Local 360° Marketing Programs",
      "Standard Operating Procedures Design",
    ],
    pricing: [
      { name: "Assessment", price: "₹2,00,000", description: "Operations Audit", features: ["Store operations review", "Category performance analysis", "Cost optimization recommendations"] },
      { name: "Transformation", price: "₹6,00,000", description: "Full Transformation Program", features: ["Comprehensive operations overhaul", "6-month implementation support", "Team training & development", "KPI monitoring & optimization"] },
    ],
  },
  {
    id: "product",
    icon: Lightbulb,
    title: "Product Portfolio & New Product Launch",
    description: "Strategic guidance for portfolio optimization and successful new product launches with consumer-centric approach.",
    features: [
      "Consumer Insights & Market Research",
      "Portfolio SKU Contribution Analysis",
      "Market Share & Profitability Review",
      "Competitive Landscape Mapping",
      "New Product Ideation & Development",
      "Launch Strategy & Pricing Design",
      "Packaging & Brand Positioning",
      "Omnichannel Distribution Planning",
      "Sales Team Training & Enablement",
    ],
    pricing: [
      { name: "Portfolio Review", price: "₹2,50,000", description: "Portfolio Optimization", features: ["SKU analysis & rationalization", "Performance benchmarking", "Optimization recommendations"] },
      { name: "Launch Program", price: "₹5,00,000", description: "New Product Launch", features: ["Consumer research", "Launch strategy development", "Go-to-market execution support", "Team training & alignment"] },
    ],
  },
  {
    id: "embedded",
    icon: Users,
    title: "Embedded Advisory Services",
    description: "Work alongside your team as an embedded CXO, driving transformation from within your organization with dedicated commitment.",
    features: [
      "Embed as Fractional CXO in Your Organization",
      "Work as Part of Your Leadership Team",
      "Pre-Determined Time & Expertise Commitment",
      "Drive Strategic Initiatives from Within",
      "Build Organizational Capabilities",
      "Mentor Internal Teams & Leaders",
      "Ensure Knowledge Transfer & Sustainability",
    ],
    pricing: [
      { name: "Part-Time", price: "₹3,00,000/month", description: "2-3 Days/Week Engagement", features: ["Regular leadership presence", "Strategic initiative ownership", "Team mentoring", "Minimum 3-month commitment"] },
      { name: "Full-Time", price: "₹5,00,000/month", description: "Full-Week Engagement", features: ["Dedicated CXO presence", "Complete transformation ownership", "Comprehensive team development", "Minimum 6-month commitment"] },
    ],
  },
  {
    id: "startup",
    icon: Rocket,
    title: "Startup Strategy & Mentoring",
    description: "Strategic guidance for founders to build scalable businesses, secure funding, and navigate growth challenges.",
    features: [
      "Founder Mentoring & Coaching",
      "Enterprise Goal Setting & Vision Alignment",
      "5-Year Strategic Business Planning",
      "Growth Roadmap Development",
      "Challenge Navigation & Problem Solving",
      "Investor Readiness & Pitch Support",
      "Team Building & Culture Development",
    ],
    pricing: [
      { name: "Mentoring", price: "₹75,000/month", description: "Monthly Mentoring", features: ["4 mentoring sessions/month", "On-demand advisory support", "Growth tracking", "Minimum 3-month engagement"] },
      { name: "Intensive", price: "₹2,00,000", description: "90-Day Intensive Program", features: ["Weekly strategy sessions", "Business plan development", "Investor pitch preparation", "Hands-on growth support"] },
    ],
  },
  {
    id: "ecommerce",
    icon: Globe,
    title: "E-commerce & Quick Commerce Consultancy",
    description: "Expert guidance for digital commerce success including platform strategy, operations, and profitability optimization.",
    features: [
      "Channel Transition Strategy",
      "Digital Retail & Distribution Development",
      "Sales Process & Operations Design",
      "E-commerce Tools & Platform Selection",
      "Brand & Product Digital Readiness",
      "Revenue & Profitability Modeling",
      "Quick Commerce Strategy & Execution",
      "D2C Brand Building & Operations",
    ],
    pricing: [
      { name: "Strategy", price: "₹2,50,000", description: "E-commerce Strategy", features: ["Platform & channel strategy", "Operations blueprint", "Profitability model", "Implementation roadmap"] },
      { name: "Launch", price: "₹6,00,000", description: "E-commerce Launch Program", features: ["Complete strategy development", "Platform setup support", "Operations implementation", "3-month optimization support"] },
    ],
  },
  {
    id: "digital",
    icon: TrendingUp,
    title: "Digital Transformation & Technology",
    description: "Leverage technology to enhance business performance through CRM, automation, and digital marketing strategies.",
    features: [
      "CRM Implementation & Optimization",
      "Sales Force Automation",
      "Digital Marketing Strategy",
      "Social Media & Content Strategy",
      "Marketing Technology Stack Design",
      "Data Analytics & Business Intelligence",
      "Process Automation & Efficiency",
    ],
    pricing: [
      { name: "Assessment", price: "₹1,50,000", description: "Digital Readiness Audit", features: ["Current state assessment", "Technology gap analysis", "Digital roadmap development"] },
      { name: "Implementation", price: "₹4,00,000", description: "Digital Transformation", features: ["Technology selection support", "Implementation guidance", "Team training", "3-month support"] },
    ],
  },
];

function ServiceDetail({ service }: { service: typeof services[0] }) {
  return (
    <Layout>
      <section className="gradient-hero section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <Link to="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors mb-4 inline-flex items-center gap-1">
              ← Back to All Services
            </Link>
            <div className="flex items-center gap-4 mt-4 mb-4">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                {service.title}
              </h1>
            </div>
            <p className="text-lg text-muted-foreground">{service.description}</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-6">What's Included</h2>
              <div className="space-y-3">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <CalendlyButton variant="cta" size="lg" />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Pricing</h2>
              {service.pricing.map((plan, planIndex) => (
                <div
                  key={plan.name}
                  className={`p-6 rounded-xl border ${
                    planIndex === service.pricing.length - 1
                      ? "bg-primary/5 border-primary/30"
                      : "bg-card border-border"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                      <p className="text-sm text-muted-foreground">{plan.description}</p>
                    </div>
                    <div className="text-2xl font-bold text-primary">{plan.price}</div>
                  </div>
                  <ul className="space-y-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-serif font-bold text-primary-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Schedule a free 30-minute diagnostic call to discuss how {service.title.toLowerCase()} can transform your business.
          </p>
          <CalendlyButton variant="hero" size="xl" />
        </div>
      </section>
    </Layout>
  );
}

function ServicesOverview() {
  return (
    <Layout>
      <section className="gradient-hero section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Consulting Services
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-2 mb-6">
              Strategic Solutions for
              <br />
              <span className="text-gradient">Sustainable Growth</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Comprehensive consulting services designed to transform your business, 
              optimize operations, and accelerate growth across all channels.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Link
                  to={`/services/${service.id}`}
                  className="block h-full p-6 bg-card rounded-xl shadow-card hover:shadow-elevated transition-all duration-300 border border-border hover:border-primary/30 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <span className="text-primary text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary section-padding">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
              Not Sure Which Service You Need?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Schedule a free 30-minute diagnostic call to discuss your business challenges and get personalized recommendations.
            </p>
            <CalendlyButton variant="hero" size="xl" />
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

export default function Services() {
  const { serviceId } = useParams();

  if (serviceId) {
    const service = services.find(s => s.id === serviceId);
    if (service) {
      return <ServiceDetail service={service} />;
    }
  }

  return <ServicesOverview />;
}

export { services };
