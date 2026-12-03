import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { motion } from "framer-motion";

import novatechLogo from "@/assets/logos/novatech.png";
import arclineLogo from "@/assets/logos/arcline.png";
import quantumleapLogo from "@/assets/logos/quantumleap.png";
import brightpathLogo from "@/assets/logos/brightpath.png";
import veloraLogo from "@/assets/logos/velora.png";
import nexoraLogo from "@/assets/logos/nexora.png";

const companies = [
  { name: "NovaTech", logo: novatechLogo },
  { name: "ArcLine Systems", logo: arclineLogo },
  { name: "Quantum Leap Co.", logo: quantumleapLogo },
  { name: "BrightPath AI", logo: brightpathLogo },
  { name: "Velora Digital", logo: veloraLogo },
  { name: "Nexora Labs", logo: nexoraLogo },
];

/**
 * Public URL of the company profile PDF (e.g. put the file in /public and use
 * "/slythz-company-profile.pdf"). While empty, the "Download Company Profile"
 * button is hidden instead of linking nowhere.
 */
const COMPANY_PROFILE_URL = "";

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-foreground/[0.03] via-background to-foreground/[0.02]" />
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-foreground/[0.04] rounded-full blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-foreground/[0.03] rounded-full blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              className="section-title mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, type: "spring", stiffness: 150 }}
            >
              Ready to <span className="gradient-text text-glow">Transform</span> Your Business?
            </motion.h2>
            <p className="section-subtitle mx-auto mb-10">
              Let's discuss how our technology solutions can help you achieve your
              goals. Schedule a free consultation with our experts today.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Button asChild className="btn-hero group">
                  <Link to="/contact">
                    Schedule a Call
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </motion.div>
              {COMPANY_PROFILE_URL && (
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                  <Button asChild variant="outline" className="btn-hero-outline">
                    <a href={COMPANY_PROFILE_URL} download>
                      <Download className="mr-2 h-5 w-5" />
                      Download Company Profile
                    </a>
                  </Button>
                </motion.div>
              )}
            </motion.div>

          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CTASection;
