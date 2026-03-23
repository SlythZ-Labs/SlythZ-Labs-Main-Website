import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const letterVariants: Variants = {
  hidden: { opacity: 0, y: 50, rotateX: -90 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.6, delay: 0.1 + i * 0.04, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const HeroSection = () => {
  const line1 = "Know and";
  const highlight = "Visualize";
  const line2 = "the Future";

  const sectionRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? -40 : -120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95]);

  // Responsive orb sizes
  const orbLg = isMobile ? "300px" : "900px";
  const orbMd = isMobile ? "250px" : "700px";
  const orbSm = isMobile ? "200px" : "500px";
  const blurLg = isMobile ? "60px" : "120px";
  const blurMd = isMobile ? "50px" : "100px";
  const blurSm = isMobile ? "40px" : "80px";

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Pure B&W Animated Background — no image */}
      <div className="absolute inset-0 z-0 bg-background" />

      {/* Animated gradient mesh — light mode */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none dark:hidden">
        <motion.div
          className="absolute rounded-full"
          style={{
            width: orbLg, height: orbLg,
            filter: `blur(${blurLg})`,
            background: "radial-gradient(circle, hsl(0 0% 85% / 0.5) 0%, transparent 70%)",
            top: "-20%",
            left: "-15%",
          }}
          animate={isMobile ? {} : { x: [0, 100, 0], y: [0, 80, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: orbMd, height: orbMd,
            filter: `blur(${blurMd})`,
            background: "radial-gradient(circle, hsl(0 0% 80% / 0.4) 0%, transparent 70%)",
            top: "20%",
            right: "-10%",
          }}
          animate={isMobile ? {} : { x: [0, -80, 0], y: [0, -60, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: orbSm, height: orbSm,
            filter: `blur(${blurSm})`,
            background: "radial-gradient(circle, hsl(0 0% 75% / 0.35) 0%, transparent 70%)",
            bottom: "0%",
            left: "30%",
          }}
          animate={isMobile ? {} : { x: [0, 60, -40, 0], y: [0, -70, 30, 0], scale: [1, 1.25, 0.95, 1] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Dark mode orbs */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none hidden dark:block">
        <motion.div
          className="absolute rounded-full"
          style={{
            width: orbLg, height: orbLg,
            filter: `blur(${blurLg})`,
            background: "radial-gradient(circle, hsl(0 0% 15% / 0.6) 0%, transparent 70%)",
            top: "-20%",
            left: "-15%",
          }}
          animate={isMobile ? {} : { x: [0, 100, 0], y: [0, 80, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: orbMd, height: orbMd,
            filter: `blur(${blurMd})`,
            background: "radial-gradient(circle, hsl(0 0% 20% / 0.5) 0%, transparent 70%)",
            top: "20%",
            right: "-10%",
          }}
          animate={isMobile ? {} : { x: [0, -80, 0], y: [0, -60, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: orbSm, height: orbSm,
            filter: `blur(${blurSm})`,
            background: "radial-gradient(circle, hsl(0 0% 18% / 0.4) 0%, transparent 70%)",
            bottom: "0%",
            left: "30%",
          }}
          animate={isMobile ? {} : { x: [0, 60, -40, 0], y: [0, -70, 30, 0], scale: [1, 1.25, 0.95, 1] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-[0.04] z-[2]" />

      {/* Noise Overlay for texture */}
      <div className="absolute inset-0 z-[2] noise-overlay pointer-events-none" />

      {/* Content — scroll-linked parallax */}
      <motion.div
        className="container mx-auto px-4 sm:px-6 relative z-20 pt-20"
        style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-foreground/5 border border-foreground/10 rounded-full mb-6 sm:mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-foreground animate-pulse" />
            <span className="text-xs sm:text-sm font-medium text-foreground">
              AI-Powered Solutions
            </span>
          </motion.div>

          {/* Main Heading - Letter by letter animation */}
          <h1 className="section-title text-3xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 sm:mb-6" style={{ perspective: "600px" }}>
            <span className="inline-block">
              {line1.split("").map((char, i) => (
                <motion.span
                  key={`l1-${i}`}
                  custom={i}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  className="inline-block"
                  style={{ whiteSpace: char === " " ? "pre" : undefined }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </span>{" "}
            <span className="inline-block gradient-text">
              {highlight.split("").map((char, i) => (
                <motion.span
                  key={`hl-${i}`}
                  custom={i + line1.length}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <br />
            <span className="inline-block">
              {line2.split("").map((char, i) => (
                <motion.span
                  key={`l2-${i}`}
                  custom={i + line1.length + highlight.length}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  className="inline-block"
                  style={{ whiteSpace: char === " " ? "pre" : undefined }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-10 px-2"
          >
            We transform businesses through cutting-edge technology solutions.
            From AI and machine learning to cloud infrastructure, we build the
            digital future you envision.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          >
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
              <Button asChild className="btn-hero group">
                <Link to="/contact">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
              <Button asChild variant="outline" className="btn-hero-outline">
                <Link to="/about">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Our Story
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 mt-12 sm:mt-20 pt-8 sm:pt-10 border-t border-border/50"
          >
            {[
              { num: "50+", label: "Projects Delivered" },
              { num: "100%", label: "Client Satisfaction" },
              { num: "15+", label: "Tech Experts" },
              { num: "2+", label: "Years Building" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="stat-card group"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 1.3 + i * 0.15,
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                }}
                whileHover={{ scale: 1.08, y: -4 }}
              >
                <div className="stat-number">{stat.num}</div>
                <p className="text-muted-foreground font-medium text-xs sm:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
};

export default HeroSection;