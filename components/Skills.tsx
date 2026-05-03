"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const skills = [
  { name: "Python", icon: `${DEVICON}/python/python-original.svg` },
  { name: "JavaScript", icon: `${DEVICON}/javascript/javascript-original.svg` },
  { name: "Java", icon: `${DEVICON}/java/java-original.svg` },
  { name: "C++", icon: `${DEVICON}/cplusplus/cplusplus-original.svg` },
  { name: "React", icon: `${DEVICON}/react/react-original.svg` },
  { name: "HTML5", icon: `${DEVICON}/html5/html5-original.svg` },
  { name: "CSS3", icon: `${DEVICON}/css3/css3-original.svg` },
  { name: "Django", icon: `${DEVICON}/django/django-plain.svg`, invert: true },
  { name: "Flask", icon: `${DEVICON}/flask/flask-original.svg`, invert: true },
  { name: "FastAPI", icon: `${DEVICON}/fastapi/fastapi-original.svg` },
  { name: "PostgreSQL", icon: `${DEVICON}/postgresql/postgresql-original.svg` },
  { name: "MySQL", icon: `${DEVICON}/mysql/mysql-original.svg`, invert: true },
  { name: "NumPy", icon: `${DEVICON}/numpy/numpy-original.svg` },
  { name: "Pandas", icon: `${DEVICON}/pandas/pandas-original.svg`, invert: true },
  { name: "OpenCV", icon: `${DEVICON}/opencv/opencv-original.svg` },
  { name: "Scikit-learn", icon: `${DEVICON}/scikitlearn/scikitlearn-original.svg` },
  { name: "Git", icon: `${DEVICON}/git/git-original.svg` },
  { name: "GitHub", icon: `${DEVICON}/github/github-original.svg`, invert: true },
  { name: "LangChain", abbr: "🦜" },
  { name: "XGBoost", abbr: "⚡" },
  { name: "Supabase", icon: `${DEVICON}/supabase/supabase-original.svg` },
  { name: "Selenium", icon: `${DEVICON}/selenium/selenium-original.svg` },
  { name: "SQLite", icon: `${DEVICON}/sqlite/sqlite-original.svg` },
  { name: "Power BI", abbr: "PB" },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="font-mono text-xs text-accent tracking-[0.2em] uppercase mb-3">
          04 / Skills
        </p>
        <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.5rem)] text-text-primary">
          Stack &amp; expertise
        </h2>
      </motion.div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: i * 0.03 }}
            className="skill-card rounded-2xl border border-border bg-card flex flex-col items-center justify-center gap-2 aspect-square p-2 cursor-default"
          >
            {"icon" in skill && skill.icon ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={skill.icon}
                alt={skill.name}
                className="w-[55%] h-[55%] object-contain"
                style={
                  "invert" in skill && skill.invert
                    ? { filter: "brightness(0) invert(1) opacity(0.85)" }
                    : undefined
                }
              />
            ) : (
              <span className="text-5xl font-display font-bold text-accent/70 select-none">
                {skill.abbr}
              </span>
            )}
            <span className="text-xs font-body text-text-secondary text-center leading-tight">
              {skill.name}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
