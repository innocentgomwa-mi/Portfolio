import { motion } from "framer-motion";
import {
  Code2, Database, Shield, BarChart3, Layers, Globe,
  Award, CheckCircle2
} from "lucide-react";

const techSkills = [
  { icon: "JS", label: "JavaScript", color: "bg-yellow-400/15 text-yellow-700 dark:text-yellow-400 border-yellow-400/30" },
  { icon: "PY", label: "Python", color: "bg-blue-400/15 text-blue-700 dark:text-blue-400 border-blue-400/30" },
  { icon: "SQL", label: "SQL", color: "bg-orange-400/15 text-orange-700 dark:text-orange-400 border-orange-400/30" },
  { icon: "BI", label: "Power BI", color: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border-yellow-500/30" },
  { icon: "RX", label: "React", color: "bg-cyan-400/15 text-cyan-700 dark:text-cyan-400 border-cyan-400/30" },
  { icon: "PG", label: "PostgreSQL", color: "bg-indigo-400/15 text-indigo-700 dark:text-indigo-400 border-indigo-400/30" },
  { icon: "LX", label: "Linux", color: "bg-neutral-400/15 text-neutral-700 dark:text-neutral-300 border-neutral-400/30" },
  { icon: "RSA", label: "Cryptography", color: "bg-red-400/15 text-red-700 dark:text-red-400 border-red-400/30" },
  { icon: "ND", label: "Node.js", color: "bg-green-400/15 text-green-700 dark:text-green-400 border-green-400/30" },
  { icon: "GH", label: "Git / GitHub", color: "bg-purple-400/15 text-purple-700 dark:text-purple-400 border-purple-400/30" },
  { icon: "UML", label: "UML / BPMN", color: "bg-pink-400/15 text-pink-700 dark:text-pink-400 border-pink-400/30" },
  { icon: "XL", label: "Excel / BI Tools", color: "bg-teal-400/15 text-teal-700 dark:text-teal-400 border-teal-400/30" },
];

const categories = [
  {
    icon: Code2,
    label: "Programming",
    color: "bg-blue-500/10 text-blue-600",
    items: ["JavaScript", "Python", "SQL", "HTML/CSS"],
  },
  {
    icon: Database,
    label: "Data & Databases",
    color: "bg-green-500/10 text-green-600",
    items: ["MySQL", "PostgreSQL", "Power BI", "Database Modeling"],
  },
  {
    icon: Shield,
    label: "Security",
    color: "bg-red-500/10 text-red-600",
    items: ["Encryption", "RSA", "Network Security"],
  },
  {
    icon: Layers,
    label: "Systems Analysis",
    color: "bg-purple-500/10 text-purple-600",
    items: ["SA&D", "Business Process Analysis", "UML", "Requirements Eng."],
  },
  {
    icon: BarChart3,
    label: "Analytics & BI",
    color: "bg-teal-500/10 text-teal-600",
    items: ["Data Visualization", "Dashboard Design", "Statistical Analysis"],
  },
  {
    icon: Globe,
    label: "Web Development",
    color: "bg-orange-500/10 text-orange-600",
    items: ["React", "Node.js", "REST APIs", "Responsive Design"],
  },
];

const certifications = [
  {
    title: "Google Data Analytics Certificate",
    issuer: "Google / Coursera",
    year: "2025",
    color: "border-blue-500/30 bg-blue-500/5",
  },
  {
    title: "Python for Everybody",
    issuer: "University of Michigan / Coursera",
    year: "2024",
    color: "border-yellow-500/30 bg-yellow-500/5",
  },
  {
    title: "Cybersecurity Fundamentals",
    issuer: "IBM / Coursera",
    year: "2024",
    color: "border-red-500/30 bg-red-500/5",
  },
  {
    title: "Microsoft Power BI Data Analyst",
    issuer: "Microsoft",
    year: "2025",
    color: "border-orange-500/30 bg-orange-500/5",
  },
];

export default function SkillsSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-accent mb-3 block">Capabilities</span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-3">Skills & Certifications</h2>
          <p className="text-muted-foreground max-w-md">
            Every skill is backed by a real project. Every cert represents applied learning.
          </p>
        </motion.div>

        {/* Tech tag cloud */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mb-14"
        >
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-5">Technologies</h3>
          <div className="flex flex-wrap gap-3">
            {techSkills.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm font-medium ${t.color} hover:scale-105 transition-transform cursor-default`}
              >
                <span className="text-xs font-bold font-mono leading-none">{t.icon}</span>
                <span>{t.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skill category cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="bg-card border border-border rounded-2xl p-5 hover:border-primary/25 hover:shadow-md transition-all"
            >
              <div className={`w-9 h-9 rounded-xl ${cat.color} flex items-center justify-center mb-3`}>
                <cat.icon className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-sm mb-3">{cat.label}</h3>
              <div className="flex flex-wrap gap-1.5">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-muted rounded-full text-muted-foreground"
                  >
                    <CheckCircle2 className="w-3 h-3 text-primary/60" />
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-5 flex items-center gap-2">
            <Award className="w-4 h-4 text-accent" /> Certifications
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className={`rounded-2xl border p-5 ${cert.color} hover:shadow-md transition-all`}
              >
                <Award className="w-5 h-5 text-accent mb-3" />
                <p className="font-semibold text-sm mb-1 leading-snug">{cert.title}</p>
                <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                <p className="text-xs font-medium text-primary/70 mt-2">{cert.year}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}