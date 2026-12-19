import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { steps, requests, team } from "../data.js";
import { ease } from "../lib/motion.js";

// Where each request card lands first (x%, y%, tilt).
const SCATTER = [
  [4, 6, -4], [38, 2, 3], [66, 8, -2], [10, 34, 2], [42, 30, -3],
  [70, 36, 4], [2, 62, -2], [34, 60, 3], [62, 64, -4], [24, 82, 2],
];
const LANES = [3, 36, 69]; // x% of each team lane in the Lead step
const spring = { type: "spring", stiffness: 140, damping: 20 };

const AI_CODE = [
  "describe('<DataTable />', () => {",
  "  it('sorts by any column', …)",
  "  it('shows an empty state', …)",
  "  it('is keyboard friendly', …)",
  "});",
];

function useIsPhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(max-width: 760px)");
    const on = () => setPhone(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return phone;
}

export default function Process() {
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  const phone = useIsPhone();
  const last = steps.length - 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(Math.min(last, Math.max(0, Math.floor(v * (steps.length + 0.2))))));

  const s = steps[step];
  const perOwner = [0, 0, 0];

  return (
    <section className="process" ref={ref} style={{ height: `${steps.length * 105}vh` }}>
      <div className="process-pin">
        <h2 className="process-title">
          One sprint,
          <br />
          <span className="grey">how I work:</span> start to finish.
        </h2>

        <div className="steps" role="list">
          {steps.map((x, i) => (
            <span key={x.id} role="listitem" className={`step${i === step ? " on" : ""}${i < step ? " past" : ""}`}>
              <i>{x.icon}</i>
              {i === step && (
                <motion.b layoutId="step-name" transition={spring}>
                  {x.name}
                </motion.b>
              )}
            </span>
          ))}
        </div>

        <div className="window">
          <div className="window-bar">
            <span className="dots">
              <i />
              <i />
              <i />
            </span>
            <span className="window-title">One sprint · sample work</span>
            <AnimatePresence mode="wait">
              <motion.span key={s.badge} className="window-badge" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.25 }}>
                {s.badge}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="window-body">
            {/* Lead: one lane per person */}
            <AnimatePresence>
              {step === 1 &&
                team.map((t, i) => (
                  <motion.div
                    key={t.short}
                    className="lane"
                    style={{ left: `${LANES[i]}%` }}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease, delay: i * 0.08 }}
                  >
                    <span className={`avatar${i === 0 ? " lead" : ""}`}>{t.short}</span>
                    <span className="lane-name">
                      <b>{i === 0 ? t.name : phone ? `Dev ${i}` : `${t.name} ${i}`}</b>
                      <em>{t.role}</em>
                    </span>
                  </motion.div>
                ))}
            </AnimatePresence>

            {requests.map((r, i) => {
              const [sx, y, rot] = SCATTER[i];
              const x = phone ? sx * 0.75 : sx;
              let anim;
              if (step === 0) anim = { left: `${x}%`, top: `${y}%`, rotate: rot, opacity: 1, scale: 1 };
              else if (step === 1 && r.keep) {
                const row = perOwner[r.owner]++;
                anim = { left: `${LANES[r.owner]}%`, top: `${26 + row * 34}%`, rotate: 0, opacity: 1, scale: 1 };
              } else anim = { left: `${x}%`, top: `${y}%`, rotate: rot, opacity: 0, scale: 0.92 };
              return (
                <motion.div key={r.from} className={`req${step === 1 ? " in-lane" : ""}`} initial={false} animate={anim} transition={{ ...spring, delay: step === 0 ? i * 0.03 : 0 }}>
                  <p className="req-from">{r.from}</p>
                  <p>{r.text}</p>
                </motion.div>
              );
            })}

            <AnimatePresence>
              {step === 2 && (
                <motion.div key="ai" className="ai" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={spring}>
                  <div className="ai-prompt">
                    <span className="ai-spark">✦</span>
                    Write tests for &lt;DataTable /&gt;: sorting, empty state, keyboard.
                  </div>
                  <pre className="ai-code">
                    {AI_CODE.map((l, i) => (
                      <motion.span key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.14 }}>
                        {l}
                        {"\n"}
                      </motion.span>
                    ))}
                  </pre>
                  <div className="ai-review">
                    {[
                      ["lime", "✓ edge cases covered"],
                      ["outline", "✎ 2 lines changed by me"],
                      ["blue", "✓ approved by a human"],
                    ].map(([k, t], i) => (
                      <motion.span key={t} className={`chip chip-${k}`} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1, rotate: i % 2 ? 2 : -2 }} transition={{ type: "spring", stiffness: 300, damping: 16, delay: 1 + i * 0.15 }}>
                        {t}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="ship" className="ship" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <motion.div className="pr" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
                    <p className="pr-k">Pull request #214</p>
                    <p className="pr-t">Search, one table, config forms, responsive fixes</p>
                    {[
                      ["Code review", "2 approvals"],
                      ["Tests", "312 / 312"],
                      ["QA on device", "passed"],
                    ].map(([a, b], i) => (
                      <motion.div key={a} className="pr-row" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.12 }}>
                        <span className="tick">✓</span>
                        {a}
                        <em>{b}</em>
                      </motion.div>
                    ))}
                    <motion.div className="pr-merge" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, type: "spring", stiffness: 300, damping: 18 }}>
                      Merged → production
                    </motion.div>
                  </motion.div>
                  <div className="ship-results">
                    {requests
                      .filter((r) => r.keep)
                      .map((r, i) => (
                        <motion.span
                          key={r.result}
                          className={`chip chip-${["lime", "blue", "pink", "outline", "lime"][i]}`}
                          initial={{ opacity: 0, scale: 0.4, rotate: i % 2 ? 10 : -10 }}
                          animate={{ opacity: 1, scale: 1, rotate: i % 2 ? 2 : -2 }}
                          transition={{ type: "spring", stiffness: 280, damping: 15, delay: 0.8 + i * 0.1 }}
                        >
                          {r.result}
                        </motion.span>
                      ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.p key={s.id} className="caption" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            <b>{s.caption[0]}</b> {s.caption[1]}
          </motion.p>
        </AnimatePresence>
      </div>
    </section>
  );
}
