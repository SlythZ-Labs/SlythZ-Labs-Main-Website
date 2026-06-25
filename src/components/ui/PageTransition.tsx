import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import { ReactNode, useEffect, useState } from "react";

interface PageTransitionProps {
  children: ReactNode;
}

const wipeVariants = {
  initial: { scaleX: 1, originX: 0 },
  animate: { 
    scaleX: 0, 
    originX: 1,
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] } 
  },
  exit: { 
    scaleX: 1, 
    originX: 0,
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] } 
  }
};

const PageTransition = ({ children }: PageTransitionProps) => {
  const location = useLocation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  if (!mounted) return <>{children}</>;

  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} className="w-full flex-grow flex flex-col min-h-[calc(100vh-100px)] relative">
        <motion.div
          className="fixed inset-0 z-[100] bg-foreground dark:bg-background pointer-events-none"
          initial="initial"
          animate="animate"
          exit="exit"
          variants={wipeVariants}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="w-full flex-grow flex flex-col"
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PageTransition;
