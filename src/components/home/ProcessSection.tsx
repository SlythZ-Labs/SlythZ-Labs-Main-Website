import { Lightbulb, Users, Code2, Rocket } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  { number: "01", icon: Lightbulb, title: "Discovery & Strategy", description: "We start with a comprehensive audit of your needs, leveraging AI-powered insights to create a strategic blueprint for success." },
  { number: "02", icon: Users, title: "Team Assembly", description: "We match you with the perfect hybrid team of experts, combining our talent with your vision for maximum impact." },
  { number: "03", icon: Code2, title: "Agile Development", description: "Build with confidence using modern methodologies, automated testing, and continuous integration for quality at speed." },
  { number: "04", icon: Rocket, title: "Launch & Scale", description: "Deploy with zero downtime, then scale effortlessly with ongoing support, monitoring, and optimization." },
];

const ProcessSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "center center"]
  });
  
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-[0.03]" />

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
              Our Process
            </motion.span>
            <h2 className="section-title">How We Work</h2>
            <p className="section-subtitle mx-auto">
              A proven 4-step methodology that transforms ideas into
              enterprise-grade solutions.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 relative">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="relative group z-10"
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40, y: 30 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.18,
                type: "spring",
                stiffness: 150,
                damping: 18,
              }}
              whileHover={{ y: -8 }}
            >
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-[50%] w-full h-[2px] z-[-1] pointer-events-none">
                  <svg width="100%" height="20" style={{ overflow: "visible" }}>
                    <motion.path
                      d="M 0 0 C 100 0, 150 20, 300 0" // Slight organic wave to the connecting line
                      stroke="hsl(343 85% 50% / 0.5)"
                      strokeWidth="2"
                      fill="none"
                      style={{ pathLength }}
                      strokeDasharray="4 4"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>
              )}

              <div className="relative bg-card border border-border rounded-2xl p-8 hover:border-foreground/20 transition-all duration-300 animated-border">
                <motion.div
                  className="absolute -top-4 left-8 px-4 py-1 bg-foreground text-background font-display font-bold text-sm rounded-full"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.18, type: "spring", stiffness: 300 }}
                >
                  {step.number}
                </motion.div>
                <motion.div
                  className="icon-container mb-6"
                  whileHover={{ rotate: [0, -15, 15, 0], scale: 1.1 }}
                  transition={{ duration: 0.5, type: "spring", stiffness: 300 }}
                >
                  <step.icon size={28} />
                </motion.div>
                <h3 className="font-display text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
