"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import SectionHeadingReveal from "./SectionHeadingReveal";
import { useHydratedReducedMotion } from "./useHydratedReducedMotion";
import Link from "next/link";
import styles from "./PortfolioSections.module.css";

type ProjectDetails = {
  index: string;
  slug: string;
  title: string;
  type: string;
  copy: string;
  summary: string;
  tags: readonly string[];
};

type Project = ProjectDetails & (
  | { descriptionHref: string; website?: never }
  | { descriptionHref?: never; website: string }
);

const projects: readonly Project[] = [
  { index: "01", slug: "rong-xing", title: "Rong Xing", type: "Corporate website", copy: "Trading and business website", summary: "A responsive site introducing Rong Xing and its trading business.", tags: ["React", "Next.js", "GSAP"], website: "https://guanzhouronxing.com/" },
  { index: "02", slug: "rushd", title: "Rushd", type: "Research & policy", copy: "Islamic ethics & technology", summary: "Readers can explore research in two languages, including right-to-left text.", tags: ["React", "Next.js", "RTL"], website: "https://rushd.center/" },
  { index: "03", slug: "kira", title: "Kira", type: "AI product", copy: "AI Knowledge Assistant", summary: "Kira answers questions using internal documentation and flags missing information.", tags: ["React", "FastAPI", "Azure AI"], descriptionHref: "/projects/kira" },
  { index: "04", slug: "femi", title: "Femi", type: "Health technology", copy: "AI-Powered Health Platform", summary: "A PCOS companion for tracking cycles, symptoms and blood test results.", tags: ["React", "Express", "Gemini"], descriptionHref: "/projects/femi" },
  { index: "05", slug: "veltro", title: "Veltro", type: "Showroom & store", copy: "Car showroom and clothing store", summary: "Explore cars in a digital showroom and browse the clothing collection.", tags: ["Next.js", "TypeScript", "Three.js"], website: "https://marcella125.github.io/VELTRO/" },
  { index: "06", slug: "drip", title: "Drip", type: "Coffee shop", copy: "Modern coffee shop website", summary: "A coffee shop website with a layout that adapts to phones and desktops.", tags: ["React", "Tailwind CSS", "TypeScript"], website: "https://marcella125.github.io/DRIP./" },
] as const;


const slide = {
  enter: (direction: number) => ({ x: direction * 55, opacity: 0 }),
  visible: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction * -40, opacity: 0, transition: { duration: 0.14 } }),
};

function ProjectCarousel() {
  const reducedMotion = useHydratedReducedMotion();
  const [{ index, direction }, setSlide] = useState({ index: 0, direction: 1 });
  const project = projects[index];
  const footer = (
    <>
      <span>{project.summary}</span>
      <ArrowUpRight aria-hidden="true" />
    </>
  );

  function navigate(step: number) {
    setSlide((current) => ({
      index: (current.index + step + projects.length) % projects.length,
      direction: step,
    }));
  }

  return (
    <div
      className={styles.carousel}
      role="group"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const step = event.key === "ArrowRight" ? 1 : -1;
        // Keep focus in the carousel when replacing the active link.
        if (event.target instanceof Element && event.target.closest("a")) {
          const buttons = event.currentTarget.querySelectorAll("button");
          buttons[step === 1 ? 1 : 0].focus({ preventScroll: true });
        }
        navigate(step);
      }}
    >
      <button type="button" className={styles.arrow} aria-label="Previous project" onClick={() => navigate(-1)}>
        <ArrowLeft aria-hidden="true" />
      </button>
      <motion.div
        className={styles.frame}
        aria-live="polite"
        aria-atomic="true"
        onPanEnd={(_, { offset }) => {
          if (Math.abs(offset.x) > Math.max(48, Math.abs(offset.y))) {
            navigate(offset.x < 0 ? 1 : -1);
          }
        }}
      >
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          <motion.article
            key={project.slug}
            className={styles.project}
            data-project-index={project.index}
            data-project-slug={project.slug}
            aria-label={project.index + " of " + projects.length}
            custom={direction}
            variants={reducedMotion ? undefined : slide}
            initial="enter"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.category}>{project.type}</div>
            <div className={styles.details}>
              <h3>{project.title}</h3>
              <p>{project.copy}</p>
              <ul className={styles.tags}>
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
            {project.descriptionHref ? (
              <Link className={styles.cta} href={project.descriptionHref} aria-label={`Explore ${project.title} project`}>
                {footer}
              </Link>
            ) : (
              <a className={styles.cta} href={project.website} target="_blank" rel="noopener noreferrer"
                aria-label={`Visit ${project.title} website (opens in a new tab)`}>
                {footer}
              </a>
            )}
          </motion.article>
        </AnimatePresence>
      </motion.div>
      <button type="button" className={styles.arrow} aria-label="Next project" onClick={() => navigate(1)}>
        <ArrowRight aria-hidden="true" />
      </button>
      <div className={styles.counter} aria-hidden="true">
        <strong>{project.index}</strong>
        <span><motion.i animate={{ scaleX: (index + 1) / projects.length }} transition={{ duration: reducedMotion ? 0 : 0.4 }} /></span>
        {String(projects.length).padStart(2, "0")}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const reducedMotion = useHydratedReducedMotion();

  return (
    <section className={styles.projectsSection} id="projects" aria-labelledby="projects-heading">
      <div className={styles.inner}>
        <motion.header
          className={styles.sectionHeading}
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <SectionLabel>Selected work</SectionLabel>
            <SectionHeadingReveal id="projects-heading">
              Some of the things <span>I&apos;ve built.</span>
            </SectionHeadingReveal>
          </div>
          <p className={styles.lede}>
            Websites and applications built with clean interfaces, thoughtful interactions, and solid engineering.
          </p>
        </motion.header>

        <ProjectCarousel />
      </div>
    </section>
  );
}
