"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Radio, Smile, Square } from "lucide-react";
import { boostSeconds, useSound } from "./SoundProvider";
import styles from "./MessageRadio.module.css";

const messages = [
  "Look how far you’ve come, even on the days you felt stuck.",
  "You’re allowed to be a beginner at something you love.",
  "That idea you keep coming back to? Give it ten minutes today.",
  "Someone still remembers a kind thing you did.",
  "You can take a break and still be on your way.",
  "Your first draft only has to exist.",
  "There’s room for your way of doing things.",
  "One small step today is still a step forward.",
  "You’ve figured out hard things before. You can do it again.",
  "A good day can start halfway through.",
  "The world gets a little more interesting when you share what you make.",
  "You can be proud of yourself while you’re still learning.",
];

const storageKey = "mm:last-radio-message";

export default function MessageRadio() {
  const radio = useRef<HTMLDivElement>(null);
  const [channel, setChannel] = useState<number | null>(null);
  const { boostEndsAt, startBoost, stopBoost } = useSound();
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [remaining, setRemaining] = useState(boostSeconds);
  const playing = boostEndsAt !== null;

  async function toggleBoost() {
    if (playing || loading) {
      stopBoost();
      setLoading(false);
      return;
    }
    setRemaining(boostSeconds);
    setFailed(false);
    setLoading(true);
    try {
      await startBoost();
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (boostEndsAt === null) return;
    const timer = window.setInterval(() => {
      setRemaining(Math.max(0, Math.ceil((boostEndsAt - performance.now()) / 1000)));
    }, 200);
    return () => window.clearInterval(timer);
  }, [boostEndsAt]);

  useEffect(() => {
    function onVisibilityChange() {
      if (document.hidden) stopBoost();
    }
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      stopBoost();
    };
  }, [stopBoost]);

  useEffect(() => {
    const device = radio.current;
    if (!device) return;

    let previous = -1;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      if (!visible) return;

      if (previous === -1) {
        try {
          const saved = Number(localStorage.getItem(storageKey) ?? -1);
          if (Number.isInteger(saved) && saved >= 0 && saved < messages.length) previous = saved;
        } catch {
          // Without storage, avoid repeats within this page visit.
        }
      }

      // Pick uniformly from every message except the one just displayed.
      const count = previous < 0 ? messages.length : messages.length - 1;
      const choice = Math.floor(Math.random() * count);
      previous = previous >= 0 && choice >= previous ? choice + 1 : choice;
      setChannel(previous);
      try {
        localStorage.setItem(storageKey, String(previous));
      } catch {
        // The observer still remembers the previous message.
      }
    });
    observer.observe(device);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="radio" className={styles.section} aria-labelledby="radio-heading">
      <h2 id="radio-heading" className={styles.heading}>A little <span>boost.</span></h2>
      <div className={styles.radio} ref={radio} data-playing={playing}>
        <div className={styles.handle} aria-hidden="true" />
        <div className={styles.speaker} aria-hidden="true"><Smile /></div>
        <div className={styles.brand}>
          <strong><Radio aria-hidden="true" /> MM. RADIO</strong>
          <div className={styles.meter} aria-hidden="true">
            {[40, 70, 50, 95, 60, 80, 45, 100, 65, 85, 40, 70, 50].map((height, i) => (
              <i key={i} style={{ height: `${height}%`, animationDelay: `-${i * 0.17}s` }} />
            ))}
          </div>
          <span>{(88 + (channel ?? 0) * 1.8).toFixed(1)} FM</span>
        </div>
        <div className={`${styles.speaker} ${styles.rightSpeaker}`} aria-hidden="true"><Smile /></div>
        <div className={styles.display}>
          <p aria-live="polite" aria-atomic="true">
            {channel !== null && <span key={channel}>{messages[channel]}</span>}
          </p>
          <div className={styles.scale} aria-hidden="true">
            <i style={{ left: `${(channel ?? 0) * 100 / (messages.length - 1)}%` }} />
          </div>
        </div>
        <div className={styles.status}>
          <button
            type="button"
            onClick={toggleBoost}
            aria-label={playing || loading ? "Stop boost" : "Play 30-second boost"}
          >
            {playing || loading ? <Square aria-hidden="true" /> : <Play aria-hidden="true" />}
            {loading ? "Loading…" : playing ? "Stop" : failed ? "Retry" : "Play"}
            <span>0:{String(playing ? remaining : boostSeconds).padStart(2, "0")}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
