import { useEffect, useState, useRef, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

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
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Generate particles only for desktop/tablet — skip entirely on mobile
  const particleCount = isMobile ? 0 : isTablet ? 12 : 40;
  const particles = useMemo(() => generateParticles(particleCount), [particleCount]);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 2000], [0, isMobile ? 0 : -150]);
  const y2 = useTransform(scrollY, [0, 2000], [0, isMobile ? 0 : -300]);

  useEffect(() => {
    // Skip mouse tracking on mobile/tablet (no mouse)
    if (isMobile || isTablet) return;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isMobile, isTablet]);

  // ─── MOBILE: Minimal background — just solid color + subtle vignette ───
  if (isMobile) {
    return (
      <div
        ref={containerRef}
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-background"
      >
        {/* Simple static gradient instead of animated orbs */}
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            background:
              "radial-gradient(ellipse at 30% 20%, hsl(0 0% 92% / 0.6) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            background:
              "radial-gradient(ellipse at 30% 20%, hsl(0 0% 18% / 0.4) 0%, transparent 60%)",
          }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(to right, currentColor 1px, transparent 1px),
              linear-gradient(to bottom, currentColor 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Vignette */}
        <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_0_100px_rgba(0,0,0,0.4)] pointer-events-none" />
      </div>
    );
  }

  // ─── Tablet: Reduced orbs + fewer particles ───
  const orbSizeA = isTablet ? "400px" : "600px";
  const orbSizeB = isTablet ? "500px" : "800px";
  const orbBlurA = isTablet ? "60px" : "100px";
  const orbBlurB = isTablet ? "80px" : "120px";

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-background"
    >
      {/* ─── Light Mode Orbs ─── */}
      <motion.div
        className={`absolute rounded-full dark:hidden`}
        style={{
          width: orbSizeA, height: orbSizeA,
          filter: `blur(${orbBlurA})`,
          background: "radial-gradient(circle, hsl(0 0% 88% / 0.6) 0%, transparent 60%)",
        }}
        animate={
          isTablet
            ? {}
            : { x: `calc(${mousePos.x}vw - 50%)`, y: `calc(${mousePos.y}vh - 50%)` }
        }
        transition={{ type: "spring", stiffness: 10, damping: 20, mass: 1 }}
      />
      <motion.div
        className={`absolute rounded-full dark:hidden`}
        style={{
          width: orbSizeB, height: orbSizeB,
          filter: `blur(${orbBlurB})`,
          background: "radial-gradient(circle, hsl(0 0% 85% / 0.5) 0%, transparent 60%)",
        }}
        animate={
          isTablet
            ? {}
            : { x: `calc(${100 - mousePos.x}vw - 50%)`, y: `calc(${100 - mousePos.y}vh - 50%)` }
        }
        transition={{ type: "spring", stiffness: 5, damping: 30, mass: 2 }}
      />

      {/* ─── Dark Mode Orbs ─── */}
      <motion.div
        className={`absolute rounded-full hidden dark:block`}
        style={{
          width: orbSizeA, height: orbSizeA,
          filter: `blur(${orbBlurA})`,
          background: "radial-gradient(circle, hsl(0 0% 20% / 0.5) 0%, transparent 60%)",
        }}
        animate={
          isTablet
            ? {}
            : { x: `calc(${mousePos.x}vw - 50%)`, y: `calc(${mousePos.y}vh - 50%)` }
        }
        transition={{ type: "spring", stiffness: 10, damping: 20, mass: 1 }}
      />
      <motion.div
        className={`absolute rounded-full hidden dark:block`}
        style={{
          width: orbSizeB, height: orbSizeB,
          filter: `blur(${orbBlurB})`,
          background: "radial-gradient(circle, hsl(0 0% 15% / 0.4) 0%, transparent 60%)",
        }}
        animate={
          isTablet
            ? {}
            : { x: `calc(${100 - mousePos.x}vw - 50%)`, y: `calc(${100 - mousePos.y}vh - 50%)` }
        }
        transition={{ type: "spring", stiffness: 5, damping: 30, mass: 2 }}
      />

      {/* ─── Grid Overlay ─── */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* ─── Parallax Particles Layer 1 (Slow/Far) ─── */}
      {particles.length > 0 && (
        <motion.div className="absolute inset-0" style={{ y: y1 }}>
          {particles.slice(0, Math.ceil(particles.length / 2)).map((p) => (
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
      )}

      {/* ─── Parallax Particles Layer 2 (Fast/Near) ─── */}
      {particles.length > 0 && (
        <motion.div className="absolute inset-0" style={{ y: y2 }}>
          {particles.slice(Math.ceil(particles.length / 2)).map((p) => (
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
      )}

      {/* ─── Vignette ─── */}
      <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_0_150px_rgba(0,0,0,0.5)] pointer-events-none" />
    </div>
  );
};

export default PageBackground;
