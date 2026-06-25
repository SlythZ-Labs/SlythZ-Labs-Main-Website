import { Link } from "react-router-dom";
import {
  Brain, Globe, Smartphone, Cloud, BarChart3, Shield, ArrowRight, Microscope, Atom,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import TiltCard from "@/components/ui/TiltCard";
import { motion, type Variants } from "framer-motion";

const services = [
  { icon: Brain, title: "AI & Machine Learning", description: "Leverage intelligent automation, predictive analytics, and custom AI models to transform your business operations.", link: "/services#ai-ml" },
  { icon: Globe, title: "Web Development", description: "Build scalable, high-performance web applications with modern frameworks and cutting-edge technologies.", link: "/services#web-dev" },
  { icon: Smartphone, title: "Mobile Development", description: "Create native and cross-platform mobile experiences that engage users and drive business growth.", link: "/services#mobile-dev" },
  { icon: Cloud, title: "Cloud Solutions", description: "Migrate, optimize, and scale your infrastructure with AWS, Azure, and Google Cloud expertise.", link: "/services#cloud" },
  { icon: BarChart3, title: "Data Analytics", description: "Turn raw data into actionable insights with advanced analytics, visualization, and business intelligence.", link: "/services#analytics" },
  { icon: Shield, title: "Cybersecurity", description: "Protect your digital assets with comprehensive security audits, penetration testing, and compliance solutions.", link: "/services#security" },
  { icon: Microscope, title: "R&D Solutions", description: "Accelerate innovation with our research & development partnerships, from concept validation to breakthrough prototyping.", link: "/services#rnd" },
  { icon: Atom, title: "Quantum Technology", description: "Pioneer the next frontier with quantum computing, quantum-safe cryptography, and quantum simulation solutions.", link: "/services#quantum" },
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
              What We Do
            </motion.span>
            <h2 className="section-title">Our Core Services</h2>
            <p className="section-subtitle mx-auto">
              End-to-end technology solutions designed to accelerate your digital
              transformation journey.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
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
