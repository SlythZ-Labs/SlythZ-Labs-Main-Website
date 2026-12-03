import { Link } from "react-router-dom";
import { Brain, Bot, BarChart3, Plug, Code2, ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import TiltCard from "@/components/ui/TiltCard";
import { motion, type Variants } from "framer-motion";

const services = [
  { icon: Brain, title: "Custom AI Applications", description: "A tool built for one job in your business, like sorting incoming invoices or drafting replies to customer emails.", link: "/services#ai-ml" },
  { icon: Bot, title: "AI Agents & Automation", description: "Agents that read a request, check your systems and finish the task.", link: "/services#ai-ml" },
  { icon: BarChart3, title: "Data & Analytics", description: "Dashboards that answer \"what is late, what is selling, what is costing us\" without someone rebuilding a spreadsheet every week.", link: "/services#analytics" },
  { icon: Plug, title: "AI Integration", description: "Add AI to the software you already run, like your CRM, ERP or support inbox, without replacing it.", link: "/services#ai-ml" },
  { icon: Code2, title: "Software & Web Development", description: "Web apps, internal tools and APIs, built by the same team that builds the AI.", link: "/services#web-dev" },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      delay: i * 0.12,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

const ServicesSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-foreground/[0.02] rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-foreground/[0.02] rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-12 sm:mb-16">
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              whileInView={{ opacity: 1, letterSpacing: "0.2em" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-muted-foreground font-semibold uppercase text-sm mb-4 block"
            >
              What We Build
            </motion.span>
            <h2 className="section-title">AI that does the work</h2>
            <p className="section-subtitle mx-auto">
              AI applications and the software around them, built to cut your costs
              and save your team time.
            </p>
          </div>
        </AnimatedSection>

        <div className="flex flex-wrap justify-center gap-5 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)]"
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -12 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <TiltCard className="h-full">
                <Link to={service.link} className="service-card animated-border group block h-full">
                  <motion.div
                    className="icon-container mb-6"
                    whileHover={{ rotate: [0, -10, 10, -5, 0], scale: 1.15 }}
                    transition={{ duration: 0.5, type: "spring", stiffness: 300 }}
                  >
                    <service.icon size={28} />
                  </motion.div>
                  <h3 className="font-display text-xl font-bold mb-3 group-hover:text-foreground transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center text-foreground font-medium text-sm">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
                  </span>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <AnimatedSection delay={0.3}>
          <div className="text-center mt-16">
            <motion.div whileHover={{ x: 8 }} className="inline-block">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-lg font-semibold text-foreground hover:gap-4 transition-all duration-300"
              >
                View All Services
                <ArrowRight className="h-5 w-5" />
              </Link>
            </motion.div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ServicesSection;
