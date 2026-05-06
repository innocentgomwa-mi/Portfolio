import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "StudentTrack Dashboard",
    category: "Data Dashboard",
    summary: "Interactive Power BI dashboard giving universities real-time visibility into student performance KPIs across departments.",
    tags: ["Power BI", "SQL", "Python"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80",
    github: "https://github.com",
    demo: "https://example.com",
    accent: "bg-blue-500/10 text-blue-600",
  },
  {
    title: "SecureVault",
    category: "Security",
    summary: "Web app that implements RSA encryption for secure file upload and download, built for students and small businesses.",
    tags: ["Python", "RSA", "Flask"],
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=700&q=80",
    github: "https://github.com",
    demo: "https://example.com",
    accent: "bg-red-500/10 text-red-600",
  },
  {
    title: "CampusConnect Portal",
    category: "Web System",
    summary: "Centralized student portal with role-based access control for timetables, resources, and announcements.",
    tags: ["React", "Node.js", "MySQL"],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80",
    github: "https://github.com",
    demo: "https://example.com",
    accent: "bg-purple-500/10 text-purple-600",
  },
  {
    title: "DataPulse Analytics",
    category: "Data Dashboard",
    summary: "End-to-end data pipeline from CSV ingestion to interactive BI dashboards for SME sales tracking.",
    tags: ["Python", "Power BI", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80",
    github: "https://github.com",
    demo: "https://example.com",
    accent: "bg-teal-500/10 text-teal-600",
  },
  {
    title: "InventoryIQ",
    category: "Systems Analysis",
    summary: "Full systems analysis of a retail business: AS-IS/TO-BE diagrams, BPMN models, and redesigned inventory workflows.",
    tags: ["UML", "BPMN", "Systems Design"],
    image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=700&q=80",
    github: "https://github.com",
    demo: null,
    accent: "bg-orange-500/10 text-orange-600",
  },
  {
    title: "NetScan Security Tool",
    category: "Security",
    summary: "Python-based network scanner that detects open ports and services, with a clean CLI and HTML report export.",
    tags: ["Python", "Networking", "Linux"],
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=700&q=80",
    github: "https://github.com",
    demo: null,
    accent: "bg-green-500/10 text-green-600",
  },
];

export default function ProjectsSection() {
  return (
    <section className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
        >
          <div>
            <span className="text-xs font-medium tracking-widest uppercase text-accent mb-3 block">Portfolio</span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold">Featured Projects</h2>
            <p className="text-muted-foreground mt-2 max-w-md">Real problems. Real solutions. Click any card for details.</p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
          >
            View all projects <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:border-primary/25 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Hover links */}
                <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-white/90 rounded-lg flex items-center justify-center hover:bg-white transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github className="w-4 h-4 text-gray-800" />
                  </a>
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-white/90 rounded-lg flex items-center justify-center hover:bg-white transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="w-4 h-4 text-gray-800" />
                    </a>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${p.accent} mb-3 inline-block`}>
                  {p.category}
                </span>
                <h3 className="font-playfair font-semibold text-base mb-2 leading-snug">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.summary}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs px-2.5 py-0.5 bg-muted rounded-full text-muted-foreground font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}