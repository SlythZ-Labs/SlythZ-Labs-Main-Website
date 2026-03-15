import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "fade-up" | "fade-left" | "fade-right" | "scale-up";
}

const AnimatedSection = ({ children, className = "", delay = 0, variant = "fade-up" }: AnimatedSectionProps) => {
  const getVariants = () => {
    switch (variant) {
      case "fade-left":
        return { initial: { opacity: 0, x: -40 }, animate: { opacity: 1, x: 0 } };
      case "fade-right":
        return { initial: { opacity: 0, x: 40 }, animate: { opacity: 1, x: 0 } };
      case "scale-up":
        return { initial: { opacity: 0, scale: 0.9, y: 20 }, animate: { opacity: 1, scale: 1, y: 0 } };
      case "fade-up":
      default:
        return { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 } };
    }
  };

  const { initial, animate } = getVariants();

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;
