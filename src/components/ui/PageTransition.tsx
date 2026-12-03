import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { ReactNode, Suspense, useEffect, useRef } from "react";
import { Loader2 } from "lucide-react";

interface PageTransitionProps {
  children: ReactNode;
}

type Ease = [number, number, number, number];
const WIPE_EASE: Ease = [0.76, 0, 0.24, 1];
const CONTENT_EASE: Ease = [0.22, 1, 0.36, 1];

const wipeVariants = {
  initial: { scaleX: 1, originX: 0 },
  animate: {
    scaleX: 0,
    originX: 1,
    transition: { duration: 0.45, ease: WIPE_EASE },
  },
  exit: {
    scaleX: 1,
    originX: 0,
    transition: { duration: 0.45, ease: WIPE_EASE },
  },
};

/**
 * Scroll to `#hash` (waiting for the element to exist, e.g. while a lazy page
 * chunk is still loading) or to the top when there is no hash.
 */
const scrollToHash = (hash: string, tries = 0) => {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    /* keep raw id */
  }
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (tries < 60) {
    window.setTimeout(() => scrollToHash(hash, tries + 1), 50);
  }
};

const PageFallback = () => (
  <div className="flex items-center justify-center min-h-[60vh]" role="status" aria-label="Loading page">
    <Loader2 className="w-8 h-8 animate-spin text-foreground/40" />
  </div>
);

const PageTransition = ({ children }: PageTransitionProps) => {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const latest = useRef(location);
  latest.current = location;
  const previousPath = useRef<string | null>(null);

  // Same-page hash changes (and the very first load with a #hash) are handled
  // here; route changes are handled once the exit animation has finished.
  useEffect(() => {
    const first = previousPath.current === null;
    const samePage = previousPath.current === location.pathname;
    previousPath.current = location.pathname;
    if ((first && location.hash) || (samePage && location.hash)) {
      scrollToHash(location.hash);
    }
  }, [location.pathname, location.hash]);

  const handleExitComplete = () => scrollToHash(latest.current.hash);

  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={handleExitComplete}>
      <motion.div
        key={location.pathname}
        className="w-full flex-grow flex flex-col min-h-[calc(100vh-100px)] relative"
        initial={reduceMotion ? { opacity: 0 } : undefined}
        animate={reduceMotion ? { opacity: 1 } : undefined}
        exit={reduceMotion ? { opacity: 0 } : undefined}
        transition={reduceMotion ? { duration: 0.15 } : undefined}
      >
        {!reduceMotion && (
          <motion.div
            className="fixed inset-0 z-[100] bg-foreground dark:bg-background pointer-events-none"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={wipeVariants}
          />
        )}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.25, ease: CONTENT_EASE }}
          className="w-full flex-grow flex flex-col"
        >
          <Suspense fallback={<PageFallback />}>{children}</Suspense>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PageTransition;
