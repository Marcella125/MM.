"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { TradeGlobe, ResearchBook, KiraBot, PulseHeart, SportsCar, DripCup } from "./ProjectIcons";
import { AnimatePresence, motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import SectionHeadingReveal from "./SectionHeadingReveal";
import { useHydratedReducedMotion } from "./useHydratedReducedMotion";
import Link from "next/link";
import "@fontsource/jersey-10/latin-400.css";
import styles from "./PortfolioSections.module.css";

type ProjectDetails = {
  Icon: React.ComponentType;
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
  { Icon: TradeGlobe, index: "01", slug: "rong-xing", title: "Rong Xing", type: "Corporate website", copy: "Trading and business website", summary: "A responsive site introducing Rong Xing and its trading business.", tags: ["React", "Next.js", "GSAP"], website: "https://guanzhouronxing.com/" },
  { Icon: ResearchBook, index: "02", slug: "rushd", title: "Rushd", type: "Research & policy", copy: "Islamic ethics & technology", summary: "Readers can explore research in two languages, including right-to-left text.", tags: ["React", "Next.js", "RTL"], website: "https://rushd.center/" },
  { Icon: KiraBot, index: "03", slug: "kira", title: "Kira", type: "AI product", copy: "AI Knowledge Assistant", summary: "Kira answers questions using internal documentation and flags missing information.", tags: ["React", "FastAPI", "Azure AI"], descriptionHref: "/projects/kira" },
  { Icon: PulseHeart, index: "04", slug: "femi", title: "Femi", type: "Health technology", copy: "AI-Powered Health Platform", summary: "A PCOS companion for tracking cycles, symptoms and blood test results.", tags: ["React", "Express", "Gemini"], descriptionHref: "/projects/femi" },
  { Icon: SportsCar, index: "05", slug: "veltro", title: "Veltro", type: "Showroom & store", copy: "Car showroom and clothing store", summary: "Explore cars in a digital showroom and browse the clothing collection.", tags: ["Next.js", "TypeScript", "Three.js"], website: "https://marcella125.github.io/VELTRO/" },
  { Icon: DripCup, index: "06", slug: "drip", title: "Drip", type: "Coffee shop", copy: "Modern coffee shop website", summary: "A coffee shop website with a layout that adapts to phones and desktops.", tags: ["React", "Tailwind CSS", "TypeScript"], website: "https://marcella125.github.io/DRIP./" },
] as const;


const slide = {
  enter: (direction: number) => ({ x: direction * 55, opacity: 0 }),
  visible: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction * -40, opacity: 0, transition: { duration: 0.14 } }),
};

// The ticket edge and its clipping mask share a 540 × 244 coordinate system.
const ticketEdge = "M20 0H417V4H421V8H425V11H435V8H439V4H443V0H520V4H524V8H528V12H532V16H536V20H540V108C518 108 518 144 540 144V224H536V228H532V232H528V236H524V240H520V244H443V240H439V236H435V233H425V236H421V240H417V244H20V240H16V236H12V232H8V228H4V224H0V144C22 144 22 108 0 108V20H4V16H8V12H12V8H16V4H20Z";

function PixelNote() {
  return (
    <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <path d="M3 2h4V1h4v8h-1v1H7V7h2V4H6v1H5v5H4v1H1V8h2Z" />
    </svg>
  );
}

function ProjectCarousel() {
  const reducedMotion = useHydratedReducedMotion();
  const [{ index, direction }, setSlide] = useState({ index: 0, direction: 1 });
  const project = projects[index];
  const { Icon } = project;
  const footer = (
    <>
      <span>{project.descriptionHref ? "View project" : "Visit website"}</span>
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
            <svg className={styles.outline} viewBox="0 0 540 244" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <clipPath id="project-ticket" clipPathUnits="objectBoundingBox">
                  <path d={ticketEdge} transform="scale(0.001851852 0.004098361)" />
                </clipPath>
              </defs>
              <path d={ticketEdge} fill="none" stroke="currentColor" strokeWidth="7" />
            </svg>
            <div className={styles.ticket}>
              <div className={styles.category}>
                <span aria-hidden="true">{project.index}</span>
                {project.type}
              </div>
              <div className={styles.sticker} aria-hidden="true">
                <Icon />
              </div>
              <h3>{project.title}</h3>
              <p>{project.copy}</p>
            </div>
            <div className={styles.stub} aria-hidden="true">
              <PixelNote />
              <div className={styles.barcode} />
              <span>Project #{project.index}</span>
              <strong>{project.title}</strong>
              <svg viewBox="0 0 22 22" fill="currentColor">
                <path fillRule="evenodd" d="M7 0h8v2h3v2h2v3h2v8h-2v3h-2v2h-3v2H7v-2H4v-2H2v-3H0V7h2V4h2V2h3ZM7 2v2H4v3H2v8h2v3h3v2h8v-2h3v-3h2V7h-2V4h-3V2Z" />
                <path d="M8 6h2v1h2v2h2v1h2v2h-2v1h-2v2h-2v1H8Z" />
              </svg>
            </div>
            <div className={styles.details}>
              <p>{project.summary}</p>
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
