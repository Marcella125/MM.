import Image from "next/image";
import { Blocks, BrainCircuit, ChartColumn, Cloud, CodeXml, MapPin, MousePointerClick, PencilLine } from "lucide-react";
import { assetPath } from "@/src/lib/paths";
import SectionHeadingReveal from "./SectionHeadingReveal";
import SectionLabel from "./SectionLabel";
import styles from "./AboutIntro.module.css";

const interests = [
  ["Full-Stack Development", CodeXml],
  ["Artificial Intelligence", BrainCircuit],
  ["UI/UX Design", PencilLine],
  ["Cloud Computing", Cloud],
  ["Data & Analytics", ChartColumn],
  ["Software Architecture", Blocks],
  ["Interactive Web Experiences", MousePointerClick],
] as const;

export default function AboutIntro() {
  return (
    <div className={styles.canvas}>
      <div className={styles.profile}>
        <header className={styles.heading}>
          <SectionLabel>Who I am</SectionLabel>
          <SectionHeadingReveal id="about-heading">About <span>me.</span></SectionHeadingReveal>
          <p className={styles.bio}>
            <strong>I’m Marcella Moussa,</strong> a Computer Science graduate from USEK.
            I design and build web apps, from the first sketch to the code that powers them.
          </p>
        </header>

        <figure className={styles.portrait}>
          <Image
            src={assetPath("/assets/profile.jpeg")}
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
