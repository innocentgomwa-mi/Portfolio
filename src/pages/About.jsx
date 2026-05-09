import { motion } from "framer-motion";
import { GraduationCap, Target, BookOpen, Briefcase } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: "easeOut" },
});

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      {/* Header */}
      <motion.div {...fadeUp(0)} className="mb-16">
        <span className="text-xs font-medium tracking-widest uppercase text-accent mb-3 block">About Me</span>
        <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-5">
          Turning data into <span className="text-primary">decisions</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
          I'm a final-year Information Systems student with a strong focus on data systems, 
          secure architecture, and business process analysis. I believe great technology 
          solves real human problems.
        </p>
      </motion.div>

      {/* Two columns */}
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <motion.div {...fadeUp(0.1)}>
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
            alt="Profile"
            className="rounded-3xl w-full aspect-square object-cover shadow-xl"
          />
        </motion.div>

        <motion.div {...fadeUp(0.2)} className="flex flex-col justify-center gap-6">
          {[
            {
              icon: GraduationCap,
              title: "Academic Background",
              desc: "Final-year BSc Information Systems student. Specializing in Database Systems, Systems Analysis & Design, and Information Security.",
            },
            {
              icon: Target,
              title: "Career Focus",
              desc: "Aspiring Data Analyst and Systems Analyst. Interested in turning complex data into actionable business intelligence.",
            },
            {
              icon: BookOpen,
              title: "Areas of Interest",
              desc: "Database modeling, business process analysis, data visualization, and cybersecurity fundamentals.",
            },
            {
              icon: Briefcase,
              title: "Professional Goals",
              desc: "To join an innovative organization where I can apply data-driven thinking to improve systems and decision-making at scale.",
            },
          ].map((item, i) => (
            <div key={i} className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Timeline */}
      <motion.div {...fadeUp(0.3)}>
        <h2 className="font-playfair text-2xl font-semibold mb-8">Education Timeline</h2>
        <div className="relative border-l-2 border-border pl-8 space-y-8">
          {[
            {
              year: "2024–2026",
              title: "BSc Information Systems — Final Year",
              place: "University of Malawi(UNIMA)",
              desc: "Specialization in Data Systems & Business Intelligence. Dean's Merit List.",
            },
            {
              year: "2020–2024",
              title: "BSc Information Systems — Years 1 & 2",
              place: "University of Malawi(UNIMA)",
              desc: "Core modules: Programming, Database Management, Systems Analysis, Networking.",
            },
            {
              year: "2019",
              title: "Malawi School Certificate of Education (MSCE)",
              place: "PIUS XLL MINOR SEMINARY",
              desc: "Mathematics, Biology, Bible knowledge — Distinction.",
            },
          ].map((item, i) => (
            <div key={i} className="relative">
              <div className="absolute -left-[2.6rem] top-1 w-4 h-4 rounded-full border-2 border-primary bg-background" />
              <span className="text-xs text-accent font-semibold tracking-wide">{item.year}</span>
              <h3 className="font-semibold mt-1">{item.title}</h3>
              <p className="text-xs text-primary/70 mb-1">{item.place}</p>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}