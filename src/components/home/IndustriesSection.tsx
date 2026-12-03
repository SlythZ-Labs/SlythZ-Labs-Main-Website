import { Link } from "react-router-dom";
import { Building2, ShoppingCart, Stethoscope, GraduationCap, Radio, Rocket, ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { motion } from "framer-motion";

const industries = [
  { icon: Building2, id: "fintech", title: "Fintech", description: "Secure payment systems, digital wallets, and blockchain solutions." },
  { icon: ShoppingCart, id: "ecommerce", title: "E-commerce", description: "Omnichannel platforms and inventory management systems." },
  { icon: Stethoscope, id: "healthcare", title: "Healthcare", description: "HIPAA-compliant portals and telehealth solutions." },
  { icon: GraduationCap, id: "edtech", title: "EdTech", description: "Learning management systems and interactive platforms." },
  { icon: Radio, id: "telecom", title: "Telecom", description: "Scalable applications for millions of users." },
  { icon: Rocket, id: "startups", title: "Startups", description: "MVP development and rapid scaling strategies." },
];

const IndustriesSection = () => {
  return (
    <section className="py-24 bg-card/50 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-foreground/[0.02] rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              whileInView={{ opacity: 1, letterSpacing: "0.2em" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-muted-foreground font-semibold uppercase text-sm mb-4 block"
            >
              Industries
            </motion.span>
            <h2 className="section-title">Sectors We Serve</h2>
            <p className="section-subtitle mx-auto">
              Deep domain expertise across diverse industries enables us to
              deliver solutions that truly understand your business.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 40, scale: 0.85 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                type: "spring",
                stiffness: 200,
                damping: 18,
              }}
              whileHover={{ y: -10, scale: 1.05 }}
            >
              <Link
                to={`/industries#${industry.id}`}
                className="group p-6 bg-background rounded-2xl border border-border hover:border-foreground/20 transition-all duration-300 text-center block"
              >
                <motion.div
                  className="w-16 h-16 mx-auto rounded-xl bg-foreground/5 flex items-center justify-center mb-4 group-hover:bg-foreground group-hover:text-background transition-all duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <industry.icon size={28} />
                </motion.div>
                <h3 className="font-display font-semibold mb-2">{industry.title}</h3>
                <p className="text-muted-foreground text-sm">{industry.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <AnimatedSection delay={0.3}>
          <div className="text-center mt-16">
            <motion.div whileHover={{ x: 8 }} className="inline-block">
              <Link
                to="/industries"
                className="inline-flex items-center gap-2 text-lg font-semibold text-foreground hover:gap-4 transition-all duration-300"
              >
                Explore All Industries
                <ArrowRight className="h-5 w-5" />
              </Link>
            </motion.div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default IndustriesSection;
