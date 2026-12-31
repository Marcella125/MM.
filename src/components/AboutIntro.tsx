import Image from "next/image";
import { Blocks, ChartColumn, Clapperboard, Cloud, CodeXml, MapPin, MousePointerClick, PencilLine } from "lucide-react";
import profileImage from "@/public/assets/profile.jpeg";
import SectionHeadingReveal from "./SectionHeadingReveal";
import SectionLabel from "./SectionLabel";
import styles from "./AboutIntro.module.css";

function NeuralIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5.5a3 3 0 0 0-6 0v.6a4 4 0 0 0-2 6.4 4 4 0 0 0 1.7 6.3A3.2 3.2 0 0 0 11 18Z" />
      <path d="M5 6a3 3 0 0 0 1.5 2.1M11 14a3 3 0 0 0-3-3M3 12.5l1.5 1" />
      <path d="M11 8h4l3-3m-7 7h10m-10 4h4l3 3" />
      <g fill="currentColor" stroke="none">
        <circle cx="18" cy="5" r="2" />
        <circle cx="21" cy="12" r="2" />
        <circle cx="18" cy="19" r="2" />
      </g>
    </svg>
  );
}

const interests = [
  ["Full-Stack Development", CodeXml],
  ["Artificial Intelligence", NeuralIcon],
  ["UI/UX Design", PencilLine],
  ["Cloud Computing", Cloud],
  ["Data & Analytics", ChartColumn],
  ["Software Architecture", Blocks],
  ["Interactive Web Experiences", MousePointerClick],
  ["Motion Design", Clapperboard],
] as const;

export default function AboutIntro() {
  return (
    <div className={styles.canvas}>
      <div className={styles.profile}>
        <header className={styles.heading}>
          <div className={styles.title}>
            <SectionLabel>Who I am</SectionLabel>
            <SectionHeadingReveal id="about-heading">About <span>me.</span></SectionHeadingReveal>
          </div>
          <p className={styles.bio}>
            <strong>I’m Marcella Moussa.</strong> I graduated from USEK in 2026 with a BSc in Computer Science.
            I design and build web apps, from the first sketch to the code that powers them.
          </p>
        </header>

        <figure className={styles.portrait}>
          <Image
            src={profileImage.src}
            width={1254}
            height={1254}
            sizes="(max-width: 700px) 72vw, (max-width: 1400px) 35vw, 500px"
            alt="Marcella Moussa"
          />
          <figcaption>
            <MapPin aria-hidden="true" /> Jounieh &amp; Kobayat, Lebanon
          </figcaption>
        </figure>

        <dl className={styles.stats}>
          <div><dt>Projects</dt><dd>6+</dd></div>
          <div><dt>Roles</dt><dd>3</dd></div>
          <div><dt>Computer Science</dt><dd>BSc</dd></div>
        </dl>
        <section className={styles.interests}>
          <h3>Interests</h3>
          <ul>
            {interests.map(([name, Icon]) => (
              <li key={name}><Icon aria-hidden="true" />{name}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
