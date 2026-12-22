"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const itemVariants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring", stiffness: 90, damping: 15 } },
};

// Never hold the page hostage: if the 3D scene hasn't reported in by now, carry on without it.
const READY_TIMEOUT_MS = 4000;

/* Pre-roll shown while the WebGL scene warms up. The bar eases toward 92%
 * on its own, then accelerates to 100% once the scene reports ready. */
export default function Preloader({ ready, onDone }) {
  const [value, setValue] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const isReady = ready || timedOut;

  useEffect(() => {
    const t = setTimeout(() => setTimedOut(true), READY_TIMEOUT_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let v = value;
    const tick = now => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (isReady) {
        v += (100 - v) * 6 * dt;
        if (v >= 99.4) v = 100;
      } else {
        v += (92 - v) * 1.7 * dt;
      }
      setValue(v);
      if (v < 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReady]);

  useEffect(() => {
    if (!(value >= 99.9 && isReady)) return;
    const leave = setTimeout(() => setLeaving(true), 140);
    const done = setTimeout(() => onDoneRef.current(), 140 + 520);
    return () => { clearTimeout(leave); clearTimeout(done); };
  }, [value, isReady]);

  const pct = Math.round(value);

  return (
    <div className={`gravity-loader${leaving ? " gravity-loader--leaving" : ""}`} role="status" aria-live="polite">
      <motion.div
        className="gravity-loader-inner"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.16, delayChildren: 0.1 } } }}
      >
        <motion.p className="gravity-loader-status" variants={itemVariants}>
          {pct < 100 ? "Getting your workspace ready" : "Welcome to Slick"}
        </motion.p>
        <motion.div className="gravity-loader-track" variants={itemVariants}>
          <div className="gravity-loader-fill" style={{ width: `${value}%` }} />
        </motion.div>
        <motion.p className="gravity-loader-count" variants={itemVariants}>
          {String(pct).padStart(3, "0")}%
        </motion.p>
      </motion.div>
    </div>
  );
}
