import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, Facebook, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { useThemedLogo } from "@/hooks/useThemedLogo";

const Footer = () => {
  const logo = useThemedLogo();
  const currentYear = new Date().getFullYear();

  const services = [
    { name: "AI & Machine Learning", path: "/services#ai-ml" },
    { name: "Web Development", path: "/services#web-dev" },
    { name: "Mobile Development", path: "/services#mobile-dev" },
    { name: "Cloud Solutions", path: "/services#cloud" },
    { name: "Data Analytics", path: "/services#analytics" },
    { name: "R&D Solutions", path: "/services#rnd" },
    { name: "Quantum Technology", path: "/services#quantum" },
  ];

  const industries = [
    { name: "Fintech", path: "/industries#fintech" },
    { name: "Healthcare", path: "/industries#healthcare" },
    { name: "E-commerce", path: "/industries#ecommerce" },
    { name: "EdTech", path: "/industries#edtech" },
    { name: "Startups", path: "/industries#startups" },
    { name: "R&D Labs", path: "/industries#rnd" },
    { name: "Quantum Computing", path: "/industries#quantum" },
  ];

  const company = [
    { name: "About Us", path: "/about" },
    { name: "Careers", path: "/careers" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="bg-card border-t border-border">
      {/* Newsletter Section */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-12">
          <motion.div
            className="flex flex-col md:flex-row items-center justify-between gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h3 className="font-display text-2xl font-bold mb-2">
                Stay Ahead of the Future
              </h3>
              <p className="text-muted-foreground">
                Subscribe to get the latest insights on technology and innovation.
              </p>
            </div>
            <div className="flex w-full md:w-auto gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-background border-border w-full md:w-72"
              />
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Button className="btn-hero whitespace-nowrap">
                  Subscribe
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img src={logo} alt="SlythZ Logo" className="h-12 w-auto" />
              <span className="font-display text-2xl font-bold tracking-wider">
                SLYTHZ LABS
              </span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm leading-relaxed">
              Know and visualize the future. We transform businesses through
              cutting-edge technology solutions that drive innovation and growth.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Twitter,  label: "X (Twitter)", href: "https://x.com/slythzlabs" },
                { icon: Facebook, label: "Facebook",    href: "https://www.facebook.com/profile.php?id=61574437486274" },
                { icon: Linkedin, label: "LinkedIn",    href: "https://www.linkedin.com/company/slythzlabs" },
                { icon: Github,   label: "GitHub",      href: "https://github.com/SlythZ-Labs" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Services Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Industries</h4>
            <ul className="space-y-3">
              {industries.map((industry) => (
                <li key={industry.path}>
                  <Link
                    to={industry.path}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {industry.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground">
                  Global Offices:<br />
                  USA • Australia • Bangladesh
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary flex-shrink-0" />
                <a
                  href="mailto:slythz@outlook.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  slythz@outlook.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary flex-shrink-0" />
                <a
                  href="tel:+8801405314238"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  +8801405314238
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © {currentYear} SlythZ LABS. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link
                to="/privacy"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
