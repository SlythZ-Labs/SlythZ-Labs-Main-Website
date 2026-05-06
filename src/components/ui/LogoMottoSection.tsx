import { motion } from "framer-motion";
import { useThemedLogo } from "@/hooks/useThemedLogo";

const LogoMottoSection = () => {
  const logo = useThemedLogo();
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card p-12 text-center max-w-2xl mx-auto relative"
        >
          {/* Glow ring behind logo */}
          <motion.div
            className="absolute left-1/2 top-12 -translate-x-1/2 w-44 h-44 rounded-full pointer-events-none"
            animate={{
              boxShadow: [
                "0 0 20px 5px rgba(128,128,128,0.05)",
                "0 0 40px 15px rgba(128,128,128,0.12)",
                "0 0 20px 5px rgba(128,128,128,0.05)",
              ],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.img
            src={logo}
            alt="SlythZ Logo"
            className="w-40 h-40 mx-auto mb-6 relative z-10"
            animate={{ y: [0, -10, 0], rotate: [0, 2, -2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.h2
            className="font-display text-3xl font-bold mb-4 text-glow"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Know and Visualize the Future
          </motion.h2>
          <motion.p
            className="text-foreground/60"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            Our motto drives everything we do – helping you see and build
            tomorrow's possibilities today.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default LogoMottoSection;
