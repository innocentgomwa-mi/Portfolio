import { motion } from "framer-motion";
import { Code2, Database, Shield, BarChart3, Layers, Cpu } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: "easeOut" },
});

const skillGroups = [
  {
    icon: Code2,
    label: "Programming",
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    skills: [
      { name: "JavaScript", level: 82 },
      { name: "Python", level: 75 },
      { name: "SQL", level: 88 },
      { name: "HTML / CSS", level: 90 },
    ],
  },
  {
    icon: Database,
    label: "Database & Data",
    color: "bg-green-500/10 text-green-600 dark:text-green-400",
    skills: [
      { name: "MySQL / PostgreSQL", level: 85 },
      { name: "Power BI", level: 78 },
      { name: "Excel / Spreadsheets", level: 92 },
      { name: "Database Modeling", level: 80 },
    ],
  },
  {
    icon: Shield,
    label: "Security",
    color: "bg-red-500/10 text-red-600 dark:text-red-400",
    skills: [
      { name: "Encryption Basics", level: 70 },
      { name: "RSA / Cryptography", level: 65 },
      { name: "Network Security", level: 60 },
    ],
  },
  {
    icon: Layers,
    label: "Systems Analysis",
    color: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    skills: [
      { name: "Systems Analysis & Design", level: 88 },
      { name: "Business Process Analysis", level: 82 },
      { name: "UML Diagrams", level: 80 },
      { name: "Requirements Engineering", level: 78 },
    ],
  },
  {
    icon: Cpu,
    label: "Operating Systems",
    color: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    skills: [
      { name: "Linux (Ubuntu)", level: 72 },
      { name: "Windows Server", level: 65 },
    ],
  },
  {
    icon: BarChart3,
    label: "Analytics & BI",
    color: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
    skills: [
      { name: "Data Visualization", level: 82 },
      { name: "Dashboard Design", level: 78 },
      { name: "Statistical Analysis", level: 70 },
    ],
  },
];

function SkillBar({ name, level, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="mb-4"
    >
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs text-muted-foreground">{level}%</span>
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: delay + 0.1, ease: "easeOut" }}
          className="h-full bg-primary rounded-full"
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <motion.div {...fadeUp(0)} className="mb-14">
        <span className="text-xs font-medium tracking-widest uppercase text-accent mb-3 block">Capabilities</span>
        <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h1>
        <p className="text-muted-foreground text-lg max-w-xl">
          Every skill here is backed by a real project. I believe in learning by building.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={gi}
            {...fadeUp(gi * 0.07)}
            className="bg-card border border-border rounded-2xl p-6 hover:border-primary/25 transition-colors"
          >
            <div className={`w-10 h-10 rounded-xl ${group.color} flex items-center justify-center mb-4`}>
              <group.icon className="w-5 h-5" />
            </div>
            <h3 className="font-semibold mb-5">{group.label}</h3>
            {group.skills.map((skill, si) => (
              <SkillBar key={si} name={skill.name} level={skill.level} delay={gi * 0.07 + si * 0.05} />
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}