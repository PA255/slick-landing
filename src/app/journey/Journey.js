"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useTransform,
} from "motion/react";
import {
  X,
  Check,
  Upload,
  ShieldCheck,
  Clock,
  CalendarDays,
  MessagesSquare,
  TrendingUp,
  Users,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { BeforeScene, AfterScene, EngagementMockup, PayrollMockup } from "./scenes";

const EASE_OUT = [0.16, 1, 0.3, 1];

// Visuals are drawn on a fixed design canvas and scaled to fit the stage.
// Cards themselves stay within ~520×420 of it, so that's what has to fit.
const DESIGN_W = 560;
const DESIGN_H = 440;
const CONTENT_W = 520;
const CONTENT_H = 420;

/* ─── Step visuals ───────────────────────────────────────── */

function SceneFrame({ children, dark = false }) {
  return <div className={`jv-scene${dark ? " jv-scene--dark" : ""}`}>{children}</div>;
}

function SetupVisual() {
  const tasks = [
    { Icon: Upload, label: "Import employees", meta: "48 people from Excel" },
    { Icon: ShieldCheck, label: "Set roles & access", meta: "CEO · Admin · HR · Manager" },
    { Icon: Clock, label: "Set office hours", meta: "9:30 – 6:30 · 10 min grace" },
    { Icon: CalendarDays, label: "Add leave policy", meta: "Casual · Sick · Earned · 2 levels" },
  ];
  return (
    <div className="jv-card jv-setup">
      <div className="jv-card-head">
        <div>
          <p className="jv-overline">Workspace setup</p>
          <p className="jv-card-title">Acme Corp</p>
        </div>
        <span className="jv-pill jv-pill--green">Live</span>
      </div>
      <div className="jv-progress">
        <motion.div
          className="jv-progress-fill"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.6, ease: EASE_OUT, delay: 0.2 }}
        />
      </div>
      <ul className="jv-tasks">
        {tasks.map(({ Icon, label, meta }, i) => (
          <motion.li
            key={label}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT, delay: 0.25 + i * 0.22 }}
          >
            <span className="jv-task-icon"><Icon size={16} /></span>
            <span className="jv-task-text">
              <strong>{label}</strong>
              <span>{meta}</span>
            </span>
            <motion.span
              className="jv-task-check"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.3, visualDuration: 0.3, delay: 0.55 + i * 0.22 }}
            >
              <Check size={13} strokeWidth={3} />
            </motion.span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function LeaveVisual() {
  const [approved, setApproved] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setApproved(true), 1400);
    return () => clearTimeout(t);
  }, []);
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <div className="jv-leave">
      <div className="jv-card">
        <div className="jv-card-head">
          <div className="jv-person">
            <span className="jv-avatar" style={{ background: "#dcfce7", color: "#16a34a" }}>PM</span>
            <div>
              <p className="jv-card-title">Priya Mehta</p>
              <p className="jv-muted">Casual leave · 12 – 14 Nov · 3 days</p>
            </div>
          </div>
        </div>
        <p className="jv-quote">&ldquo;Family function out of town — handing over to Rohit.&rdquo;</p>
        <div className="jv-chips">
          <span>Casual <b>6 left</b></span>
          <span>Sick <b>4 left</b></span>
          <span>Annual <b>12 left</b></span>
        </div>
        <div className="jv-actions">
          <AnimatePresence mode="wait" initial={false}>
            {approved ? (
              <motion.span
                key="done"
                className="jv-approved"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", bounce: 0.2, visualDuration: 0.35 }}
              >
                <CheckCircle2 size={16} /> Manager ✓ → HR ✓ · Priya notified
              </motion.span>
            ) : (
              <motion.span key="ask" className="jv-ask" exit={{ opacity: 0, scale: 0.96 }}>
                <span className="jv-btn jv-btn--ghost">Decline</span>
                <span className="jv-btn jv-btn--primary">Approve</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div className="jv-card jv-calendar">
        <p className="jv-overline">Team availability this week</p>
        <div className="jv-cal-row">
          {days.map((d, i) => (
            <div key={i} className="jv-cal-day">
              <span>{d}</span>
              <i className={i === 2 || i === 3 || i === 4 ? "is-off" : i > 4 ? "is-weekend" : ""} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PayrollVisual() {
  return <SceneFrame><PayrollMockup /></SceneFrame>;
}

function CultureVisual() {
  return (
    <div className="jv-culture">
      <EngagementMockup />
      <motion.div
        className="jv-card jv-wallet"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.35 }}
      >
        <span className="jv-wallet-icon"><MessagesSquare size={18} /></span>
        <div>
          <p className="jv-card-title">#product-team</p>
          <p className="jv-muted">Rohit: Release notes are up 🚀</p>
        </div>
      </motion.div>
    </div>
  );
}

function InsightsVisual() {
  const bars = [92, 96, 88, 94, 97, 61, 40];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <div className="jv-card jv-insights">
      <div className="jv-card-head">
        <div>
          <p className="jv-overline">Attendance · this week</p>
          <p className="jv-card-title">94% average</p>
        </div>
        <span className="jv-pill jv-pill--indigo"><TrendingUp size={13} /> +3.2%</span>
      </div>
      <div className="jv-kpis">
        <div><b>88%</b><span>On time</span></div>
        <div><b>3</b><span>Pending approvals</span></div>
        <div><b>11</b><span>On leave</span></div>
      </div>
      <div className="jv-chart">
        {bars.map((h, i) => (
          <div key={i} className="jv-bar-col">
            <motion.div
              className={`jv-bar${i > 4 ? " jv-bar--weekend" : ""}`}
              style={{ height: `${h}%` }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.15 + i * 0.07 }}
            />
            <span>{days[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultVisual() {
  const rows = [
    ["Attendance", "Paper register", "Geo-fenced check-in"],
    ["Leave", "Chat threads", "Approval chains"],
    ["Payroll", "Spreadsheets", "LOP & payslips, automatic"],
    ["Exit", "Email chains", "Clearance & FnF tracked"],
  ];
  return (
    <div className="jv-card jv-result">
      <div className="jv-result-head">
        <span />
        <span className="jv-overline">Before</span>
        <span className="jv-overline jv-overline--brand">With Slick</span>
      </div>
      {rows.map(([area, before, after], i) => (
        <motion.div
          key={area}
          className="jv-result-row"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT, delay: 0.1 + i * 0.12 }}
        >
          <strong>{area}</strong>
          <span className="jv-before"><X size={13} strokeWidth={3} /> {before}</span>
          <span className="jv-after"><Check size={13} strokeWidth={3} /> {after}</span>
        </motion.div>
      ))}
      <div className="jv-result-foot">
        <Users size={15} /> Attendance · Leave · Payroll · Exit — one workspace
      </div>
    </div>
  );
}

/* ─── Journey content ────────────────────────────────────── */

const STEPS = [
  {
    label: "The old way",
    kicker: "01 · Before Slick",
    title: "HR shouldn’t feel like a queue.",
    body: "Attendance registers, approvals chased over chat, payroll rebuilt in spreadsheets every month. It’s slow, error-prone, and nobody can see what’s really going on.",
    points: ["Proxy attendance goes unnoticed", "Leave requests get lost", "Payroll errors surface after payday"],
    pain: true,
    tone: "night",
    Visual: () => <SceneFrame dark><BeforeScene /></SceneFrame>,
  },
  {
    label: "Setup",
    kicker: "02 · Day one",
    title: "Live in an afternoon.",
    body: "Create your workspace, import your team from a spreadsheet, and set roles, shifts and leave policies. No consultants, no long rollout.",
    points: ["Bulk employee import", "Role-based access for every level", "Start free, upgrade as you grow"],
    tone: "indigo",
    Visual: SetupVisual,
  },
  {
    label: "Check-in",
    kicker: "03 · Every morning",
    title: "Check-ins that can’t be faked.",
    body: "Employees check in from inside the office geo-fence — or from anywhere on an approved work-from-home day. Forgot to check out? One correction request fixes it. Managers see who’s in, live.",
    points: ["Geo-fencing across multiple offices", "Work-from-home requests & approvals", "Late marks with grace minutes"],
    tone: "sky",
    Visual: () => <SceneFrame><AfterScene /></SceneFrame>,
  },
  {
    label: "Leave",
    kicker: "04 · Time off",
    title: "Leave, approved the right way.",
    body: "Slick counts only working days, attaches the balance, and walks each request through your approval chain — manager, HR, then leadership if you want it. Everyone sees where it is.",
    points: ["Weekends & holidays never deducted", "1–3 level approval chains", "Updates at every step"],
    tone: "mint",
    Visual: LeaveVisual,
  },
  {
    label: "Payroll",
    kicker: "05 · Month end",
    title: "Payroll in one click.",
    body: "Slick turns verified attendance and approved leave into salaries: unpaid leave becomes loss-of-pay automatically, PF and professional tax are applied, and every employee downloads their own payslip.",
    points: ["Automatic loss-of-pay from leave", "PF, HRA & professional tax", "PDF payslips & payroll history"],
    tone: "indigo",
    Visual: PayrollVisual,
  },
  {
    label: "Teamwork",
    kicker: "06 · Every day",
    title: "One home for the whole team.",
    body: "Announcements, team chat, the people directory and company documents live right next to HR — so nobody hunts across five apps.",
    points: ["Notices by department", "Channels & direct messages", "Directory, org chart & documents"],
    tone: "rose",
    Visual: CultureVisual,
  },
  {
    label: "Insights",
    kicker: "07 · Every week",
    title: "Decisions on live data.",
    body: "Attendance trends, punctuality and pending approvals on one dashboard — ready to export whenever leadership asks.",
    points: ["Real-time dashboards", "Team week & month views", "PDF exports"],
    tone: "sky",
    Visual: InsightsVisual,
  },
  {
    label: "The result",
    kicker: "08 · The result",
    title: "A calmer, faster HR team.",
    body: "Less paperwork, fewer errors, and a team that feels seen. That’s why growing companies switch to Slick.",
    points: [],
    tone: "indigo",
    cta: true,
    Visual: ResultVisual,
  },
];

/* One segment of the progress bar: fills while its step is on screen. */
function ProgressSegment({ index, progress, active, label, onSelect }) {
  const fill = useTransform(progress, v => Math.min(1, Math.max(0, v * STEPS.length - index)));
  return (
    <li>
      <button
        type="button"
        className={`journey-seg${active ? " is-active" : ""}`}
        onClick={() => onSelect(index)}
        aria-current={active ? "step" : undefined}
        aria-label={`Step ${index + 1}: ${label}`}
      >
        <span className="journey-seg-track">
          <motion.span className="journey-seg-fill" style={{ scaleX: fill }} />
        </span>
        <span className="journey-seg-label">{label}</span>
      </button>
    </li>
  );
}

/* ─── Pinned scroll journey ───────────────────────────────
 * The section is several viewports tall; its inner panel sticks to the
 * screen while scroll progress walks through the steps. */
export default function Journey({ onStart, onDemo }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const [active, setActive] = useState(0);
  const [scale, setScale] = useState(1);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", v => {
    const next = Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length)));
    setActive(prev => (prev === next ? prev : next));
  });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const { width, height } = stage.getBoundingClientRect();
      setScale(Math.min(1.15, width / CONTENT_W, height / CONTENT_H));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  // Jump to the middle of a step's scroll range.
  const goTo = index => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((index + 0.5) / STEPS.length) * range, behavior: "smooth" });
  };

  const step = STEPS[active];
  const Visual = step.Visual;

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="journey"
      style={{ "--journey-steps": STEPS.length }}
      aria-labelledby="journey-title"
    >
      <div className="journey-sticky">
        <div className="container journey-inner">
          <header className="journey-head">
            <div>
              <span className="section-tag">The Slick journey</span>
              <h2 className="journey-heading" id="journey-title">Why teams choose Slick</h2>
            </div>
            <p className="journey-count" aria-hidden="true">
              <b>{String(active + 1).padStart(2, "0")}</b> / {String(STEPS.length).padStart(2, "0")}
            </p>
          </header>

          <ol className="journey-progress" aria-label="Journey steps">
            {STEPS.map((s, i) => (
              <ProgressSegment
                key={s.label}
                index={i}
                label={s.label}
                progress={scrollYProgress}
                active={i === active}
                onSelect={goTo}
              />
            ))}
          </ol>

          <div className="journey-grid">
            <div className="journey-copy" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                  transition={{ duration: 0.4, ease: EASE_OUT }}
                >
                  <p className="journey-kicker">{step.kicker}</p>
                  <h3 className="journey-title">{step.title}</h3>
                  <p className="journey-body">{step.body}</p>
                  {step.points.length > 0 && (
                    <ul className={`journey-points${step.pain ? " journey-points--pain" : ""}`}>
                      {step.points.map(pt => (
                        <li key={pt}>
                          <span aria-hidden="true">{step.pain ? <X size={12} strokeWidth={3} /> : <Check size={12} strokeWidth={3} />}</span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                  {step.cta && (
                    <div className="journey-ctas">
                      <button type="button" className="orb-pill orb-pill--solid" onClick={onStart}>
                        <span>Start your workspace</span>
                        <span className="orb" aria-hidden="true"><Sparkles size={15} /></span>
                      </button>
                      <button type="button" className="story-text-link" onClick={onDemo}>Book a demo</button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div ref={stageRef} className="journey-stage" data-tone={step.tone} aria-hidden="true">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={active}
                  className="journey-visual"
                  style={{ width: DESIGN_W, height: DESIGN_H, marginLeft: -DESIGN_W / 2, marginTop: -DESIGN_H / 2 }}
                  initial={{ opacity: 0, scale: scale * 0.94, y: 30 }}
                  animate={{ opacity: 1, scale, y: 0 }}
                  exit={{ opacity: 0, scale: scale * 1.03, y: -30 }}
                  transition={{ type: "spring", bounce: 0, visualDuration: 0.5 }}
                >
                  <Visual />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
