import { motion, useMotionValue, useSpring } from "framer-motion";
import React, { useRef, ReactNode } from "react";

interface MagneticProps {
  children: ReactNode;
  range?: number;
}

const Magnetic = ({ children, range = 30 }: MagneticProps) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Premium spring tuning for fluid physics
  const springConfig = { damping: 20, stiffness: 120, mass: 0.5 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    
    // Check if device supports hover (desktop)
    if (window.matchMedia("(hover: hover)").matches) {
      x.set(middleX * (range / 100));
      y.set(middleY * (range / 100));
    }
  };
  
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: xSpring, y: ySpring }}
      className="inline-block relative"
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;
