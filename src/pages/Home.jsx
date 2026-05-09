import { Link } from "react-router-dom";
import { ArrowRight, Download, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import ProjectSection from "@/components/home/ProjectSection";
import SkillsSection from "@/components/home/SkillsSection";
import ContactSection from "@/components/home/ContactSection";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

export default function Home() {
  return (
    <div className="relative">
      {/* ── HERO ───────────────────────────────────────────── */}
      <div className="relative min-h-[calc(100vh-4rem)] flex flex-col">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -right-40 w-[400px] h-[400px] bg-accent/8 rounded-full blur-3xl" />
        </div>

        <section className="relative flex-1 flex items-center justify-center px-6 py-24">
          <div className="max-w-3xl w-full text-center">
            <motion.div {...fadeUp(0.1)}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium tracking-widest uppercase mb-6">
                Information Systems · Final Year
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.2)}
              className="font-playfair text-5xl md:text-7xl font-bold leading-tight mb-6"
            >
              Hi, I'm{" "}
              <span className="relative inline-block">
                INNOCENT FRANK GOMWA
                <span className="absolute -bottom-1 left-0 right-0 h-1 bg-accent rounded-full" />
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.3)}
              className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-4 font-inter leading-relaxed"
            >
              Information Systems Student · Data Systems Specialist · Systems Designer
            </motion.p>

            <motion.p
              {...fadeUp(0.4)}
              className="text-base text-muted-foreground max-w-lg mx-auto mb-10 font-inter"
            >
              I build data-driven systems and web applications that solve real-world problems.
              Passionate about database design, analytics, and secure system architecture.
            </motion.p>

            <motion.div
              {...fadeUp(0.5)}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button asChild size="lg" className="rounded-full px-8 gap-2 bg-primary hover:bg-primary/90">
                <a href="#projects">
                  View Projects <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full px-8 gap-2 border-border hover:border-primary"
              >
                <a href="/cv.pdf" download>
                  <Download className="w-4 h-4" /> Download CV
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="rounded-full px-8 gap-2 text-muted-foreground"
              >
                <a href="#contact">
                  <Mail className="w-4 h-4" /> Contact Me
                </a>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Stats strip */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="relative px-6 pb-16"
        >
          <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "6+", label: "Projects Built" },
              { value: "3", label: "Years Studying" },
              { value: "12+", label: "Technologies" },
              { value: "4", label: "Certifications" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-2xl p-5 text-center hover:border-primary/30 transition-colors"
              >
                <p className="font-playfair text-3xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Scroll hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground/50 animate-bounce">
          <ChevronDown className="w-5 h-5" />
        </div>
      </div>

      {/* ── PROJECTS ──────────────────────────────────────── */}
      <div id="projects">
        <ProjectSection />
      </div>

      {/* ── SKILLS & CERTS ────────────────────────────────── */}
      <div id="skills">
        <SkillsSection />
      </div>

      {/* ── CONTACT ───────────────────────────────────────── */}
      <div id="contact">
        <ContactSection />
      </div>
    </div>
  );
}