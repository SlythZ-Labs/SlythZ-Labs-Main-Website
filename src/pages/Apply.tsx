import Layout from "@/components/layout/Layout";
import { useState, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Upload,
  Send,
  CheckCircle2,
  FileText,
  X,
  ArrowLeft,
  User,
  Mail,
  Phone,
  Linkedin,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import AnimatedSection from "@/components/ui/AnimatedSection";
import LogoMottoSection from "@/components/ui/LogoMottoSection";
import { motion } from "framer-motion";

const FORMSUBMIT_URL = "https://formsubmit.co/yeaminmahmudres@outlook.com";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const Apply = () => {
  const [searchParams] = useSearchParams();
  const positionFromUrl = searchParams.get("position") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    position: positionFromUrl,
    coverLetter: "",
  });
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [fileError, setFileError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileError("");

    if (!file) {
      setCvFile(null);
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setFileError("Please upload a PDF or Word document (.pdf, .doc, .docx)");
      setCvFile(null);
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setFileError("File size must be under 5MB");
      setCvFile(null);
      return;
    }

    setCvFile(file);
  };

  const removeFile = () => {
    setCvFile(null);
    setFileError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cvFile) {
      setFileError("Please upload your CV/Resume");
      return;
    }

    setIsSubmitting(true);

    try {
      const data = new FormData();
      data.append("Name", formData.name);
      data.append("Email", formData.email);
      data.append("Phone", formData.phone);
      data.append("LinkedIn", formData.linkedin || "Not provided");
      data.append("Position", formData.position || "General Application");
      data.append("Cover Letter", formData.coverLetter || "Not provided");
      data.append("attachment", cvFile);
      data.append("_subject", `New Job Application: ${formData.position || "General"} — ${formData.name}`);
      data.append("_captcha", "false");
      data.append("_template", "table");

      const response = await fetch(FORMSUBMIT_URL, {
        method: "POST",
        headers: {
          "Accept": "application/json"
        },
        body: data,
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        throw new Error("Submission failed");
      }
    } catch {
      alert("Something went wrong. Please try again or email us directly at slythz@outlook.com");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success state
  if (isSubmitted) {
    return (
      <Layout>
        <section className="pt-32 pb-20 min-h-[80vh] flex items-center">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
              className="max-w-xl mx-auto text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
                className="w-24 h-24 mx-auto mb-8 rounded-full bg-foreground/10 flex items-center justify-center"
              >
                <CheckCircle2 className="w-12 h-12 text-foreground" />
              </motion.div>
              <h1 className="font-display text-4xl font-bold mb-4">
                Application Submitted!
              </h1>
              <p className="text-foreground/60 text-lg mb-3">
                Thank you for applying
                {formData.position ? ` for ${formData.position}` : ""}.
              </p>
              <p className="text-foreground/50 mb-10">
                Our team will review your application and get back to you within
                5–7 business days.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild className="btn-hero">
                  <Link to="/">Go Home</Link>
                </Button>
                <Button asChild variant="outline" className="btn-hero-outline">
                  <Link to="/careers">View More Openings</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-[0.03]" />
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-foreground/[0.04] rounded-full blur-3xl"
          animate={{ x: [0, 25, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-72 h-72 bg-foreground/[0.03] rounded-full blur-3xl"
          animate={{ x: [0, -20, 0], y: [0, 25, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/careers"
              className="inline-flex items-center gap-2 text-foreground/50 hover:text-foreground transition-colors mb-6 group"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Careers
            </Link>
          </motion.div>

          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-foreground/50 font-semibold uppercase tracking-wider text-sm mb-4 block"
            >
              Apply Now
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="section-title mb-6"
            >
              Join the{" "}
              <span className="gradient-text text-glow">SlythZ Team</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="section-subtitle"
            >
              {positionFromUrl
                ? `You're applying for: ${positionFromUrl}`
                : "Fill out the form below and upload your CV to apply."}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-12 pb-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8 sm:gap-12">
            {/* Form Column */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                    <User size={20} />
                    Personal Information
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium mb-2"
                      >
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder=""
                        required
                        className="bg-card border-border"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium mb-2"
                      >
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder=""
                        required
                        className="bg-card border-border"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium mb-2"
                      >
                        Phone Number *
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder=""
                        required
                        className="bg-card border-border"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="linkedin"
                        className="block text-sm font-medium mb-2"
                      >
                        LinkedIn Profile
                      </label>
                      <Input
                        id="linkedin"
                        name="linkedin"
                        type="url"
                        value={formData.linkedin}
                        onChange={handleChange}
                        placeholder=""
                        className="bg-card border-border"
                      />
                    </div>
                  </div>
                </div>

                {/* Position */}
                <div>
                  <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                    <Briefcase size={20} />
                    Position
                  </h2>
                  <div>
                    <label
                      htmlFor="position"
                      className="block text-sm font-medium mb-2"
                    >
                      Position Applying For *
                    </label>
                    <Input
                      id="position"
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      placeholder=""
                      required
                      className="bg-card border-border"
                    />
                  </div>
                </div>

                {/* CV Upload */}
                <div>
                  <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                    <FileText size={20} />
                    Resume / CV *
                  </h2>

                  {!cvFile ? (
                    <motion.label
                      htmlFor="cv-upload"
                      className="flex flex-col items-center justify-center w-full h-44 border-2 border-dashed border-border rounded-2xl cursor-pointer bg-card/50 hover:bg-card hover:border-foreground/30 transition-all duration-300"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <Upload className="h-10 w-10 text-foreground/40 mb-3" />
                      <span className="text-foreground/70 font-medium mb-1">
                        Click to upload your CV
                      </span>
                      <span className="text-foreground/40 text-sm">
                        PDF, DOC, or DOCX (max 5MB)
                      </span>
                      <input
                        id="cv-upload"
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </motion.label>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-between p-4 bg-card border border-border rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-foreground/10 flex items-center justify-center">
                          <FileText className="h-6 w-6 text-foreground" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{cvFile.name}</p>
                          <p className="text-foreground/50 text-xs">
                            {(cvFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={removeFile}
                        className="p-2 hover:bg-foreground/10 rounded-lg transition-colors"
                        aria-label="Remove file"
                      >
                        <X className="h-5 w-5 text-foreground/60" />
                      </button>
                    </motion.div>
                  )}

                  {fileError && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-sm mt-2"
                    >
                      {fileError}
                    </motion.p>
                  )}
                </div>

                {/* Cover Letter */}
                <div>
                  <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                    <Mail size={20} />
                    Cover Letter
                  </h2>
                  <Textarea
                    id="coverLetter"
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleChange}
                    placeholder="Tell us why you'd be a great fit for this role... (optional)"
                    rows={6}
                    className="bg-card border-border"
                  />
                </div>

                {/* Submit Button */}
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    type="submit"
                    className="btn-hero w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <motion.div
                          className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        Submitting...
                      </span>
                    ) : (
                      <>
                        Submit Application
                        <Send className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </motion.div>
              </form>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="space-y-6"
            >
              {/* Tips Card */}
              <div className="glass-card animated-border">
                <h3 className="font-display font-bold text-lg mb-4">
                  Application Tips
                </h3>
                <ul className="space-y-3">
                  {[
                    "Keep your CV concise (1–2 pages)",
                    "Highlight relevant experience",
                    "Include links to your portfolio or GitHub",
                    "Tailor your cover letter to the role",
                    "Double-check your contact details",
                  ].map((tip, i) => (
                    <motion.li
                      key={tip}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.06 }}
                    >
                      <CheckCircle2 className="h-5 w-5 text-foreground flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/60 text-sm">{tip}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* What Happens Next */}
              <div className="glass-card animated-border">
                <h3 className="font-display font-bold text-lg mb-4">
                  What Happens Next?
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      step: "1",
                      title: "Application Review",
                      desc: "Our team reviews your application within 5–7 days.",
                    },
                    {
                      step: "2",
                      title: "Initial Screen",
                      desc: "A brief call to discuss your background and interests.",
                    },
                    {
                      step: "3",
                      title: "Technical Interview",
                      desc: "A deep-dive into your skills with the team.",
                    },
                    {
                      step: "4",
                      title: "Offer",
                      desc: "If it's a match, we'll extend an offer!",
                    },
                  ].map((item, i) => (
                    <motion.div
                      key={item.step}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.08 }}
                    >
                      <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center font-display font-bold text-sm flex-shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{item.title}</p>
                        <p className="text-foreground/50 text-sm">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Contact Card */}
              <div className="glass-card animated-border">
                <h3 className="font-display font-bold text-lg mb-3">
                  Questions?
                </h3>
                <p className="text-foreground/60 text-sm mb-4">
                  Reach out to our HR team for any questions about the
                  application process.
                </p>
                <div className="space-y-2">
                  <a
                    href="mailto:slythz@outlook.com"
                    className="flex items-center gap-2 text-sm text-foreground/60 hover:text-foreground transition-colors"
                  >
                    <Mail size={16} />
                    slythz@outlook.com
                  </a>
                  <a
                    href="tel:+8801405314238"
                    className="flex items-center gap-2 text-sm text-foreground/60 hover:text-foreground transition-colors"
                  >
                    <Phone size={16} />
                    +8801405314238
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Logo Motto */}
      <LogoMottoSection />
    </Layout>
  );
};

export default Apply;
