"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="font-mono text-xs text-accent tracking-[0.2em] uppercase mb-3">
          05 / Experience
        </p>
        <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.5rem)] text-text-primary">
          Where I&apos;ve worked
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, delay: 0.15 }}
        className="relative border-l border-border pl-8 max-w-3xl"
      >
        {/* Timeline dot */}
        <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-accent" />

        <div className="mb-2 flex flex-wrap items-center gap-3">
          <h3 className="font-display font-bold text-xl text-text-primary">
            Software Developer Intern
          </h3>
          <span className="font-mono text-xs text-accent border border-accent/30 rounded-full px-3 py-0.5">
            IMOXE
          </span>
        </div>

        <p className="font-mono text-xs text-text-tertiary tracking-widest mb-5">
          June 2025 — July 2025
        </p>

        <div className="flex flex-col gap-6">
          {/* Project 1 */}
          <div className="rounded-xl border border-border bg-card p-5 flex flex-col gap-3">
            <div className="flex items-start justify-between">
              <p className="font-display font-semibold text-text-primary text-sm">
                Student Report Portal
              </p>
              <span className="text-xs font-mono text-accent bg-accent/10 px-2 py-0.5 rounded-full flex-shrink-0 ml-4">
                3000+ records
              </span>
            </div>
            <p className="font-body text-text-secondary text-sm leading-relaxed">
              Full-stack portal (Django + Pandas) with automated data transformation,
              grade calculation, PDF generation, and secure parent email delivery —
              processing 3000+ student records in under 5 seconds.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Django", "Pandas", "PDF Generation", "Email API"].map((t) => (
                <span key={t} className="text-xs px-2 py-0.5 rounded-full border border-border text-text-tertiary font-mono">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Project 2 */}
          <div className="rounded-xl border border-border bg-card p-5 flex flex-col gap-3">
            <p className="font-display font-semibold text-text-primary text-sm">
              College Complaint Management System
            </p>
            <p className="font-body text-text-secondary text-sm leading-relaxed">
              Role-based system with multi-role auth across Student, HOD, Dean, and
              Admin — anonymous submission support and full complaint lifecycle tracking
              via RESTful APIs.
            </p>
            <div className="flex flex-wrap gap-2">
              {["REST APIs", "JWT Auth", "Multi-role", "Full-Stack"].map((t) => (
                <span key={t} className="text-xs px-2 py-0.5 rounded-full border border-border text-text-tertiary font-mono">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Education node below */}
        <div className="mt-10 relative">
          <div className="absolute -left-[37px] top-1 w-2.5 h-2.5 rounded-full border border-accent bg-bg" />
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h3 className="font-display font-bold text-xl text-text-primary">
              M.Tech Integrated Software Engineering
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-accent border border-accent/30 rounded-full px-3 py-0.5">
              VIT Chennai
            </span>
            <span className="font-mono text-xs text-text-tertiary tracking-widest">
              Present
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
