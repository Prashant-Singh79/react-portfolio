import { person } from "../data.js";
import { scrollToHash } from "../lib/motion.js";

export default function Nav() {
  return (
    <header className="nav">
      <a className="logo sticker" href="#top" onClick={(e) => scrollToHash(e, "#top")} aria-label="Back to top">
        <span className="logo-mark">&lt;/&gt;</span>
        {person.short}
      </a>
      <a className="copy-btn" href={person.resumeUrl} target="_blank" rel="noreferrer">
        Résumé ↗
      </a>
    </header>
  );
}
