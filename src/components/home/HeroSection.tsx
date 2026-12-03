import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import AgentStreams from "@/components/home/AgentStreams";

const stats = [
  { num: "50+", label: "Projects Delivered" },
  { num: "100%", label: "Client Satisfaction" },
  { num: "15+", label: "Tech Experts" },
  { num: "2+", label: "Years Building" },
];

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

/**
 * Always dark (near-black + crimson) in both themes: the `dark` class on the
 * section scopes the dark design tokens to the hero only.
 */
const HeroSection = () => {
  return (
    <section className="dark relative min-h-screen flex items-center justify-center overflow-hidden bg-background text-foreground">
      <AgentStreams className="absolute inset-0 z-[1] h-full w-full" />
      {/* keeps the text readable over the streams */}
      <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,hsl(240_6%_4%/0.85)_0%,hsl(240_6%_4%/0.4)_55%,transparent_80%)]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-20 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="section-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-5 sm:mb-6 leading-[1.08]"
          >
            We build the AI that takes the{" "}
            <span className="text-accent text-glow">busywork</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-10 px-2"
          >
            AI applications built around how your business really works, so you
            spend less, move faster and get more out of every hour.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          >
            <Button asChild className="btn-hero group">
              <Link to="/contact">
                Talk to us
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="btn-hero-outline">
              <a href="#how-it-works">See how it works</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 mt-12 sm:mt-20 pt-8 sm:pt-10 border-t border-border/50"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="stat-number">{stat.num}</div>
                <p className="text-muted-foreground font-medium text-xs sm:text-base">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-[3] pointer-events-none" />
    </section>
  );
};

export default HeroSection;
