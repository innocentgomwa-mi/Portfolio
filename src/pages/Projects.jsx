import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const ALL = "All";

const projects = [
  {
    title: "StudentTrack — Academic Dashboard",
    category: "Data Dashboard",
    tags: ["Power BI", "SQL", "Python"],
    problem: "Universities lacked real-time visibility into student performance trends.",
    solution: "Built an interactive Power BI dashboard connected to a SQL database to visualize academic KPIs.",
    role: "Solo developer — database design, ETL pipeline, and dashboard UI.",
    challenge: "Cleaning inconsistent data from multiple departments required a custom normalization script.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80",
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "SecureVault — File Encryption System",
    category: "Security",
    tags: ["Python", "RSA", "Cryptography", "Flask"],
    problem: "Students and small businesses need an accessible tool to securely encrypt sensitive files.",
    solution: "Developed a web app using Flask that implements RSA encryption for file upload/download.",
    role: "Full-stack developer — encryption logic, REST API, and frontend interface.",
    challenge: "Handling large file sizes efficiently while maintaining encryption integrity.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=700&q=80",
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "CampusConnect — Student Portal",
    category: "Web System",
    tags: ["React", "Node.js", "MySQL", "REST API"],
    problem: "Students struggled to access timetables, resources, and announcements in one place.",
    solution: "Designed and built a centralized student portal with role-based access control.",
    role: "Lead developer — system architecture, database schema, and UI/UX.",
    challenge: "Implementing secure authentication with multi-role permissions across 3 user types.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80",
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "InventoryIQ — Business Process Analysis",
    category: "Systems Analysis",
    tags: ["UML", "Systems Design", "BPMN", "Excel"],
    problem: "A local retail business had no formal inventory process, leading to stock discrepancies.",
    solution: "Conducted full systems analysis: AS-IS/TO-BE diagrams, BPMN models, and redesigned workflows.",
    role: "Business analyst — requirements gathering, process modeling, and stakeholder presentations.",
    challenge: "Translating complex manual workflows into standardized system diagrams.",
    image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=700&q=80",
    github: "https://github.com",
    demo: null,
  },
  {
    title: "DataPulse — Sales Analytics Platform",
    category: "Data Dashboard",
    tags: ["Python", "Power BI", "PostgreSQL", "Pandas"],
    problem: "SMEs lacked affordable analytics tools to track sales trends across branches.",
    solution: "Created an end-to-end data pipeline from CSV ingestion to interactive BI dashboards.",
    role: "Data engineer and BI developer — ETL, modeling, and visualization.",
    challenge: "Merging data from 4 different formats (CSV, Excel, JSON, API) into one clean schema.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80",
    github: "https://github.com",
    demo: "https://example.com",
  },
];

const categories = [ALL, "Data Dashboard", "Security", "Web System", "Systems Analysis"];

export default function Projects() {
  const [active, setActive] = useState(ALL);
  const [expanded, setExpanded] = useState(/** @type {number | null} */ (null));

  const filtered = active === ALL ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <span className="text-xs font-medium tracking-widest uppercase text-accent mb-3 block">Portfolio</span>
        <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4">Projects</h1>
        <p className="text-muted-foreground text-lg max-w-xl">
          Each project tackles a real-world problem. Depth over quantity.
        </p>
      </motion.div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              active === cat
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-card border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        <AnimatePresence mode="wait">
          {filtered.map((project, i) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <Badge variant="secondary" className="text-xs mb-2">{project.category}</Badge>
                    <h3 className="font-playfair font-semibold text-lg leading-snug">{project.title}</h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.problem}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Expanded details */}
                <AnimatePresence>
                  {expanded === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border pt-4 mt-2 space-y-3">
                        <div>
                          <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-1">Solution</p>
                          <p className="text-sm text-muted-foreground">{project.solution}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-1">My Role</p>
                          <p className="text-sm text-muted-foreground">{project.role}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-1">Challenge</p>
                          <p className="text-sm text-muted-foreground">{project.challenge}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github className="w-3.5 h-3.5" /> GitHub
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                    </a>
                  )}
                  <span className="ml-auto text-xs text-muted-foreground/60">
                    {expanded === i ? "Hide details ↑" : "View details ↓"}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}