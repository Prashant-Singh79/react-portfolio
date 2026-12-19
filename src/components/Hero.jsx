import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from "framer-motion";
import Stipple from "./Stipple.jsx";
import Statement from "./Statement.jsx";
import { hero } from "../data.js";
import { ease } from "../lib/motion.js";

function Token({ t, x, y, strong, p, i }) {
  // Tokens drift outward and fade as you scroll, each at its own pace.
  const k = 1 + (i % 3) * 0.35;
  const tx = useTransform(p, [0, 0.5], [0, x * 5 * k]);
  const ty = useTransform(p, [0, 0.5], [0, y * 2.5 * k - 40]);
  const o = useTransform(p, [0, 0.35], [1, 0]);
  return (
    <motion.span
      className={`token${strong ? " strong" : ""}`}
      style={{ left: `calc(50% + ${x}%)`, top: `${52 + y * 0.8}%`, x: tx, y: ty, opacity: o }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6 + i * 0.06, duration: 0.6, ease }}
    >
      {t}
    </motion.span>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const [w, setW] = useState(400);
  useEffect(() => {
    const fit = () => {
      const byHeight = (window.innerHeight - 320) * 0.8;
      setW(Math.round(Math.max(240, Math.min(window.innerWidth < 700 ? 300 : 420, byHeight))));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  // First the intro, then "That's me." takes its place above the same portrait.
  const introO = useTransform(p, [0.06, 0.16], [1, 0]);
  const introY = useTransform(p, [0.06, 0.16], [0, -40]);
  const meO = useTransform(p, [0.18, 0.28], [0, 1]);
  const meY = useTransform(p, [0.18, 0.28], [40, 0]);
  const extrasO = useTransform(p, [0, 0.14], [1, 0]);
  const faceS = useTransform(p, [0, 0.6], [1, 1.06]);
  // Third screen: portrait and heading leave, the statement swaps in on the same pinned screen.
  const outO = useTransform(p, [0.47, 0.55], [1, 0]);
  const outY = useTransform(p, [0.47, 0.55], [0, -40]);
  const stO = useTransform(p, [0.58, 0.68], [0, 1]);
  const stY = useTransform(p, [0.58, 0.68], [40, 0]);
  const [showStatement, setShowStatement] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > 0.6 && !showStatement) setShowStatement(true);
  });

  return (
    <section className="hero" ref={ref} id="top">
      <div className="hero-pin">
        <motion.div className="hero-a" style={{ opacity: outO, y: outY }}>
        <motion.div className="hero-head" style={{ opacity: introO, y: introY }}>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            {hero.title}
            <br />
            <span className="grey">{hero.title2}</span>
          </motion.h1>
          <motion.p className="hero-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.12 }}>
            {hero.sub}
          </motion.p>
        </motion.div>

        <motion.h2 className="hero-me" style={{ opacity: meO, y: meY }}>
          That's me.
          <br />
          <span>Here's how I work.</span>
        </motion.h2>

        {hero.tokens.map((tk, i) => (
          <Token key={tk.t} {...tk} p={p} i={i} />
        ))}

        <motion.div className="portrait" style={{ scale: faceS, width: w }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, ease, delay: 0.2 }}>
          <Stipple width={w} />

          <motion.div className="note" style={{ opacity: extrasO }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
              <p>{hero.note[0]}</p>
              <p>{hero.note[1]}</p>
              <svg viewBox="0 0 120 60" aria-hidden="true">
                <motion.path d="M6 8 C 30 50, 70 54, 108 36" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.3, duration: 0.8, ease }} />
                <motion.path d="M98 28 L 110 36 L 98 44" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} />
              </svg>
            </motion.div>
          </motion.div>

          <motion.div className="hi-wrap" style={{ opacity: extrasO }}>
            <motion.div
              className="hi sticker"
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              transition={{ delay: 1.4, type: "spring", stiffness: 260, damping: 14 }}
            >
              Hi, I'm Prashant <span className="wave">👋</span>
            </motion.div>
          </motion.div>
        </motion.div>
        </motion.div>

        <motion.div className="hero-b" style={{ opacity: stO, y: stY }}>
          <Statement show={showStatement} />
        </motion.div>
      </div>
    </section>
  );
}
