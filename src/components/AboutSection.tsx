"use client";

import Image from "next/image";
import { motion, type MotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { assetPath } from "@/src/lib/paths";
import AboutIntro from "./AboutIntro";
import SectionLabel from "./SectionLabel";
import { useHydratedReducedMotion } from "./useHydratedReducedMotion";
import styles from "./AboutSection.module.css";

const chapters = [
  {
    company: "Kloudr",
    title: ["BUILDING", "AT KLOUDR."],
    description: "As a Full-Stack Developer Intern at Kloudr, I built a FastAPI backend integrating Azure OpenAI and Cognitive Search, plus a responsive React frontend with Markdown, code blocks, typing indicators, and error handling. I configured secure frontend-to-backend communication and deployed, tested, and monitored the app on Azure App Services.",
    role: "KLOUDR · FULL-STACK DEVELOPER INTERN",
    period: "JUN — AUG 2025 · BEIRUT",
    tags: ["REACT", "FASTAPI", "AZURE AI"],
  },
  {
    company: "Fekra",
    title: ["CREATING", "AT FEKRA."],
    description: "As a Web Developer Intern at Fekra Media Agency, I developed full-stack client websites and responsive platforms using React, Next.js, Node.js, and Python. I also customized Shopify sites and built user-friendly interfaces with a focus on performance, usability, and clean UI/UX.",
    role: "FEKRA MEDIA AGENCY · WEB DEVELOPER INTERN",
    period: "NOV 2025 — DEC 2026 · BEIRUT",
    tags: ["NEXT.JS", "NODE.JS", "SHOPIFY"],
  },
  {
    company: "Tasmeem",
    title: ["BUILDING", "AT TASMEEM."],
    description: "At Tasmeem in Beirut, I developed full-stack applications and responsive websites for multiple clients. I built CMS platforms and admin dashboards for inventory, bookings, customer data, content, and business operations, with accessible, responsive interfaces and API, database, and third-party integrations for rental platforms and business websites.",
    role: "TASMEEM · FULL STACK DEVELOPER",
    period: "JAN — SEPT 2026",
    tags: ["CMS & DASHBOARDS", "API INTEGRATION", "UI/UX"],
  },
] as const;

const transitions = [[0.27, 0.4], [0.6, 0.73]] as const;
const chapterImages = ["/assets/kloudr.png", "/assets/fekra.png", "/assets/tasmeem.png"] as const;

function smoothStep(value: number, start: number, end: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function chapterAt(value: number) {
  return transitions.reduce((chapter, [start, end]) => value >= (start + end) / 2 ? chapter + 1 : chapter, 1);
}

function ChapterContent({ index, progress, active, reducedMotion }: {
  index: number;
  progress: MotionValue<number>;
  active: boolean;
  reducedMotion: boolean;
}) {
  const chapter = chapters[index - 1];
  const reveal = useTransform(progress, (value) => {
    const transition = transitions[index - 2];
    const visible = transition ? smoothStep(value, transition[0], transition[1]) : 1;
    return `inset(${(1 - visible) * 100}% 0 0)`;
  });

  return (
    <motion.article
      className={`${styles.contentScene} ${styles.fullScene}`}
      data-company={chapter.company}
      style={{
        clipPath: reducedMotion ? "none" : reveal,
        opacity: reducedMotion && !active ? 0 : 1,
        zIndex: index,
      }}
      aria-hidden={!active}
    >
      <Image className={styles.sceneBackground} src={assetPath(chapterImages[index - 1])} alt="" fill sizes="100vw" />
      <div className={styles.sectionLabel}>ABOUT ME</div>
      <h3 className={styles.chapterTitle}>
        <span>{chapter.title[0]}</span>
        <span>{chapter.title[1]}</span>
      </h3>
      <p className={styles.chapterDescription}>{chapter.description}</p>
      <p className={styles.chapterDetail}>{chapter.role} · {chapter.period}</p>
      <ul className={styles.tags} aria-label={`${chapter.company} skills and context`}>
        {chapter.tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
    </motion.article>
  );
}

function MobileChapterCard({ index, reducedMotion }: { index: number; reducedMotion: boolean }) {
  const chapter = chapters[index - 1];
  const viewport = { once: true, amount: 0.18, margin: "0px 0px -8% 0px" } as const;

  return (
    <motion.article
      data-company={chapter.company}
      className={`${styles.mobileCard} ${styles.fullCard}`}
      aria-label={`${index} of ${chapters.length}: ${chapter.company}`}
      initial={reducedMotion ? false : { opacity: 0, y: 54, scale: 0.975 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={viewport}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className={styles.mobileCardVisual}
        aria-hidden="true"
        initial={reducedMotion ? false : { scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={viewport}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          className={styles.chapterImage}
          src={assetPath(chapterImages[index - 1])}
          alt=""
          fill
          sizes="calc(100vw - 36px)"
        />
      </motion.div>

      <motion.div
        className={styles.mobileCardContent}
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ duration: 0.62, delay: reducedMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <h3 className={styles.chapterTitle}>
          <span>{chapter.title[0]}</span>
          <span>{chapter.title[1]}</span>
        </h3>
        <p className={styles.chapterDetail}>{chapter.role}<br />{chapter.period}</p>
        <p className={styles.chapterDescription}>{chapter.description}</p>
      </motion.div>
    </motion.article>
  );
}

export default function AboutSection() {
  const storyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: progress } = useScroll({ target: storyRef, offset: ["start start", "end end"] });
  const [activeChapter, setActiveChapter] = useState(1);
  const reducedMotion = Boolean(useHydratedReducedMotion());

  useMotionValueEvent(progress, "change", (value) => {
    const nextChapter = chapterAt(value);
    setActiveChapter((current) => current === nextChapter ? current : nextChapter);
  });

  return (
    <section className={styles.section} id="about" aria-labelledby="about-heading">
      <div className={styles.intro}>
        <AboutIntro />
      </div>
      <div className={styles.story} ref={storyRef}>
        <div className={styles.stage}>
          {chapters.map((chapter, index) => (
            <ChapterContent key={chapter.company} index={index + 1} progress={progress} active={activeChapter === index + 1} reducedMotion={reducedMotion} />
          ))}
        </div>
      </div>
      <div className={styles.mobileScroller}>
        <header>
          <SectionLabel>Where I’ve worked</SectionLabel>
          <h2 className={styles.chapterTitle}>EXPERIENCE</h2>
        </header>
        {chapters.map((chapter, index) => (
          <MobileChapterCard key={chapter.company} index={index + 1} reducedMotion={reducedMotion} />
        ))}
      </div>
    </section>
  );
}
