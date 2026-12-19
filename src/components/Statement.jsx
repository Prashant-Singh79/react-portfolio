import { motion } from "framer-motion";
import { statement } from "../data.js";
import { ease } from "../lib/motion.js";

function Line({ parts, className, show }) {
  let chip = 0;
  return (
    <p className={className}>
      {parts.map((p, i) =>
        p.chip ? (
          <motion.span
            key={i}
            className={`chip chip-${p.kind}`}
            initial={{ opacity: 0, scale: 0.5, rotate: (chip++ % 2 ? 8 : -8) }}
            animate={show ? { opacity: 1, scale: 1, rotate: p.kind === "logo" || p.kind === "outline" ? 0 : chip % 2 ? -3 : 3 } : {}}
            transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.15 + i * 0.05 }}
          >
            {p.chip}
          </motion.span>
        ) : (
          <motion.span
            key={i}
            initial={{ opacity: 0.12 }}
            animate={show ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, ease, delay: i * 0.05 }}
          >
            {p.text}
          </motion.span>
        ),
      )}
    </p>
  );
}

export default function Statement({ show }) {
  return (
    <div className="statement">
      <Line parts={statement.lead} className="statement-lead" show={show} />
      <Line parts={statement.big} className="statement-big" show={show} />
    </div>
  );
}
