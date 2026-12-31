import styles from "./PixelProject.module.css";

function Robot() {
  return (
    <>
      <path fill="var(--sky-blue)" d="M29 15V9h-2V5h2V3h6v2h2v4h-2v6M9 24H5v3H3v11h2v3h6m44-17h4v3h2v11h-2v3h-6" />
      <path fill="var(--off-white)" d="M17 14h30v2h5v3h3v5h2v16h-2v4h-4v3H39v4h-5v4h-5v3h-5V47h-9v-2h-4v-4H8V22h3v-5h6Z" />
      <path stroke="none" fill="var(--sky-blue)" d="M10 35h3v5h4v2h32v-3h4V25h2v15h-2v3h-4v2H37v4h-5v3h-5v-7H16v-2h-3v-4h-3Z" />
      <path fill="var(--heading-navy)" d="M19 23h26v2h3v3h2v7h-3v3H17v-3h-2v-8h4Z" />
      <path stroke="none" fill="var(--project-accent)" d="M21 33v-5h2v-2h5v2h2v5h-3v-4h-3v4Zm14 0v-5h2v-2h5v2h2v5h-3v-4h-3v4Z" />
      <path stroke="none" fill="var(--blue)" d="M30 5h4v4h-4Z" />
    </>
  );
}

function Heart() {
  return (
    <>
      <path fill="var(--medium-blue)" d="M32 16h3v-4h5V9h11v3h5v5h3v14h-3v5h-4v4h-4v4h-4v4h-5v4h-4v4h-6v-4h-4v-4h-5v-4h-4v-4h-4v-4H8v-5H5V17h3v-5h5V9h11v3h5v4Z" />
      <path stroke="none" fill="var(--blue)" d="M7 24h3v5h4v6h4v4h5v4h5v4h8v-4h5v-4h5v-4h4v-5h4V19h3v11h-3v5h-4v4h-4v4h-4v4h-5v4h-4v3h-2v-3h-4v-4h-5v-4h-4v-4h-4v-4h-4v-5H7Z" />
      <path fill="var(--off-white)" stroke="none" d="M11 23v-6h4v-3h7v3h-6v3h-2v3Z" />
      <path fill="var(--off-white)" strokeWidth="1.6" d="M1 29h18v-4h3v-5h3v-4h4v6h2v6h2v6h2v-5h3v-4h4v4h3v2h18v5H42v-2h-2v4h-3v5h-5v-4h-2v-6h-2v-6h-2v4h-3v3H1Z" />
    </>
  );
}

export default function ProjectArt({ project }: { project: "kira" | "femi" }) {
  return (
    <svg className={styles.art} viewBox="0 0 84 70" aria-hidden="true" shapeRendering="crispEdges">
      <g fill="var(--project-accent)">
        <path d="M8 11h3v4h4v3h-4v4H8v-4H4v-3h4ZM72 46h3v4h4v3h-4v4h-3v-4h-4v-3h4Z" />
        <path fill="var(--off-white)" d="M72 6h2v3h3v2h-3v3h-2v-3h-3V9h3ZM9 48h2v3h3v2h-3v3H9v-3H6v-2h3Z" />
        <path opacity=".5" d="M26 64h32v2H26Z" />
      </g>
      <g transform="translate(10 1)" stroke="var(--heading-navy)" strokeWidth="3">
        {project === "kira" ? <Robot /> : <Heart />}
      </g>
    </svg>
  );
}
