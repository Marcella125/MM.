"use client";

import { motion } from "framer-motion";
import { Montserrat } from "next/font/google";
import type { CSSProperties } from "react";
import SectionHeadingReveal from "./SectionHeadingReveal";
import SectionLabel from "./SectionLabel";
import { useHydratedReducedMotion } from "./useHydratedReducedMotion";
import styles from "./SkillsSection.module.css";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-skills" });

type Skill = {
  name: string;
  look: "solid" | "highlight" | "sticker" | "pill" | "light";
  size: number;
  angle: number;
};

// Each line is composed independently on wide screens. Phones reflow the same words.
const lines: Skill[][] = [
  [
    { name: "React", look: "solid", size: 6.5, angle: -5 },
    { name: "Azure OpenAI", look: "pill", size: 2.1, angle: 3 },
    { name: "Git", look: "light", size: 3.3, angle: -3 },
    { name: "Python", look: "highlight", size: 5.7, angle: 4 },
    { name: "Tailwind CSS", look: "solid", size: 2.65, angle: -4 },
  ],
  [
    { name: "Wiki.js", look: "pill", size: 1.9, angle: 4 },
    { name: "Next.js", look: "sticker", size: 4.7, angle: -2 },
    { name: "CSS", look: "solid", size: 4.4, angle: 6 },
    { name: "GitHub Actions", look: "light", size: 2.2, angle: -4 },
    { name: "Express", look: "solid", size: 3.6, angle: 2 },
    { name: "Vite", look: "pill", size: 2.3, angle: -5 },
  ],
  [
    { name: "TypeScript", look: "solid", size: 5, angle: 2 },
    { name: "Node.js", look: "light", size: 3.2, angle: -5 },
    { name: "Azure AI Search", look: "pill", size: 1.9, angle: 3 },
    { name: "GSAP", look: "sticker", size: 5, angle: -4 },
    { name: "Markdown", look: "light", size: 2.5, angle: 4 },
  ],
  [
    { name: "Shopify", look: "light", size: 3.3, angle: -5 },
    { name: "HTML", look: "highlight", size: 5.1, angle: 4 },
    { name: "FastAPI", look: "solid", size: 3.5, angle: -3 },
    { name: "Google Gemini", look: "pill", size: 2, angle: -5 },
    { name: "JavaScript", look: "solid", size: 5.25, angle: 3 },
  ],
  [
    { name: "Azure Blob Storage", look: "pill", size: 1.8, angle: -3 },
    { name: "GitHub Pages", look: "light", size: 2.2, angle: 5 },
    { name: "Three.js", look: "solid", size: 5.1, angle: -4 },
    { name: "PostgreSQL", look: "light", size: 2.7, angle: 2 },
    { name: "npm", look: "pill", size: 2, angle: -6 },
    { name: "Azure", look: "highlight", size: 4.3, angle: 4 },
  ],
  [
    { name: "Framer Motion", look: "sticker", size: 4.1, angle: -3 },
    { name: "ESLint", look: "solid", size: 2.75, angle: 5 },
    { name: "Azure AI Foundry", look: "light", size: 2.65, angle: -3 },
    { name: "PostCSS", look: "pill", size: 2.1, angle: 4 },
    { name: "Azure App Service", look: "solid", size: 2.5, angle: -3 },
  ],
];

const spring = { type: "spring", stiffness: 340, damping: 25 } as const;

function Word({ skill, reduced }: { skill: Skill; reduced: boolean }) {
  return (
    <motion.span
      className={styles.word}
      style={{ "--size": skill.size, "--angle": skill.angle + "deg" } as CSSProperties}
      variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
      transition={reduced ? { duration: 0 } : spring}
    >
      <span className={styles[skill.look]}>{skill.name}</span>
    </motion.span>
  );
}

export default function SkillsSection() {
  const reduced = Boolean(useHydratedReducedMotion());

  return (
    <section className={`${styles.section} ${montserrat.variable}`} id="skills" aria-labelledby="skills-heading">
      <header className={styles.heading}>
        <SectionLabel>What I use</SectionLabel>
        <SectionHeadingReveal id="skills-heading">Tools I know.</SectionHeadingReveal>
      </header>
      <motion.div
        className={styles.field}
        initial={reduced ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        variants={{ visible: { transition: { staggerChildren: reduced ? 0 : .026 } } }}
      >
        {lines.map((line) => (
          <div className={styles.line} key={line[0].name}>
            {line.map((skill) => (
              <Word key={skill.name} skill={skill} reduced={reduced} />
            ))}
          </div>
        ))}
      </motion.div>
    </section>
  );
}
