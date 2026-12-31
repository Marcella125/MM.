"use client";

import Image from "next/image";
import { motion, type MotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import kloudrImage from "@/public/assets/kloudr.png";
import kloudrLogoImage from "@/public/assets/kloudr-logo.webp";
import fekraImage from "@/public/assets/fekra.png";
import fekraLogoImage from "@/public/assets/fekra-logo.png";
import tasmeemImage from "@/public/assets/tasmeem.png";
import tasmeemLogoImage from "@/public/assets/tasmeem-logo.svg";
import AboutIntro from "./AboutIntro";
import SectionLabel from "./SectionLabel";
import { useHydratedReducedMotion } from "./useHydratedReducedMotion";
import styles from "./AboutSection.module.css";

const chapters = [
  {
    company: "Kloudr",
    sky: kloudrImage.src,
    logo: kloudrLogoImage.src,
    title: ["FROM SEARCH", "TO CHAT."],
    description: "At Kloudr, I built an AI assistant that lets people ask questions about their documents. I connected Azure OpenAI and Cognitive Search with FastAPI, built the chat in React, and shipped it on Azure.",
    role: "KLOUDR · FULL-STACK DEVELOPER INTERN",
    period: "JUN — AUG 2025 · BEIRUT",
    tags: ["REACT", "FASTAPI", "AZURE AI"],
  },
  {
    company: "Fekra",
    sky: fekraImage.src,
    logo: fekraLogoImage.src,
    title: ["FROM BRIEF", "TO BROWSER."],
    description: "At Fekra Media, I turned client briefs into responsive websites and Shopify stores. I built interfaces in React and Next.js and wrote the code behind them in Node.js and Python.",
    role: "FEKRA MEDIA AGENCY · WEB DEVELOPER INTERN",
    period: "NOV 2025 — DEC 2026 · BEIRUT",
    tags: ["NEXT.JS", "NODE.JS", "SHOPIFY"],
  },
  {
    company: "Tasmeem",
    sky: tasmeemImage.src,
    logo: tasmeemLogoImage.src,
    title: ["BEHIND", "THE SCREENS."],
    description: "At Tasmeem, I built the dashboards behind rental and business websites. I connected booking calendars, inventory, and customer records to APIs so teams could manage them in one place.",
    role: "TASMEEM · FULL STACK DEVELOPER",
    period: "JAN — SEPT 2026",
    tags: ["CMS & DASHBOARDS", "API INTEGRATION", "UI/UX"],
  },
] as const;

const transitions = [[0.27, 0.4], [0.6, 0.73]] as const;
type Chapter = (typeof chapters)[number];

function smoothStep(value: number, start: number, end: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function chapterAt(value: number) {
  return transitions.reduce((chapter, [start, end]) => value >= (start + end) / 2 ? chapter + 1 : chapter, 1);
}

function LogoFilters() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        <filter id="company-ink">
          <feFlood floodColor="var(--heading-navy)" />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
        <filter id="kloudr-ink" colorInterpolationFilters="sRGB">
          {/* The Kloudr WebP uses white in place of transparency. */}
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.25 0 0 1.22 0" result="mask" />
          <feFlood floodColor="var(--heading-navy)" />
          <feComposite in2="mask" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}

function CompanyLogo({ chapter }: { chapter: Chapter }) {
  return (
    <div className={styles.companyLogo}>
      <Image src={chapter.logo} alt={chapter.company} fill sizes="160px" />
    </div>
  );
}

function ChapterSky({ chapter }: { chapter: Chapter }) {
  return (
    <div
      aria-hidden="true"
      className={styles.sky}
      style={{ borderImageSource: `url("${chapter.sky}")` }}
    />
  );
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
      className={styles.fullScene}
      data-company={chapter.company}
      style={{
        clipPath: reducedMotion ? "none" : reveal,
        opacity: reducedMotion && !active ? 0 : 1,
        zIndex: index,
      }}
      aria-hidden={!active}
    >
      <ChapterSky chapter={chapter} />
      <CompanyLogo chapter={chapter} />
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
      className={styles.mobileCard}
      aria-label={`${index} of ${chapters.length}: ${chapter.company}`}
      initial={reducedMotion ? false : { opacity: 0, y: 54, scale: 0.975 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={viewport}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      <ChapterSky chapter={chapter} />

      <motion.div
        className={styles.mobileCardContent}
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ duration: 0.62, delay: reducedMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <CompanyLogo chapter={chapter} />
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
    <>
      <section className={styles.section} id="about" aria-labelledby="about-heading">
        <AboutIntro />
      </section>
      <section className={styles.section} id="experience" aria-labelledby="experience-heading">
        <LogoFilters />
        <header className={styles.experienceHeading}>
          <SectionLabel>Where I’ve worked</SectionLabel>
          <h2 className={styles.chapterTitle} id="experience-heading">Experience</h2>
        </header>
        <div className={styles.story} ref={storyRef}>
          <div className={styles.stage}>
            {chapters.map((chapter, index) => (
              <ChapterContent key={chapter.company} index={index + 1} progress={progress} active={activeChapter === index + 1} reducedMotion={reducedMotion} />
            ))}
          </div>
        </div>
        <div className={styles.mobileScroller}>
          {chapters.map((chapter, index) => (
            <MobileChapterCard key={chapter.company} index={index + 1} reducedMotion={reducedMotion} />
          ))}
        </div>
      </section>
    </>
  );
}
