import styles from "./pages.module.css";

const TURN = { right: 0, out: -45, left: 180 };

/** Chunky arrow that matches the display font: → next, ↗ opens elsewhere, ← back. */
export default function Arrow({ to }: { to: keyof typeof TURN }) {
  return (
    <svg className={styles.arrow} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M2 12h17M12 4.5 19.5 12 12 19.5"
        transform={`rotate(${TURN[to]} 12 12)`}
        fill="none"
        stroke="currentColor"
        strokeWidth="4.6"
      />
    </svg>
  );
}
