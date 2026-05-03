"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const roles = [
  "Full Stack Developer",
  "AI/ML Engineer",
  "LangChain + RAG Dev",
  "Computer Vision Engineer",
  "FastAPI Architect",
];

function useTypewriter(words: string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        } else {
          setCharIdx((c) => c + 1);
        }
      } else {
        setDisplay(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setWordIdx((w) => (w + 1) % words.length);
          setCharIdx(0);
        } else {
          setCharIdx((c) => c - 1);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

export default function Hero() {
  const typed = useTypewriter(roles);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.75;
    }
  }, []);

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut", delay },
    }),
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background video — drop your video file at /public/hero-bg.mp4 */}
      <video
        ref={videoRef}
        className="video-bg"
        autoPlay
        muted
        loop
        playsInline
        poster="/hero-poster.jpg"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Gradient overlay */}
      <div className="hero-overlay" />

      {/* Radial glow */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(245,196,0,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pb-28 mt-14">
        {/* Availability badge */}
        <motion.div
          custom={0.1}
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-border bg-surface/60 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-mono text-text-secondary tracking-widest uppercase">
            Open to opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          custom={0.25}
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="font-display font-extrabold text-[clamp(48px,10vw,108px)] leading-[1.0] tracking-tight text-text-primary text-glow mb-4"
        >
          ROHINTH
          <span className="text-accent"> KR</span>
        </motion.h1>

        {/* Typewriter role */}
        <motion.div
          custom={0.4}
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="h-[2.2rem] flex items-center justify-center mb-8"
        >
          <span className="font-mono text-[clamp(0.9rem,2.5vw,1.2rem)] text-accent tracking-wide">
            {typed}
          </span>
          <span className="typewriter-cursor" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          custom={0.55}
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="font-body text-text-secondary text-[clamp(0.9rem,2vw,1.1rem)] max-w-xl mx-auto leading-relaxed mb-12"
        >
          Building production-grade AI systems — RAG pipelines, computer vision,
          full-stack platforms — that solve real problems.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={0.7}
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() =>
              document
                .querySelector("#projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-7 py-3 rounded-full bg-accent text-bg font-display font-semibold text-sm tracking-wide hover:bg-accent-dim transition-colors glow-accent"
          >
            View My Work
          </button>
          <a
            href="https://drive.google.com/file/d/1DWqziLQGkRJntU5EjpnYshgLyHojhQLp/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 rounded-full border border-border text-text-secondary font-display font-medium text-sm tracking-wide hover:border-accent hover:text-accent transition-colors"
          >
            View Resume
          </a>
          <button
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-7 py-3 rounded-full border border-border text-text-secondary font-display font-medium text-sm tracking-wide hover:border-accent hover:text-accent transition-colors"
          >
            Contact Me
          </button>
        </motion.div>


      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-text-tertiary text-xs font-mono tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-border to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
