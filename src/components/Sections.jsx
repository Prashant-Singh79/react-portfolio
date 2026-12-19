import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ways, career, work, skills, person } from "../data.js";
import { ease, reveal, scrollToHash } from "../lib/motion.js";
import { useCopy } from "../lib/useCopy.js";

const view = { once: true, margin: "-12% 0px" };

function Art({ kind }) {
  if (kind === "blocks")
    return (
      <div className="art art-blocks">
        {["Button", "Input", "Table", "Modal"].map((b, i) => (
          <motion.span key={b} initial={{ y: -40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={view} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 + i * 0.12 }}>
            {`<${b} />`}
          </motion.span>
        ))}
      </div>
    );
  if (kind === "form")
    return (
      <div className="art art-form">
        <code>{`{ "type": "plan", "fields": 3 }`}</code>
        <span className="arrow">↓</span>
        {[0, 1, 2].map((i) => (
          <motion.span key={i} className="field" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={view} transition={{ duration: 0.5, ease, delay: 0.3 + i * 0.15 }} />
        ))}
      </div>
    );
  if (kind === "review")
    return (
      <div className="art art-review">
        <span className="chip chip-outline faded">✕ looks fine to me</span>
        <motion.span className="chip chip-lime" initial={{ scale: 0.4, opacity: 0, rotate: -10 }} whileInView={{ scale: 1, opacity: 1, rotate: -3 }} viewport={view} transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.3 }}>
          ✓ approved
        </motion.span>
      </div>
    );
  return (
    <div className="art art-team">
      {["PS", "A", "R"].map((a, i) => (
        <motion.span key={a} className={i === 0 ? "lead" : ""} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={view} transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.15 + i * 0.12 }}>
          {a}
        </motion.span>
      ))}
      <span className="chip chip-outline small">2–3 devs</span>
    </div>
  );
}

export function Ways() {
  return (
    <section className="section">
      <motion.h2 className="sec-title" {...reveal}>
        How I work.
        <br />
        <span className="grey">Small habits, calm releases.</span>
      </motion.h2>
      <div className="ways">
        {ways.map((w, i) => (
          <motion.article key={w.no} className="way" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ duration: 0.7, ease, delay: (i % 2) * 0.08 }}>
            <Art kind={w.art} />
            <span className="num sticker">{w.no}</span>
            <h3>{w.title}</h3>
            <p>{w.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function Career() {
  return (
    <section className="section" id="career">
      <motion.h2 className="sec-title" {...reveal}>
        Where I've worked.
        <br />
        <span className="grey">Two companies, four roles.</span>
      </motion.h2>
      <div className="career">
        {career.map((c, i) => (
          <motion.article key={c.company} className={`job job-${c.color}`} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ duration: 0.7, ease, delay: i * 0.08 }}>
            <p className="job-years">{c.years}</p>
            <h3>{c.company}</h3>
            <p className="job-role">{c.role}</p>
            <p className="job-text">{c.text}</p>
            <div className="tags">
              {c.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function WorkArt({ kind }) {
  if (kind === "phone")
    return (
      <div className="w-phone">
        <p className="w-k">Today</p>
        <p className="w-big">₹4,860</p>
        <p className="w-ok">↑ ₹620 profit</p>
        {["Masala chai × 42", "Samosa × 30", "Bun maska × 18"].map((x) => (
          <span key={x}>{x}</span>
        ))}
        <b>Print receipt</b>
      </div>
    );
  return (
    <div className="w-crm">
      <div className="w-bar" />
      {[78, 54, 66, 40].map((h, i) => (
        <motion.span key={i} style={{ height: `${h}%` }} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={view} transition={{ duration: 0.6, ease, delay: 0.2 + i * 0.1 }} />
      ))}
    </div>
  );
}

export function Work() {
  return (
    <section className="section" id="work">
      <motion.h2 className="sec-title" {...reveal}>
        Selected work.
        <br />
        <span className="grey">At work and on my own.</span>
      </motion.h2>
      <div className="work">
        {work.map((w, i) => (
          <motion.article key={w.name} className="work-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ duration: 0.7, ease, delay: i * 0.08 }}>
            <div className="work-art">
              <span className="sticker tag">{w.tag}</span>
              <WorkArt kind={w.art} />
            </div>
            <div className="work-meta">
              <h3>{w.name}</h3>
              <span className="mono">0{i + 1}</span>
            </div>
            <p>{w.text}</p>
            <div className="tags">
              {w.stack.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  const row = [...skills, ...skills];
  return (
    <section className="skills" aria-label="Skills">
      <div className="marquee">
        <div className="marquee-track">
          {row.map((s, i) => (
            <span key={i} className={`sticker skill s${i % 4}`}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Clock() {
  const fmt = () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 20000);
    return () => clearInterval(id);
  }, []);
  const h = Number(t.slice(0, 2));
  const status = h >= 10 && h < 19 ? "shipping" : h >= 19 && h < 23 ? "side projects" : "offline";
  return (
    <div className="clock">
      <div className="clock-top">
        <span>India · IST</span>
        <span className="chip chip-pink small">home base</span>
      </div>
      <p className="clock-time">{t}</p>
      <span className="clock-status">● {status}</span>
    </div>
  );
}

export function Footer() {
  const [copied, copy] = useCopy(person.email);
  return (
    <footer className="footer" id="contact">
      <div className="footer-in">
        <motion.h2 {...reveal}>
          Have something to build?
          <br />
          <span>Let's talk. I reply within a day.</span>
        </motion.h2>
        <div className="footer-grid">
          <Clock />
          <button type="button" className="mail" onClick={copy}>
            <span className="mail-text">
              <span className="mail-k">Email me</span>
              <span className="mail-v">
                {person.email.split("@")[0]}
                <wbr />@{person.email.split("@")[1]}
              </span>
            </span>
            <span className={`mail-btn${copied ? " done" : ""}`}>{copied ? "Copied ✓" : "Copy"}</span>
          </button>
        </div>
        <div className="footer-links">
          <div>
            <a className="sticker" href={person.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a className="sticker" href={person.githubUrl} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
          <a className="sticker" href="#top" onClick={(e) => scrollToHash(e, "#top")}>
            ↑ Back to top
          </a>
        </div>
        <p className="footer-small">© {new Date().getFullYear()} {person.name}</p>
      </div>
    </footer>
  );
}
