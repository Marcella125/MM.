"use client";

import {
  Children,
  type CSSProperties,
  type ReactNode,
  useLayoutEffect,
  useRef,
} from "react";
import {
  motion,
  type MotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { StoryScrollProvider } from "./StoryScroll";
import { useHydratedReducedMotion } from "./useHydratedReducedMotion";
import styles from "./CinematicSectionStack.module.css";

const sectionIds = ["work", "about", "projects", "skills", "radio", "contact"];
const scrollTargets = ["work", "about", "experience", "projects", "skills", "radio", "contact"];
const positionKey = "mm:homepage-position";
const sceneDurations: number[] = [1.35, 4.3, 5, 1.4, 1, 0];
const totalScrollUnits = sceneDurations.reduce((sum, duration) => sum + duration, 0);
const sceneStarts = sceneDurations.map((_, index) =>
  sceneDurations.slice(0, index).reduce((sum, duration) => sum + duration, 0),
);
const transitionUnits = 0.72;
const homeTransitionUnits = 1.15;
const scrollSpring = { stiffness: 118, damping: 27, mass: 0.34, restDelta: 0.0005 };

function CinematicPanel({
  children,
  index,
  progress,
  storyProgressSource = progress,
}: {
  children: ReactNode;
  index: number;
  progress: MotionValue<number>;
  storyProgressSource?: MotionValue<number>;
}) {
  const reducedMotion = useHydratedReducedMotion();
  const arrivalEnd = sceneStarts[index] / totalScrollUnits;
  const arrivalStart = index === 0
    ? -0.001
    : Math.max(
        0,
        (sceneStarts[index] - (index === 1 ? homeTransitionUnits : transitionUnits)) / totalScrollUnits,
      );
  const nextArrivalEnd = index === sceneStarts.length - 1
    ? 1.001
    : sceneStarts[index + 1] / totalScrollUnits;
  const departureStart = index === sceneStarts.length - 1
    ? 1.001
    : Math.max(
        arrivalEnd,
        nextArrivalEnd - (index === 0 ? homeTransitionUnits : transitionUnits) / totalScrollUnits,
      );
  const departureEnd = nextArrivalEnd;
  const arrivalFadeStart = (arrivalStart + arrivalEnd) / 2;
  const departureFadeEnd = (departureStart + departureEnd) / 2;
  const storyEnd = Math.max(
    arrivalEnd + 0.001,
    departureStart - 0.05 / totalScrollUnits,
  );
  const storyProgress = useTransform(
    storyProgressSource,
    [
      index === 0 ? departureStart : arrivalEnd,
      index === 0 ? departureEnd : storyEnd,
    ],
    [0, 1],
    { clamp: true },
  );

  const y = useTransform(
    progress,
    [arrivalStart, arrivalEnd],
    index < 2 ? ["0%", "0%"] : ["102%", "0%"],
  );
  const opacity = useTransform(
    progress,
    index === 0 ? [departureStart, departureFadeEnd] : [arrivalFadeStart, arrivalEnd],
    index === 0 ? [1, 0] : [0, 1],
  );
  const reducedOpacity = useTransform(
    progress,
    index === 0
      ? [departureStart, departureFadeEnd]
      : index === sceneStarts.length - 1
        ? [arrivalFadeStart, arrivalEnd]
        : [arrivalFadeStart, arrivalEnd, departureStart, departureFadeEnd],
    index === 0 ? [1, 0] : index === sceneStarts.length - 1 ? [0, 1] : [0, 1, 1, 0],
  );
  const panelPointerEvents = useTransform(progress, (value) => {
    const entered = index === 0 || value >= (arrivalStart + arrivalEnd) / 2;
    const left = index !== sceneStarts.length - 1 && value >= (departureStart + departureEnd) / 2;
    return entered && !left ? "auto" : "none";
  });
  const entryScale = useTransform(
    progress,
    [arrivalStart, arrivalEnd],
    index === 0 ? [1, 1] : [0.965, 1],
  );
  const exitScale = useTransform(
    progress,
    [departureStart, departureEnd],
    index === sceneStarts.length - 1 ? [1, 1] : [1, 0.972],
  );
  const exitFilter = useTransform(
    progress,
    [departureStart, departureEnd],
    index === sceneStarts.length - 1
      ? ["brightness(1)", "brightness(1)"]
      : ["brightness(1)", "brightness(0.88)"],
  );

  return (
    <motion.div
      className={styles.panel}
      data-stack-panel={sectionIds[index]}
      style={{
        y,
        opacity: index === 0
          ? reducedMotion ? reducedOpacity : undefined
          : reducedMotion ? reducedOpacity : opacity,
        pointerEvents: panelPointerEvents,
        scale: entryScale,
        zIndex: index + 1,
      }}
    >
      <motion.div
        className={styles.surface}
        style={{ scale: exitScale, filter: exitFilter }}
      >
        <StoryScrollProvider progress={storyProgress}>
          {children}
        </StoryScrollProvider>
      </motion.div>
    </motion.div>
  );
}

export default function CinematicSectionStack({ children }: { children: ReactNode }) {
  const items = Children.toArray(children);
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, scrollSpring);

  useLayoutEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    const clearance = () => parseFloat(getComputedStyle(stack).getPropertyValue("--header-clearance")) || 0;

    // A menu hash can be several sections behind the actual reading position.
    function savePosition() {
      const line = clearance();
      let id = "work";
      let progress = 0;
      for (const name of scrollTargets) {
        const rect = document.getElementById(name)?.getBoundingClientRect();
        if (!rect || rect.top > line) continue;
        id = name;
        progress = rect.height ? (line - rect.top) / rect.height : 0;
      }
      try {
        sessionStorage.setItem(positionKey, JSON.stringify({ url: location.href, id, progress }));
      } catch {
        // Storage may be disabled. Leave native scroll restoration enabled.
      }
    }

    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const reload = navigation?.type === "reload";
    let id = reload ? "" : location.hash.slice(1);
    let progress = 0;
    try {
      const saved = JSON.parse(sessionStorage.getItem(positionKey) ?? "null");
      sessionStorage.removeItem(positionKey);
      if (reload && saved?.url === location.href && Number.isFinite(saved.progress)) {
        id = saved.id;
        progress = saved.progress;
      }
    } catch {
      // A fresh visit can still use its section link.
    }

    const target = scrollTargets.includes(id) ? document.getElementById(id) : null;
    const initialUrl = location.href;
    let cancelled = false;
    function restore() {
      if (!target || cancelled || location.href !== initialUrl) return;
      const rect = target.getBoundingClientRect();
      const top = window.scrollY + rect.top + progress * rect.height - clearance();
      window.scrollTo({ top, behavior: reload ? "instant" : "auto" });
    }

    function cancel() { cancelled = true; }
    const events = ["wheel", "touchstart", "pointerdown", "keydown", "pagehide"];
    events.forEach(event => window.addEventListener(event, cancel, { passive: true }));
    window.addEventListener("pagehide", savePosition);
    window.addEventListener("load", restore);
    if (reload) restore();
    void document.fonts.ready.then(restore);

    return () => {
      cancel();
      events.forEach(event => window.removeEventListener(event, cancel));
      window.removeEventListener("pagehide", savePosition);
      window.removeEventListener("load", restore);
    };
  }, []);

  const stackStyle = {
    "--stack-scroll-units": totalScrollUnits + 1,
  } as CSSProperties;

  return (
    <div className={styles.stack} ref={stackRef} style={stackStyle}>
      <div className={styles.viewport}>
        {items.map((child, index) => (
          <CinematicPanel
            index={index}
            key={sectionIds[index] ?? index}
            progress={smoothProgress}
            storyProgressSource={index === 1 ? scrollYProgress : smoothProgress}
          >
            {child}
          </CinematicPanel>
        ))}
      </div>
    </div>
  );
}
