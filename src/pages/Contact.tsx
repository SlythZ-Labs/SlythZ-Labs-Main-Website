import Layout from "@/components/layout/Layout";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import AnimatedSection from "@/components/ui/AnimatedSection";
import LogoMottoSection from "@/components/ui/LogoMottoSection";
import { motion } from "framer-motion";

const offices = [
  { city: "Dhaka", country: "Bangladesh", address: "98, Sukrabad, Dhanmondi Dhaka 1207", phone: "+880 1621-007192", email: "slythz@outlook.com" },
  { city: "Darwin", country: "Australia", address: "Rapid Creek, Northern Territory 0810", phone: "+61 456 733 897", email: "au@slythz.com" },
  { city: "New York", country: "USA", address: "350 Fifth Avenue, Suite 4800", phone: "+1 (212) 555-0123", email: "usa@slythz.com" },
  // { city: "London", country: "UK", address: "100 Liverpool Street, EC2M 2AT", phone: "+44 20 7123 4567", email: "uk@slythz.com" },
  // { city: "Dubai", country: "UAE", address: "DIFC, Gate Building, Level 15", phone: "+971 4 123 4567", email: "uae@slythz.com" },
  // { city: "Singapore", country: "Singapore", address: "1 Raffles Place, Tower One", phone: "+65 6123 4567", email: "sg@slythz.com" },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", company: "", phone: "", service: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/slythz@outlook.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
          _subject: `New Contact Form Submission from ${formData.name}`,
        }),
      });

      if (response.ok) {
        toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
        setFormData({ name: "", email: "", company: "", phone: "", service: "", message: "" });
      } else {
        toast({ title: "Failed to send", description: "Please try again later or email us directly.", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-[0.03]" />
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-foreground/[0.04] rounded-full blur-3xl"
          animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-72 h-72 bg-foreground/[0.03] rounded-full blur-3xl"
          animate={{ x: [0, -20, 0], y: [0, 20, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.span initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="text-foreground/50 font-semibold uppercase tracking-wider text-sm mb-4 block">Contact Us</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="section-title mb-6">
              Let's Build the <span className="gradient-text text-glow">Future Together</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="section-subtitle">
              Ready to transform your business? Get in touch with our team of experts for a free consultation.
            </motion.p>
          </div>
        </div>
      </section>


      {/* Form & Info */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <h2 className="font-display text-2xl font-bold mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">Full Name *</label>
                    <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="" required className="bg-card border-border" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">Email Address *</label>
                    <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="" required className="bg-card border-border" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium mb-2">Company Name</label>
                    <Input id="company" name="company" value={formData.company} onChange={handleChange} placeholder="" className="bg-card border-border" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">Phone Number</label>
                    <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="" className="bg-card border-border" />
                  </div>
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium mb-2">Service Interested In</label>
                  <select id="service" name="service" value={formData.service} onChange={handleChange} className="w-full min-h-[44px] h-10 px-3 rounded-lg bg-card border border-border text-foreground text-base">
                    <option value="">Select a service</option>
                    <option value="ai-ml">AI & Machine Learning</option>
                    <option value="web">Web Development</option>
                    <option value="mobile">Mobile Development</option>
                    <option value="cloud">Cloud Solutions</option>
                    <option value="analytics">Data Analytics</option>
                    <option value="security">Cybersecurity</option>
                    <option value="rnd">R&D Solutions</option>
                    <option value="quantum">Quantum Technology</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Your Message *</label>
                  <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Tell us about your project..." rows={6} required className="bg-card border-border" />
                </div>
                <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Button type="submit" className="btn-hero w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : (<>Send Message<Send className="ml-2 h-5 w-5" /></>)}
                  </Button>
                </motion.div>
              </form>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }}>
              <h2 className="font-display text-2xl font-bold mb-6">Get in Touch</h2>
              <div className="glass-card mb-8">
                <div className="space-y-4">
                  {[
                    { icon: Mail, label: "Email Us", value: "slythz@outlook.com", href: "mailto:slythz@outlook.com" },
                    { icon: Phone, label: "Call Us", value: "+8801405314238", href: "tel:+8801405314238" },
                    { icon: Clock, label: "Business Hours", value: "24/7 Global Support", href: "" },
                  ].map((item, i) => (
                    <motion.div key={item.label} className="flex items-center gap-4" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}>
                      <div className="icon-container w-12 h-12"><item.icon size={20} /></div>
                      <div>
                        <p className="text-sm text-foreground/50">{item.label}</p>
                        {item.href ? <a href={item.href} className="font-semibold hover:text-foreground/70 transition-colors">{item.value}</a> : <p className="font-semibold">{item.value}</p>}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <h3 className="font-display text-xl font-bold mb-4">Our Global Offices</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {offices.map((office, i) => (
                  <motion.div key={office.city} className="p-4 bg-card border border-border rounded-xl hover:border-foreground/20 transition-colors" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} whileHover={{ y: -4 }}>
                    <h4 className="font-display font-semibold mb-1">{office.city}</h4>
                    <p className="text-foreground/50 text-sm mb-2">{office.country}</p>
                    <p className="text-foreground/50 text-sm mb-1">{office.address}</p>
                    <p className="text-foreground/50 text-sm">{office.phone}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div className="mt-8 p-6 bg-foreground/5 border border-foreground/10 rounded-xl" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
                <h3 className="font-display font-bold mb-4">Why Partner With Us?</h3>
                <ul className="space-y-3">
                  {["Free initial consultation", "Dedicated project manager", "Transparent pricing", "24/7 support & maintenance", "Agile development methodology"].map((item, i) => (
                    <motion.li key={item} className="flex items-center gap-3" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.06 }}>
                      <CheckCircle2 className="h-5 w-5 text-foreground" />
                      <span className="text-foreground/60">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Logo Motto */}
      <LogoMottoSection />
    </Layout>
  );
};

export default Contact;
