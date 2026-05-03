"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left — photo */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="w-full aspect-square max-w-sm mx-auto rounded-3xl border border-border bg-card overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/rohinth.jpg" alt="Rohinth KR" className="w-full h-full object-cover" />
          </div>
        </motion.div>

        {/* Right — content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col gap-7"
        >
          <div>
            <p className="font-mono text-xs text-accent tracking-[0.2em] uppercase mb-3">
              06 / About
            </p>
            <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] text-text-primary">
              Who I am
            </h2>
          </div>

          <p className="font-body text-text-secondary text-base leading-relaxed">
            I&apos;m Rohinth — an AI and full-stack engineer obsessed with the gap between
            what machine learning can do and what actually gets built with it. I write code
            that closes that gap. Not notebooks, not prototypes — real systems with real users,
            real data, and real consequences attached to every decision they make.
          </p>

          <p className="font-body text-text-secondary text-base leading-relaxed">
            I gravitate toward problems that matter. The kind where getting it wrong costs
            something — whether that&apos;s a legal dispute that goes unresolved, a crowd safety
            risk that goes undetected, or a student who slips through the cracks without anyone
            noticing. That&apos;s the space I build in.
          </p>

          <p className="font-body text-text-secondary text-base leading-relaxed">
            Currently finishing my M.Tech in Software Engineering at VIT Chennai, sharpening
            my craft one hard problem at a time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
