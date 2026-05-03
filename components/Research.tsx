"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Research() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="research" className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="font-mono text-xs text-accent tracking-[0.2em] uppercase mb-3">
          03 / Research &amp; Awards
        </p>
        <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.5rem)] text-text-primary">
          Published &amp; recognised
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Best Paper Award — hero card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="animated-border rounded-2xl bg-card p-7 flex flex-col gap-4"
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-xl">
              🏆
            </div>
            <div>
              <span className="font-mono text-xs text-accent tracking-widest uppercase">
                Best Paper Award
              </span>
              <p className="font-body text-text-tertiary text-xs mt-1">
                ICGFG-2026 International Conference · VIT Chennai · March 2026
              </p>
            </div>
          </div>

          <h3 className="font-display font-bold text-base text-text-primary leading-snug">
            Early Prediction of Student Dropout in Higher Education using Explainable Machine Learning
          </h3>

          {/* Authors */}
          <p className="font-body text-text-tertiary text-xs">
            <span className="text-accent font-semibold">Rohinth KR</span>
            {", "}Benedict Johnson, Ilakiyaselvan N — VIT Chennai
          </p>

          {/* Dataset & experiments summary */}
          <div className="rounded-xl border border-border/60 bg-surface/40 px-4 py-3 flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-xs font-body text-text-secondary">
              <span className="text-accent font-mono">▸</span>
              <span><span className="text-text-primary font-semibold">Dataset:</span> UCI Student Dropout — 4,424 records, 37 features</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-body text-text-secondary">
              <span className="text-accent font-mono">▸</span>
              <span><span className="text-text-primary font-semibold">7 classifiers</span> tested across 4 progressive experiments (admission → financial → sem 1 → sem 2)</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-body text-text-secondary">
              <span className="text-accent font-mono">▸</span>
              <span><span className="text-text-primary font-semibold">Key insight:</span> First-semester data alone hits <span className="text-accent font-semibold">86% accuracy</span> — enabling early intervention</span>
            </div>
          </div>

          {/* Best model stats */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: "Accuracy", value: "89.4%" },
              { label: "Precision", value: "0.891" },
              { label: "Recall", value: "0.894" },
              { label: "AUC", value: "0.93" },
            ].map((m) => (
              <div key={m.label} className="rounded-lg bg-accent/5 border border-accent/15 px-2 py-2 text-center">
                <div className="font-display font-bold text-sm text-accent">{m.value}</div>
                <div className="font-body text-[10px] text-text-tertiary uppercase tracking-wide mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>

          {/* SHAP findings */}
          <div className="rounded-xl border border-accent/20 bg-accent/5 px-4 py-3 flex flex-col gap-1.5">
            <p className="font-mono text-[10px] text-accent tracking-widest uppercase mb-1">SHAP Findings</p>
            <p className="text-xs font-body text-text-secondary leading-relaxed">
              Approved curricular units/semester were the <span className="text-text-primary">strongest dropout predictors</span>. Tuition payment status was the most useful early financial signal. Scholarship holders showed <span className="text-text-primary">negative SHAP values</span> — financial aid actively reduces dropout risk.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {["Random Forest", "XGBoost", "SHAP", "Scikit-learn", "Explainable AI"].map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 rounded-full border border-border text-text-tertiary font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Stat cards stack */}
        <div className="flex flex-col gap-5">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl border border-border bg-card p-6 flex items-center gap-5"
          >
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-xl flex-shrink-0">
              📄
            </div>
            <div>
              <p className="font-display font-semibold text-text-primary">
                International Publication
              </p>
              <p className="font-body text-text-secondary text-sm mt-1">
                ICGFG-2026 · Peer-reviewed research paper accepted and presented
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-2xl border border-border bg-card p-6 flex items-center gap-5"
          >
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-xl flex-shrink-0">
              👥
            </div>
            <div>
              <p className="font-display font-semibold text-text-primary">
                Management Team Head
              </p>
              <p className="font-body text-text-secondary text-sm mt-1">
                E-Cell VIT Chennai — entrepreneurship &amp; innovation community
              </p>
            </div>
          </motion.div>


        </div>
      </div>
    </section>
  );
}
