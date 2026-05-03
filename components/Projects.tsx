"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: "digital-vakeel",
    num: "01",
    name: "Digital Vakeel",
    tagline: "AI-Powered MSME Legal Enforcement Platform",
    description:
      "Production-grade legal-tech platform with JWT auth, OCR microservice (95%+ accuracy), compound interest engine under MSMED Act, automated legal notice dispatch, and a RAG legal assistant powered by Groq LLaMA 70B.",
    impact: "95%+ OCR accuracy · 3-stage automated legal notice dispatch",
    stack: ["Python", "Flask", "React", "FastAPI", "Supabase", "PostgreSQL", "LangChain", "FAISS", "Groq", "ReportLab"],
    github: "https://github.com/Rohinth-KR",
    demo: null,
    category: "AI · Legal Tech · Full-Stack",
    highlight: true,
  },
  {
    id: "crowdpulse",
    num: "02",
    name: "CrowdPulse",
    tagline: "AI Crowd Safety & Automated Alert System",
    description:
      "End-to-end system replacing manual CCTV monitoring. CSRNet estimates crowd density from live feeds, temporal trend analysis predicts dangerous buildup before it occurs, and Groq dispatches automated voice alerts.",
    impact: "~90% reduction in manual monitoring effort",
    stack: ["Python", "OpenCV", "CSRNet", "NumPy", "Groq API"],
    github: "https://github.com/Rohinth-KR",
    demo: null,
    category: "Computer Vision · AI · Safety",
    highlight: false,
  },
  {
    id: "faceforge",
    num: "03",
    name: "FaceForge",
    tagline: "No-Code Face Recognition Training Platform",
    description:
      "Web platform enabling users to train and deploy custom face recognition models with zero ML knowledge. Uses ArcFace 512-d embeddings, cosine similarity, gallery management, and multi-user auth.",
    impact: "Zero ML knowledge required · Production-ready model deployment",
    stack: ["Django", "InsightFace", "RetinaFace", "ArcFace", "OpenCV", "NumPy"],
    github: "https://github.com/Rohinth-KR",
    demo: null,
    category: "Computer Vision · Web Platform",
    highlight: false,
  },
  {
    id: "cybersec-ids",
    num: "04",
    name: "Cybersecurity IDS",
    tagline: "ML-Driven Intrusion Detection System",
    description:
      "Built on Linux — transforms network traffic into flow-level features, trains a Random Forest classifier, and dynamically enforces OpenFlow security policies via Ryu SDN controller to isolate malicious traffic.",
    impact: "90% accuracy · Macro F1: 0.89",
    stack: ["Python", "Scikit-learn", "Mininet", "Ryu", "OpenFlow", "Linux"],
    github: "https://github.com/Rohinth-KR",
    demo: null,
    category: "Cybersecurity · ML · SDN",
    highlight: true,
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
      className={`project-card rounded-2xl border bg-card p-7 flex flex-col gap-5 ${
        project.highlight
          ? "animated-border md:col-span-2"
          : "border-border"
      }`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-text-tertiary tracking-widest">
            {project.num}
          </span>
          <p className="text-xs text-accent font-mono tracking-wider mt-1">
            {project.category}
          </p>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-tertiary hover:text-accent transition-colors"
              aria-label="Live demo"
            >
              <ExternalLink size={16} />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-tertiary hover:text-accent transition-colors"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>
        </div>
      </div>

      {/* Title */}
      <div>
        <h3 className="font-display font-bold text-xl text-text-primary leading-tight">
          {project.name}
        </h3>
        <p className="text-text-secondary text-sm mt-1">{project.tagline}</p>
      </div>

      {/* Description */}
      <p className="font-body text-text-secondary text-sm leading-relaxed flex-1">
        {project.description}
      </p>

      {/* Impact highlight */}
      <div className="px-3 py-2 rounded-lg bg-surface border border-border">
        <span className="text-xs font-mono text-accent">{project.impact}</span>
      </div>

      {/* Stack chips */}
      <div className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="skill-chip text-xs px-2.5 py-1 rounded-full border border-border text-text-tertiary font-mono"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section id="projects" className="py-20 px-6 max-w-7xl mx-auto">
      {/* Section label */}
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 24 }}
        animate={titleInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="font-mono text-xs text-accent tracking-[0.2em] uppercase mb-3">
          02 / Projects
        </p>
        <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.5rem)] text-text-primary">
          Things I&apos;ve built
        </h2>
        <p className="font-body text-text-secondary mt-3 max-w-xl text-sm leading-relaxed">
          Production-grade systems, not toy demos. Every project ships real impact.
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
