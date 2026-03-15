import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const generateParticles = (count: number) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    duration: Math.random() * 20 + 20,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.5 + 0.1,
  }));
};

const PageBackground = () => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [particles] = useState(() => generateParticles(40));
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 2000], [0, -150]);
  const y2 = useTransform(scrollY, [0, 2000], [0, -300]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-background"
    >
      {/* ─── Light Mode Orbs (soft gray gradients) ─── */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-[100px] dark:hidden"
        animate={{
          x: `calc(${mousePos.x}vw - 50%)`,
          y: `calc(${mousePos.y}vh - 50%)`,
        }}
        transition={{ type: "spring", stiffness: 10, damping: 20, mass: 1 }}
        style={{
          background: "radial-gradient(circle, hsl(0 0% 88% / 0.6) 0%, transparent 60%)",
        }}
      />
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full blur-[120px] dark:hidden"
        animate={{
          x: `calc(${100 - mousePos.x}vw - 50%)`,
          y: `calc(${100 - mousePos.y}vh - 50%)`,
        }}
        transition={{ type: "spring", stiffness: 5, damping: 30, mass: 2 }}
        style={{
          background: "radial-gradient(circle, hsl(0 0% 85% / 0.5) 0%, transparent 60%)",
        }}
      />

      {/* ─── Dark Mode Orbs (subtle white/gray glows) ─── */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-[100px] hidden dark:block"
        animate={{
          x: `calc(${mousePos.x}vw - 50%)`,
          y: `calc(${mousePos.y}vh - 50%)`,
        }}
        transition={{ type: "spring", stiffness: 10, damping: 20, mass: 1 }}
        style={{
          background: "radial-gradient(circle, hsl(0 0% 20% / 0.5) 0%, transparent 60%)",
        }}
      />
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full blur-[120px] hidden dark:block"
        animate={{
          x: `calc(${100 - mousePos.x}vw - 50%)`,
          y: `calc(${100 - mousePos.y}vh - 50%)`,
        }}
        transition={{ type: "spring", stiffness: 5, damping: 30, mass: 2 }}
        style={{
          background: "radial-gradient(circle, hsl(0 0% 15% / 0.4) 0%, transparent 60%)",
        }}
      />

      {/* ─── Grid Overlay ─── */}
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px"
        }}
      />

      {/* ─── Parallax Particles Layer 1 (Slow/Far) ─── */}
      <motion.div className="absolute inset-0" style={{ y: y1 }}>
        {particles.slice(0, 20).map((p) => (
          <motion.div
            key={`far-${p.id}`}
            className="absolute rounded-full bg-foreground"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
            }}
            animate={{
              y: ["0%", "-50%", "0%"],
              opacity: [p.opacity, p.opacity * 2, p.opacity],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "linear",
            }}
          />
        ))}
      </motion.div>

      {/* ─── Parallax Particles Layer 2 (Fast/Near) ─── */}
      <motion.div className="absolute inset-0" style={{ y: y2 }}>
        {particles.slice(20, 40).map((p) => (
          <motion.div
            key={`near-${p.id}`}
            className="absolute rounded-full bg-foreground"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size * 1.5,
              height: p.size * 1.5,
              opacity: p.opacity * 1.5,
            }}
            animate={{
              y: ["0%", "-100%", "0%"],
              opacity: [p.opacity, p.opacity * 2.5, p.opacity],
            }}
            transition={{
              duration: p.duration * 0.7,
              repeat: Infinity,
              delay: p.delay,
              ease: "linear",
            }}
          />
        ))}
      </motion.div>

      {/* ─── Vignette ─── */}
      <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_0_150px_rgba(0,0,0,0.5)] pointer-events-none" />
    </div>
  );
};

export default PageBackground;
