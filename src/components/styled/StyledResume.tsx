import { RESUMES } from "@/data/site";
import Arrow from "./Arrow";
import StyledFrame, { GlassTitle, Shards, type ScreenProps } from "./StyledFrame";
import styles from "./pages.module.css";

export default function StyledResume(props: ScreenProps) {
  return (
    <StyledFrame {...props} name="resume" back={{ href: "/", label: "Menu" }}>
      <div className={styles.cornerEdge} aria-hidden="true" />
      <div className={styles.corner} aria-hidden="true" />
      <Shards at={[[83.4, 19, 76, 0, "pale"], [92, 37, 60, 10, "white"], [85.5, 56.5, 54, 100, "blue"]]} />
      <GlassTitle>Resume</GlassTitle>
      <ul className={styles.resumes}>
        {RESUMES.map((r) => (
          <li key={r.href}>
            <div>
              <h2>{r.title}</h2>
              <p>{r.detail}</p>
            </div>
            <div className={styles.buttons}>
              <a href={r.href} target="_blank" rel="noopener noreferrer" className={styles.button}>
                View PDF
                <Arrow to="out" />
                <span className="sr-only">: {r.title} (opens in a new tab)</span>
              </a>
              <a href={r.href} download={r.file} className={styles.button} data-kind="outline">
                Download<span className="sr-only"> {r.title}</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </StyledFrame>
  );
}
