import { useEffect, useState, useRef, useMemo } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      setIsTablet(w >= 768 && w < 1024);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return { isMobile, isTablet };
};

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
  const { isMobile, isTablet } = useIsMobile();
  // Pointer position lives in motion values (not React state) so moving the
  // mouse never re-renders the 40 animated particles.
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const fastX = useSpring(mouseX, { stiffness: 40, damping: 30, mass: 1 });
  const fastY = useSpring(mouseY, { stiffness: 40, damping: 30, mass: 1 });
  const slowX = useSpring(mouseX, { stiffness: 20, damping: 40, mass: 2 });
  const slowY = useSpring(mouseY, { stiffness: 20, damping: 40, mass: 2 });
  const orbAx = useTransform(fastX, (v) => `calc(${v}vw - 50%)`);
  const orbAy = useTransform(fastY, (v) => `calc(${v}vh - 50%)`);
  const orbBx = useTransform(slowX, (v) => `calc(${100 - v}vw - 50%)`);
  const orbBy = useTransform(slowY, (v) => `calc(${100 - v}vh - 50%)`);
  const containerRef = useRef<HTMLDivElement>(null);

  const particleCount = isMobile ? 0 : isTablet ? 12 : 40;
  const particles = useMemo(() => generateParticles(particleCount), [particleCount]);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 2000], [0, isMobile ? 0 : -150]);
  const y2 = useTransform(scrollY, [0, 2000], [0, isMobile ? 0 : -300]);

  useEffect(() => {
    if (isMobile || isTablet) return;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isMobile, isTablet, mouseX, mouseY]);

  if (isMobile) {
    return (
      <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-background">
        <div className="absolute inset-0 dark:hidden" style={{ background: "radial-gradient(ellipse at 30% 20%, hsl(0 0% 92% / 0.6) 0%, transparent 60%)" }} />
        <div className="absolute inset-0 hidden dark:block" style={{ background: "radial-gradient(ellipse at 30% 20%, hsl(240 6% 4% / 0.8) 0%, transparent 60%)" }} />
        <div className="absolute inset-0 opacity-[0.02] grid-pattern" />
        <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_0_100px_rgba(0,0,0,0.4)] pointer-events-none" />
      </div>
    );
  }

  const orbSizeA = isTablet ? "400px" : "600px";
  const orbSizeB = isTablet ? "500px" : "800px";

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-background">
      
      {/* SVG Filter for Metaballs */}
      <svg className="hidden">
        <defs>
          <filter id="metaball">
            <feGaussianBlur in="SourceGraphic" stdDeviation="40" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 60 -30" result="metaball" />
            <feBlend in="SourceGraphic" in2="metaball" />
          </filter>
        </defs>
      </svg>

      {/* Metaball Container */}
      <div className="absolute inset-0" style={{ filter: "url(#metaball)" }}>
        {/* Light Mode Orbs */}
        <motion.div
          className="absolute rounded-full dark:hidden"
          style={{
            width: orbSizeA, height: orbSizeA,
            background: "radial-gradient(circle, hsl(343 85% 50% / 0.15) 0%, hsl(0 0% 80% / 0.8) 40%, transparent 70%)",
          
            ...(isTablet ? {} : { x: orbAx, y: orbAy }),
          }}
          
        />
        <motion.div
          className="absolute rounded-full dark:hidden"
          style={{
            width: orbSizeB, height: orbSizeB,
            background: "radial-gradient(circle, hsl(0 0% 70% / 0.8) 0%, transparent 70%)",
          
            ...(isTablet ? {} : { x: orbBx, y: orbBy }),
          }}
          
        />

        {/* Dark Mode Orbs */}
        <motion.div
          className="absolute rounded-full hidden dark:block"
          style={{
            width: orbSizeA, height: orbSizeA,
            background: "radial-gradient(circle, hsl(343 85% 50% / 0.25) 0%, hsl(240 10% 20% / 0.8) 40%, transparent 70%)",
          
            ...(isTablet ? {} : { x: orbAx, y: orbAy }),
          }}
          
        />
        <motion.div
          className="absolute rounded-full hidden dark:block"
          style={{
            width: orbSizeB, height: orbSizeB,
            background: "radial-gradient(circle, hsl(240 15% 15% / 0.9) 0%, transparent 70%)",
          
            ...(isTablet ? {} : { x: orbBx, y: orbBy }),
          }}
          
        />
      </div>

      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay grid-pattern" />

      {particles.length > 0 && (
        <motion.div className="absolute inset-0" style={{ y: y1 }}>
          {particles.slice(0, Math.ceil(particles.length / 2)).map((p) => (
            <motion.div
              key={`far-${p.id}`}
              className="absolute rounded-full bg-foreground"
              style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, opacity: p.opacity }}
              animate={{ y: ["0%", "-50%", "0%"], opacity: [p.opacity, p.opacity * 2, p.opacity], scale: [1, 1.5, 1] }}
              transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "linear" }}
            />
          ))}
        </motion.div>
      )}

      {particles.length > 0 && (
        <motion.div className="absolute inset-0" style={{ y: y2 }}>
          {particles.slice(Math.ceil(particles.length / 2)).map((p) => (
            <motion.div
              key={`near-${p.id}`}
              className="absolute rounded-full bg-foreground"
              style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size * 1.5, height: p.size * 1.5, opacity: p.opacity * 1.5 }}
              animate={{ y: ["0%", "-100%", "0%"], opacity: [p.opacity, p.opacity * 2.5, p.opacity] }}
              transition={{ duration: p.duration * 0.7, repeat: Infinity, delay: p.delay, ease: "linear" }}
            />
          ))}
        </motion.div>
      )}

      <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_0_150px_rgba(0,0,0,0.5)] pointer-events-none" />
    </div>
  );
};

export default PageBackground;
