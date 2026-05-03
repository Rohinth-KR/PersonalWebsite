"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Github, Linkedin, Phone, Download } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "rohinthkrvit@gmail.com",
    href: "mailto:rohinthkrvit@gmail.com",
    color: "text-accent",
    border: "border-accent/20",
    bg: "bg-accent/5",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/Rohinth-KR",
    href: "https://github.com/Rohinth-KR",
    color: "text-text-secondary",
    border: "border-border",
    bg: "bg-card",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/rohinth-kr",
    href: "https://linkedin.com/in/rohinth-kr",
    color: "text-accent",
    border: "border-accent/20",
    bg: "bg-accent/5",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8754787789",
    href: "tel:+918754787789",
    color: "text-text-secondary",
    border: "border-border",
    bg: "bg-card",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      <section id="contact" className="py-20 px-6 max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-xs text-accent tracking-[0.2em] uppercase mb-3">
            08 / Contact
          </p>
          <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.5rem)] text-text-primary">
            Let&apos;s talk
          </h2>
          <p className="font-body text-text-secondary mt-4 max-w-md mx-auto text-sm leading-relaxed">
            Open to full-time roles, internships, and interesting AI problems.
            Reach out — I respond fast.
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.08 }}
              className={`flex items-center gap-4 rounded-2xl border ${link.border} ${link.bg} p-5 hover:scale-[1.02] transition-transform`}
            >
              <div className={`${link.color}`}>
                <link.icon size={20} />
              </div>
              <div>
                <p className="font-mono text-xs text-text-tertiary tracking-wider">
                  {link.label}
                </p>
                <p className={`font-body font-medium text-sm mt-0.5 ${link.color}`}>
                  {link.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Resume download CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex justify-center"
        >
          <a
            href="/Rohinth_KR_CV.pdf"
            download
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-accent text-bg font-display font-semibold text-sm tracking-wide hover:bg-accent-dim transition-colors glow-accent"
          >
            <Download size={16} />
            Download Full Resume
          </a>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-text-tertiary text-sm">
            © {new Date().getFullYear()} Rohinth KR
          </p>
          <p className="font-mono text-xs text-text-tertiary">
            Designed &amp; built by{" "}
            <span className="text-accent">Rohinth KR</span>
          </p>
        </div>
      </footer>
    </>
  );
}
