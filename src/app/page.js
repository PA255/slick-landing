"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
  useInView,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  animate
} from "motion/react";
import {
  Users,
  Clock,
  Calendar,
  Award,
  MessageSquare,
  ArrowRight,
  Check,
  Menu,
  X,
  Shield,
  Activity,
  Briefcase,
  Zap,
  TrendingUp,
  HeartHandshake,
  ChevronRight,
  CheckCircle2,
  Send,
  Bot,
  Star,
  Bell,
  Plus,
  Minus,
  LayoutGrid,
  Settings,
  CircleHelp,
  LogOut,
  User,
  Megaphone,
  MapPin,
  Building2,
  ShoppingBag,
  Factory,
  HeartPulse,
  Truck,
  GraduationCap,
  ArrowDown,
  ArrowUpRight,
  MousePointer2,
  Mic,
  MicOff,
  CalendarDays as CalendarIcon,
  Video,
  PhoneOff,
  Radar,
  House,
  CalendarClock,
  IndianRupee,
  FileCheck2,
  DoorOpen,
  FolderKanban,
  Ticket,
  Laptop,
  MessagesSquare,
  FileText,
  Network,
  ListChecks,
  ClipboardCheck,
  GitBranch,
  KeyRound,
  EyeOff,
  Database,
  ShieldCheck,
  BadgeCheck,
  Receipt,
  UserCheck
} from "lucide-react";
import GravityField from "./gravity/GravityField";
import Preloader from "./gravity/Preloader";
import useSmoothScroll from "./gravity/useSmoothScroll";
import Journey from "./journey/Journey";
import FeatureMarquee from "./sections/FeatureMarquee";

/* ─── Motion Primitives ─────────────────────────────
 * Shared scroll-reveal building blocks. `viewport={{ once: true }}` so
 * sections settle after their first entrance instead of re-triggering
 * on every scroll direction change. useReducedMotion() short-circuits
 * the animated state entirely for users who've asked for less motion. */
const EASE_OUT = [0.16, 1, 0.3, 1];

const fadeUpVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

function Reveal({ children, className, style, delay = 0, duration = 0.5, as = "div", ...rest }) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[as] || motion.div;
  if (reduceMotion) {
    const Tag = as;
    return <Tag className={className} style={style}>{children}</Tag>;
  }
  return (
    <MotionTag
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={fadeUpVariants}
      transition={{ duration, ease: EASE_OUT, delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

function RevealStagger({ children, className, style, amount = 0.15, ...rest }) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    return <div className={className} style={style}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={staggerContainerVariants}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

// Fade/rise item to use as a direct child of <RevealStagger>. Renders a
// plain element (no variants) when the user prefers reduced motion.
function RevealItem({ children, className, style, as = "div", ...rest }) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[as] || motion.div;
  if (reduceMotion) {
    const Tag = as;
    return <Tag className={className} style={style} {...rest}>{children}</Tag>;
  }
  return (
    <MotionTag className={className} style={style} variants={fadeUpVariants} transition={{ duration: 0.4, ease: EASE_OUT }} {...rest}>
      {children}
    </MotionTag>
  );
}

// Story-section entrance: rise + un-blur, triggered once ~45% visible.
const storyRevealVariants = {
  hidden: { opacity: 0, y: 42, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

function StoryReveal({ children, className, delay = 0, as = "div" }) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.45 }}
      variants={storyRevealVariants}
      transition={{ duration: 1.5, ease: EASE_OUT, delay }}
    >
      {children}
    </MotionTag>
  );
}

// Glass pill button with the blue orb on the right.
function OrbPill({ children, onClick, href, solid = false, className = "" }) {
  const cls = `orb-pill${solid ? " orb-pill--solid" : ""} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="orb" aria-hidden="true"><ChevronRight size={16} /></span>
    </>
  );
  return href
    ? <a className={cls} href={href}>{inner}</a>
    : <button type="button" className={cls} onClick={onClick}>{inner}</button>;
}

// Slick logo: the three-stroke mark on an indigo app tile + wordmark.
// tone="light" for dark backgrounds (footer).
function SlickLogo({ tone = "dark" }) {
  const id = React.useId();
  return (
    <span className={`slick-logo slick-logo--${tone}`}>
      <svg className="slick-logo-mark" viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-tile`} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#6d6aff" />
            <stop offset="1" stopColor="#2b28b8" />
          </linearGradient>
          <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="0" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
            <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill={`url(#${id}-tile)`} />
        <rect width="40" height="40" rx="11" fill={`url(#${id}-shine)`} />
        <g stroke="#fff" strokeWidth="3.6" strokeLinecap="round">
          <line x1="10.8" y1="24.2" x2="24.2" y2="10.8" />
          <line x1="15.4" y1="26.7" x2="28.8" y2="13.3" opacity="0.85" />
          <line x1="20" y1="29.2" x2="29.2" y2="20" opacity="0.7" />
        </g>
      </svg>
      <span className="logo-text">Slick</span>
    </span>
  );
}

// Interactive 3D Card wrapper. Pointer position drives motion values,
// so tilting never re-renders React.
const TILT_SPRING = { stiffness: 300, damping: 30 };

function TiltCard({ children, className }) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, TILT_SPRING);
  const rotateY = useSpring(0, TILT_SPRING);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glow = useMotionTemplate`radial-gradient(800px circle at ${mouseX}px ${mouseY}px, rgba(52, 49, 204, 0.05), transparent 40%)`;

  const handlePointerMove = (e) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    rotateX.set(((centerY - y) / centerY) * 4); // Max 4 degrees — subtle, not gimmicky
    rotateY.set(((x - centerX) / centerX) * 4);
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      className={`tilt-card ${className || ""}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
    >
      <motion.div className="tilt-card-glow" style={{ background: glow }} aria-hidden="true" />
      <div className="tilt-card-content">
        {children}
      </div>
    </motion.div>
  );
}

// Counts up once the number scrolls into view; shows the final value
// immediately for reduced-motion users. Writes straight to the DOM so the
// count doesn't re-render React every frame.
function StatCounter({ endNumber, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    if (reduceMotion) { node.textContent = `${endNumber}${suffix}`; return; }
    const controls = animate(0, endNumber, {
      duration: 1.5,
      ease: EASE_OUT,
      onUpdate: latest => { node.textContent = `${Math.round(latest)}${suffix}`; },
    });
    return () => controls.stop();
  }, [endNumber, suffix, inView, reduceMotion]);

  return <span ref={ref}>0{suffix}</span>;
}

/* ─── "Why Slick" side cards: illustrated people (see public/avatars) ─── */
function MiniAvatar({ name, size = 32, className = "" }) {
  return <img className={`why-av ${className}`} src={`/avatars/${name}.svg`} alt="" width={size} height={size} />;
}

function WhyTeamCard() {
  const people = [
    { name: "aarav", full: "Aarav Singh", team: "Engineering", status: "In · 09:12", tone: "in" },
    { name: "meera", full: "Meera Nair", team: "Design", status: "WFH", tone: "wfh" },
    { name: "vikram", full: "Vikram Rao", team: "Sales", status: "On leave", tone: "leave" },
  ];
  return (
    <div className="why-float-card floating">
      <div className="why-float-head">
        <span className="why-float-overline">Team today</span>
        <span className="why-online"><i /> 46 online</span>
      </div>
      <ul className="why-people">
        {people.map(p => (
          <li key={p.name}>
            <MiniAvatar name={p.name} size={34} />
            <span className="why-person">
              <strong>{p.full}</strong>
              <span>{p.team}</span>
            </span>
            <span className={`why-status why-status--${p.tone}`}>{p.status}</span>
          </li>
        ))}
      </ul>
      <div className="why-stack-row">
        <span className="why-stack">
          {["kabir", "isha", "nisha", "neel"].map(n => <MiniAvatar key={n} name={n} size={26} />)}
        </span>
        <span>+42 teammates</span>
      </div>
    </div>
  );
}

function WhyKudosCard() {
  return (
    <div className="why-float-card why-kudos floating-reverse">
      <div className="why-kudos-hero">
        <MiniAvatar name="ananya" size={76} className="why-av--hero" />
        <span className="why-kudos-badge"><Check size={14} /></span>
      </div>
      <span className="why-float-overline">Leave approved</span>
      <strong className="why-kudos-name">Ananya Iyer</strong>
      <span className="why-kudos-team">Casual · 3 working days</span>
      <span className="why-kudos-points">Manager ✓ HR ✓</span>
      <div className="why-stack-row why-stack-row--center">
        <span className="why-stack">
          {["sneha", "arjun", "kabir"].map(n => <MiniAvatar key={n} name={n} size={22} />)}
        </span>
        <span>Balance updated automatically</span>
      </div>
    </div>
  );
}

// Demo CTA, left: the person who'll run the demo, with open slots.
function DemoHostCard() {
  const slots = ["Tue · 11:00", "Tue · 15:30", "Wed · 10:00"];
  return (
    <div className="why-float-card demo-host floating">
      <span className="why-float-overline">Your demo host</span>
      <div className="demo-host-person">
        <MiniAvatar name="neel" size={52} className="why-av--hero" />
        <span className="why-person">
          <strong>Neel Kapoor</strong>
          <span>Product specialist</span>
        </span>
      </div>
      <span className="why-online"><i /> Replies within an hour</span>
      <div className="demo-slots">
        {slots.map((slot, i) => (
          <span key={slot} className={`demo-slot${i === 1 ? " is-picked" : ""}`}>{slot}</span>
        ))}
      </div>
    </div>
  );
}

// Demo CTA, right: a live demo call in progress.
function DemoCallCard() {
  const tiles = [
    { name: "neel", label: "Neel · Slick", bg: "#e0e7ff", muted: false },
    { name: "ananya", label: "Ananya", bg: "#fde68a", muted: true },
    { name: "aarav", label: "Aarav", bg: "#bbf7d0", muted: true },
    { name: "nisha", label: "Nisha", bg: "#fbcfe8", muted: false },
  ];
  return (
    <div className="why-float-card demo-call floating-reverse">
      <div className="why-float-head">
        <span className="demo-live"><i /> Live demo</span>
        <span className="why-float-overline">30 min</span>
      </div>
      <div className="demo-tiles">
        {tiles.map((t, i) => (
          <div key={t.name} className={`demo-tile${i === 0 ? " is-speaking" : ""}`} style={{ background: t.bg }}>
            <MiniAvatar name={t.name} size={48} />
            <span className="demo-tile-label">
              {t.muted ? <MicOff size={9} /> : <Mic size={9} />} {t.label}
            </span>
          </div>
        ))}
      </div>
      <div className="demo-controls">
        <span><Mic size={13} /></span>
        <span><Video size={13} /></span>
        <span className="demo-hangup"><PhoneOff size={13} /></span>
      </div>
    </div>
  );
}

/* ─── Floating Chat Bot ──────────────────────────── */
function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi, I'm the Slick Assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  const quickReplies = ["Book a Demo", "See Pricing", "Talk to Sales", "Feature Tour"];

  const botReply = (userText) => {
    const t = userText.toLowerCase();
    if (t.includes("demo") || t.includes("book"))
      return "Great! You can book a free demo with our team. Use the \"Book a Demo\" button at the top of the page and we'll confirm a slot.";
    if (t.includes("price") || t.includes("pricing") || t.includes("plan") || t.includes("cost"))
      return "Plans are priced by team size — the Pricing section below shows the current plans, or ask us for a custom quote.";
    if (t.includes("payroll"))
      return "Slick runs payroll from attendance and leave: unpaid leave becomes loss-of-pay automatically, PF and professional tax are applied, and employees download PDF payslips.";
    if (t.includes("attendance") || t.includes("check"))
      return "Check-ins only count inside your office geo-fence, approved WFH days work from anywhere, and missed punches are fixed through manager-approved corrections.";
    if (t.includes("leave"))
      return "Employees apply in the app; only working days are counted. Requests go through your approval chain — manager, HR and leadership, as you choose — with updates at every step.";
    if (t.includes("feature") || t.includes("tour"))
      return "Slick covers attendance (geo-fence, WFH, corrections), leave with approval chains, payroll and payslips, exits with full & final settlement, projects and tickets, notices, messenger and documents.";
    if (t.includes("sales") || t.includes("talk") || t.includes("contact") || t.includes("human"))
      return "You can reach our team at hello@slickcrm.ai or call +91 97735 34787 (Delhi). We usually reply within the hour.";
    return "Thanks for your message! Our team will get back to you shortly. You can also reach us at hello@slickcrm.ai.";
  };

  const sendMessage = (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setMessages(prev => [...prev, { from: "user", text: msg }]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, { from: "bot", text: botReply(msg) }]);
    }, 600);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = e => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const reduceMotion = useReducedMotion();

  return (
    <div className="chatbot-wrapper">
      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="chatbot-window"
            role="dialog"
            aria-label="Slick Assistant chat"
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
          >
            <div className="chatbot-header">
              <div className="chatbot-header-info">
                <div className="chatbot-avatar-dot">
                  <Bot size={16} color="#fff" />
                </div>
                <div>
                  <p className="chatbot-name">Slick Assistant</p>
                  <span className="chatbot-status">● Online</span>
                </div>
              </div>
              <button className="chatbot-close" onClick={() => setOpen(false)} aria-label="Close chat"><X size={16}/></button>
            </div>

            <div className="chatbot-messages">
              {messages.map((m, i) => (
                <div key={i} className={`chatbot-msg chatbot-msg--${m.from}`}>
                  {m.from === "bot" && <div className="chatbot-bot-icon"><Bot size={12}/></div>}
                  <p>{m.text}</p>
                </div>
              ))}
              <div ref={bottomRef}/>
            </div>

            {/* Quick replies */}
            <div className="chatbot-quick">
              {quickReplies.map(q => (
                <button key={q} className="chatbot-quick-btn" onClick={() => sendMessage(q)}>{q}</button>
              ))}
            </div>

            <div className="chatbot-input-row">
              <input
                className="chatbot-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendMessage()}
                placeholder="Type a message…"
                aria-label="Type a message"
              />
              <button className="chatbot-send" onClick={() => sendMessage()} aria-label="Send message"><Send size={15}/></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger button */}
      <motion.button className="chatbot-trigger" onClick={() => setOpen(!open)} aria-label={open ? "Close chat" : "Open chat"} whileTap={{ scale: 0.94 }}>
        {open ? <X size={22}/> : <MessageSquare size={22}/>}
        {!open && <span className="chatbot-badge">1</span>}
      </motion.button>
    </div>
  );
}

// FAQ accordion item
function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const id = React.useId();
  return (
    <div className={`faq-item ${open ? "faq-item--open" : ""}`}>
      <h3 className="faq-heading">
        <button
          type="button"
          className="faq-item-header"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
        >
          <span className="faq-question">{question}</span>
          <span className="faq-icon" aria-hidden="true">{open ? <Minus size={14} /> : <Plus size={14} />}</span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            style={{ overflow: "hidden" }}
          >
            <p className="faq-answer">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const API = typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_API_URL
  ? process.env.NEXT_PUBLIC_API_URL
  : 'https://api.slickhrms.com';

const FEATURE_LABELS = {
  attendance:    'Attendance Tracking',
  leave:         'Leave Management',
  time_tracking: 'Time Tracking',
  salary:        'Salary & Finance',
  users:         'User Management',
  directory:     'Team Directory',
  notices:       'Notices & Announcements',
  geofence:      'Geo-fencing (GPS)',
  subscription:  'Subscription Management',
  reports:       'Reports & Analytics',
  dashboard:     'Advanced Dashboard',
  finance:       'Finance Module',
};
const featLabel = key => FEATURE_LABELS[key] || key;

function OnboardFlow({ plans, onClose }) {
  const [step, setStep]               = useState(1);
  const [form, setForm]               = useState({ org_name: '', admin_name: '', admin_email: '', domain: '' });
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState('');
  const [createdEmail, setCreatedEmail] = useState('');
  const reduceMotion = useReducedMotion();

  const field = (key, value) => setForm(f => ({ ...f, [key]: value }));

  useEffect(() => {
    const onKeyDown = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const loadRazorpay = () =>
    new Promise((resolve, reject) => {
      if (window.Razorpay) return resolve();
      const s = document.createElement('script');
      s.src = 'https://checkout.razorpay.com/v1/checkout.js';
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });

  const handleLaunch = async () => {
    setLoading(true);
    setError('');
    try {
      if (!selectedPlan || selectedPlan.price === 0) {
        // Free plan — create org directly
        const res = await fetch(`${API}/public/onboard`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, plan_id: selectedPlan?.id || null }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.detail || 'Failed to create workspace');
        setCreatedEmail(form.admin_email);
        setStep(4);
      } else {
        // Paid plan — Razorpay flow
        const orderRes = await fetch(`${API}/public/create-order`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ plan_id: selectedPlan.id }),
        });
        const orderData = await orderRes.json();
        if (!orderRes.ok) throw new Error(orderData.detail || 'Payment initiation failed');
        const { order_id, amount, key } = orderData.data;
        await loadRazorpay();
        await new Promise((resolve, reject) => {
          const rzp = new window.Razorpay({
            key,
            amount: amount * 100,
            currency: 'INR',
            name: 'Slick',
            description: `${selectedPlan.name} Plan`,
            order_id,
            prefill: { email: form.admin_email, name: form.admin_name },
            theme: { color: '#3431cc' },
            handler: async (response) => {
              try {
                const verifyRes = await fetch(`${API}/public/onboard`, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    ...form,
                    plan_id: selectedPlan.id,
                    razorpay_order_id:   response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature:  response.razorpay_signature,
                  }),
                });
                const verifyData = await verifyRes.json();
                if (!verifyRes.ok) throw new Error(verifyData.detail || 'Workspace setup failed');
                setCreatedEmail(form.admin_email);
                setStep(4);
                resolve();
              } catch (e) { setError(e.message); reject(e); }
            },
            modal: { ondismiss: () => { setLoading(false); resolve(); } },
          });
          rzp.open();
        });
      }
    } catch (e) {
      setError(e.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const overlayStyle = {
    position: 'fixed', inset: 0, background: 'rgba(10,10,30,0.55)', zIndex: 2000,
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
    backdropFilter: 'blur(4px)',
  };
  const cardStyle = {
    background: '#fff', borderRadius: 20, width: '100%', maxWidth: 560,
    boxShadow: '0 24px 80px rgba(0,0,0,0.22)', overflow: 'hidden',
    maxHeight: '90vh', display: 'flex', flexDirection: 'column',
  };
  const headerStyle = {
    padding: '24px 28px 20px', borderBottom: '1px solid #f0f0f5',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  };
  const bodyStyle = { padding: '24px 28px', overflowY: 'auto', flex: 1 };
  const footerStyle = {
    padding: '16px 28px', borderTop: '1px solid #f0f0f5',
    display: 'flex', gap: 10, justifyContent: 'flex-end',
  };
  const inputStyle = {
    width: '100%', height: 42, border: '1.5px solid #e5e7eb', borderRadius: 10,
    padding: '0 14px', fontSize: 14, outline: 'none', boxSizing: 'border-box',
    fontFamily: 'inherit', color: '#111',
  };
  const labelStyle = { fontSize: 12, fontWeight: 600, color: '#6b7280', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.4 };

  const STEPS = ['Your Info', 'Choose Plan', 'Review & Pay'];

  return (
    <motion.div
      style={overlayStyle}
      data-native-scroll
      onClick={onClose}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        style={cardStyle}
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Launch your workspace"
        initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.22, ease: EASE_OUT }}
      >
        {/* Header */}
        <div style={headerStyle}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 18, color: '#1a1a2e' }}>
              {step === 4 ? 'Workspace Ready!' : 'Launch Your Workspace'}
            </div>
            {step < 4 && (
              <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                {STEPS.map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: '50%', fontSize: 11, fontWeight: 700,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: step > i + 1 ? '#3431cc' : step === i + 1 ? '#3431cc' : '#e5e7eb',
                      color: step >= i + 1 ? '#fff' : '#9ca3af',
                    }}>{step > i + 1 ? '✓' : i + 1}</div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: step === i + 1 ? '#3431cc' : '#9ca3af' }}>{s}</span>
                    {i < 2 && <div style={{ width: 20, height: 1, background: '#e5e7eb' }} />}
                  </div>
                ))}
              </div>
            )}
          </div>
          <button onClick={onClose} aria-label="Close" style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 10, margin: -6, color: '#6b7280', borderRadius: 8 }}>
            <X size={20} />
          </button>
        </div>

        {/* Step 1 — Org Info */}
        {step === 1 && (
          <>
            <div style={bodyStyle}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div>
                  <label htmlFor="ob-org" style={labelStyle}>Organization Name *</label>
                  <input id="ob-org" autoComplete="organization" required style={inputStyle} placeholder="Acme Corp" value={form.org_name}
                    onChange={e => field('org_name', e.target.value)} autoFocus />
                </div>
                <div>
                  <label htmlFor="ob-name" style={labelStyle}>Your Full Name *</label>
                  <input id="ob-name" autoComplete="name" required style={inputStyle} placeholder="John Doe" value={form.admin_name}
                    onChange={e => field('admin_name', e.target.value)} />
                </div>
                <div>
                  <label htmlFor="ob-email" style={labelStyle}>Work Email *</label>
                  <input id="ob-email" autoComplete="email" required style={inputStyle} type="email" placeholder="john@acmecorp.com" value={form.admin_email}
                    onChange={e => field('admin_email', e.target.value)} />
                </div>
                <div>
                  <label htmlFor="ob-domain" style={labelStyle}>Domain <span style={{ fontWeight: 400, color: '#9ca3af' }}>(optional)</span></label>
                  <input id="ob-domain" style={inputStyle} placeholder="acmecorp.com" value={form.domain}
                    onChange={e => field('domain', e.target.value)} />
                  <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 5 }}>Used to identify your organization</div>
                </div>
              </div>
            </div>
            <div style={footerStyle}>
              <button onClick={onClose} style={{ padding: '10px 20px', borderRadius: 10, border: '1.5px solid #e5e7eb', background: 'none', fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }}>Cancel</button>
              <button
                disabled={!form.org_name.trim() || !form.admin_name.trim() || !form.admin_email.trim()}
                onClick={() => setStep(2)}
                style={{ padding: '10px 24px', borderRadius: 10, border: 'none', background: '#3431cc', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', opacity: (!form.org_name.trim() || !form.admin_name.trim() || !form.admin_email.trim()) ? 0.5 : 1 }}>
                Next: Choose Plan →
              </button>
            </div>
          </>
        )}

        {/* Step 2 — Choose Plan */}
        {step === 2 && (
          <>
            <div style={bodyStyle}>
              <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 16 }}>Select the plan that fits your team.</p>
              <div role="radiogroup" aria-label="Plans" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {plans.map((plan, idx) => {
                  const isSel = selectedPlan?.id === plan.id;
                  const isPopular = idx === Math.floor(plans.length / 2);
                  return (
                    <button type="button" role="radio" aria-checked={isSel} key={plan.id} onClick={() => setSelectedPlan(plan)}
                      style={{
                        width: '100%', textAlign: 'left', fontFamily: 'inherit', color: 'inherit',
                        border: `2px solid ${isSel ? '#3431cc' : '#e5e7eb'}`,
                        borderRadius: 14, padding: '16px 20px', cursor: 'pointer',
                        background: isSel ? 'rgba(52,49,204,0.04)' : '#fff',
                        display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12,
                        transition: 'border-color 0.15s',
                      }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                          <span style={{ fontWeight: 700, fontSize: 15 }}>{plan.name}</span>
                          {isPopular && <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20, background: '#3431cc', color: '#fff', textTransform: 'uppercase', letterSpacing: 0.5 }}>Popular</span>}
                        </div>
                        <div style={{ fontSize: 12, color: '#6b7280' }}>
                          Up to {plan.max_members} employees · {plan.features.slice(0, 2).map(featLabel).join(' · ')}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <div style={{ fontWeight: 800, fontSize: 18, color: '#3431cc' }}>
                          {plan.price === 0 ? 'Free' : `₹${plan.price.toLocaleString('en-IN')}`}
                        </div>
                        {plan.price > 0 && <div style={{ fontSize: 11, color: '#9ca3af' }}>/{plan.billing_cycle === 'yearly' ? 'yr' : 'mo'}</div>}
                        <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${isSel ? '#3431cc' : '#d1d5db'}`, background: isSel ? '#3431cc' : 'transparent', margin: '8px 0 0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {isSel && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />}
                        </div>
                      </div>
                    </button>
                  );
                })}
                {plans.length === 0 && (
                  <div style={{ textAlign: 'center', padding: '32px 0', color: '#9ca3af', fontSize: 14 }}>
                    No plans available. We'll set one up for you — continue to proceed.
                  </div>
                )}
              </div>
            </div>
            <div style={footerStyle}>
              <button onClick={() => setStep(1)} style={{ padding: '10px 20px', borderRadius: 10, border: '1.5px solid #e5e7eb', background: 'none', fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }}>← Back</button>
              <button
                onClick={() => setStep(3)}
                style={{ padding: '10px 24px', borderRadius: 10, border: 'none', background: '#3431cc', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                Next: Review →
              </button>
            </div>
          </>
        )}

        {/* Step 3 — Review & Pay */}
        {step === 3 && (
          <>
            <div style={bodyStyle}>
              <div style={{ background: '#f9fafb', borderRadius: 14, padding: '20px 22px', marginBottom: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Organization Details</div>
                {[
                  ['Organization', form.org_name],
                  ['Admin', form.admin_name],
                  ['Email', form.admin_email],
                  form.domain ? ['Domain', form.domain] : null,
                ].filter(Boolean).map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14 }}>
                    <span style={{ color: '#6b7280' }}>{k}</span>
                    <span style={{ fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
              </div>
              {selectedPlan ? (
                <div style={{ background: 'rgba(52,49,204,0.05)', border: '1.5px solid rgba(52,49,204,0.2)', borderRadius: 14, padding: '20px 22px' }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Plan</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontSize: 14, color: '#6b7280' }}>Plan</span>
                    <span style={{ fontWeight: 700 }}>{selectedPlan.name}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontSize: 14, color: '#6b7280' }}>Members</span>
                    <span style={{ fontWeight: 600 }}>Up to {selectedPlan.max_members}</span>
                  </div>
                  <div style={{ borderTop: '1px solid rgba(52,49,204,0.15)', marginTop: 10, paddingTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 14, color: '#6b7280' }}>Amount Due</span>
                    <span style={{ fontWeight: 800, fontSize: 20, color: '#3431cc' }}>
                      {selectedPlan.price === 0 ? 'Free' : `₹${selectedPlan.price.toLocaleString('en-IN')}`}
                    </span>
                  </div>
                </div>
              ) : (
                <div style={{ background: '#f9fafb', borderRadius: 14, padding: '16px 20px', fontSize: 14, color: '#6b7280' }}>
                  No plan selected — we'll activate your workspace on the free tier.
                </div>
              )}
              {error && <div role="alert" style={{ marginTop: 14, padding: '10px 14px', background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 10, fontSize: 13, color: '#dc2626' }}>{error}</div>}
            </div>
            <div style={footerStyle}>
              <button onClick={() => { setError(''); setStep(2); }} style={{ padding: '10px 20px', borderRadius: 10, border: '1.5px solid #e5e7eb', background: 'none', fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }}>← Back</button>
              <button
                onClick={handleLaunch}
                disabled={loading}
                style={{ padding: '10px 28px', borderRadius: 10, border: 'none', background: '#3431cc', color: '#fff', fontSize: 14, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit', opacity: loading ? 0.7 : 1, display: 'flex', alignItems: 'center', gap: 8 }}>
                {loading ? 'Setting up…' : selectedPlan?.price > 0 ? `Pay ₹${selectedPlan.price.toLocaleString('en-IN')} & Launch` : 'Launch Workspace'}
              </button>
            </div>
          </>
        )}

        {/* Step 4 — Success */}
        {step === 4 && (
          <div style={{ ...bodyStyle, textAlign: 'center', padding: '40px 28px' }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(34,197,94,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <CheckCircle2 size={40} color="#22c55e" />
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: '#1a1a2e', marginBottom: 10 }}>Your workspace is live!</h3>
            <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 6 }}>
              Sign in with your email to get started:
            </p>
            <div style={{ display: 'inline-block', background: '#f0f0ff', borderRadius: 10, padding: '10px 20px', fontWeight: 700, color: '#3431cc', fontSize: 15, marginBottom: 24 }}>
              {createdEmail}
            </div>
            <p style={{ fontSize: 12, color: '#9ca3af', marginBottom: 28 }}>
              On the sign-in page, set your password — we'll email you a one-time code to confirm it's you.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <a
                href="https://app.slickhrms.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ padding: '12px 28px', borderRadius: 12, background: '#3431cc', color: '#fff', fontWeight: 700, fontSize: 14, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                Go to Login <ArrowRight size={16} />
              </a>
              <button onClick={onClose} style={{ padding: '12px 20px', borderRadius: 12, border: '1.5px solid #e5e7eb', background: 'none', fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }}>Close</button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

/* ─── Slick Dashboard Product Mockup ──────────────── */
function SlickDashboardMockup() {
  return (
    <div className="product-shot" aria-hidden="true">
      <div className="product-shot-inner">
        {/* Sidebar */}
        <div className="product-shot-sidebar">
          <div className="ps-logo-area">
            <svg viewBox="0 0 30 26" width="22" height="19">
              <line x1="2" y1="20" x2="28" y2="2" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round"/>
              <line x1="8" y1="24" x2="34" y2="6" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round"/>
              <line x1="15" y1="26" x2="34" y2="12" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </div>
          {[
            { Icon: LayoutGrid, active: true },
            { Icon: Clock, active: false },
            { Icon: User, active: false },
            { Icon: Calendar, active: false },
            { Icon: Award, active: false },
            { Icon: Megaphone, active: false },
            { Icon: Settings, active: false },
            { Icon: CircleHelp, active: false },
            { Icon: LogOut, active: false },
          ].map((n, i) => (
            <div key={i} className={`ps-nav-item${n.active ? " ps-nav-item--active" : ""}`}><n.Icon size={13} strokeWidth={2} /></div>
          ))}
        </div>

        {/* Main content */}
        <div className="product-shot-main">
          {/* Topbar */}
          <div className="ps-topbar">
            <div className="ps-topbar-left">
              <span className="ps-brand">Slick</span>
              <div className="ps-timer">
                <span className="ps-timer-dot" />
                01:48:15
              </div>
            </div>
            <div className="ps-topbar-right">
              <div className="ps-notif">
                <Bell size={12} />
                <span className="ps-notif-badge">6</span>
              </div>
              <div className="ps-user-chip">
                <div className="ps-user-ava">P</div>
                <div>
                  <div className="ps-user-name">Pankaj Rana</div>
                  <div className="ps-user-role">ADMIN ▾</div>
                </div>
              </div>
            </div>
          </div>

          {/* Page content */}
          <div className="ps-page">
            {/* Greeting banner */}
            <div className="ps-greeting">
              <div>
                <div className="ps-greeting-title">Good evening, Pankaj</div>
                <div className="ps-greeting-sub">Let's make today productive and amazing!</div>
              </div>
              <div className="ps-quote">
                <span style={{ fontSize: "1.1rem", color: "#9ca3af" }}>"</span>
                <p>Small progress every day adds up to big results.</p>
                <span style={{ fontSize: "0.65rem", fontWeight: 700, color: "#3431CC" }}>— Keep Going</span>
              </div>
            </div>

            {/* 4 metric chips */}
            <div className="ps-metrics">
              {[
                { val: "0", lbl: "Tasks Due", color: "#22c55e", Icon: CheckCircle2 },
                { val: "0", lbl: "Pending Actions", color: "#f59e0b", Icon: Clock },
                { val: "0%", lbl: "Completion Rate", color: "#3431CC", Icon: TrendingUp },
                { val: "1h 48m", lbl: "Focus Time", color: "#ec4899", Icon: Activity },
              ].map((m, i) => (
                <div key={i} className="ps-metric-chip">
                  <m.Icon size={13} color={m.color} />
                  <div className="ps-metric-val" style={{ color: m.color }}>{m.val}</div>
                  <div className="ps-metric-lbl">{m.lbl}</div>
                </div>
              ))}
            </div>

            {/* 4 task overview cards */}
            <div className="ps-task-cards">
              {[
                { val: "1", lbl: "Total Tasks", sub: "Across all projects", c: "#7c3aed", bg: "#f5f3ff" },
                { val: "0", lbl: "Completed", sub: "0% completion rate", c: "#22c55e", bg: "#f0fdf4" },
                { val: "1", lbl: "In Progress", sub: "Currently active", c: "#f59e0b", bg: "#fffbeb" },
                { val: "1", lbl: "Projects", sub: "All on track", c: "#3431CC", bg: "#f0f2ff" },
              ].map((t, i) => (
                <div key={i} className="ps-task-card">
                  <div className="ps-task-icon" style={{ background: t.bg, color: t.c }}>
                    <div style={{ width: 10, height: 10, borderRadius: 3, background: t.c, opacity: 0.8 }} />
                  </div>
                  <div className="ps-task-val">{t.val}</div>
                  <div className="ps-task-lbl">{t.lbl}</div>
                  <div className="ps-task-sub">{t.sub}</div>
                </div>
              ))}
            </div>

            {/* Attendance insights */}
            <div className="ps-attendance">
              <div className="ps-att-header">
                <div>
                  <div className="ps-att-title">My Attendance Insights</div>
                  <div className="ps-att-sub">Your activity this week</div>
                </div>
                <div className="ps-week-btn">This Week ▾</div>
              </div>
              <div className="ps-att-body">
                {/* Check-in info */}
                <div className="ps-checkin">
                  <div className="ps-checkin-label">CHECKED IN</div>
                  <div className="ps-checkin-status"><MapPin size={11} /> Checked In</div>
                  <div className="ps-checkin-time">09:50 <span>AM</span></div>
                  <div className="ps-checkin-mode"><Building2 size={11} /> Working from office</div>
                  <span className="ps-checkout-btn"><LogOut size={11} /> Check Out</span>
                </div>
                {/* Weekly overview */}
                <div className="ps-weekly">
                  <div className="ps-weekly-label">WEEKLY OVERVIEW</div>
                  {[
                    { lbl: "Days Present", val: "4/5", p: 80, c: "#22c55e" },
                    { lbl: "Attendance Rate", val: "80%", p: 80, c: "#3431CC" },
                    { lbl: "On Time", val: "0/4", p: 0, c: "#f59e0b" },
                  ].map((row, i) => (
                    <div key={i} className="ps-weekly-row">
                      <div className="ps-weekly-row-header">
                        <span>{row.lbl}</span>
                        <span style={{ color: row.c, fontWeight: 700 }}>{row.val}</span>
                      </div>
                      <div className="ps-bar">
                        <div className="ps-bar-fill" style={{ width: `${row.p}%`, background: row.c }} />
                      </div>
                    </div>
                  ))}
                </div>
                {/* Day pattern grid */}
                <div className="ps-pattern">
                  <div className="ps-weekly-label">DAILY PATTERN</div>
                  <div className="ps-pattern-grid">
                    {["M","T","W","T","F","S","S"].map((d, di) => (
                      <div key={di} className="ps-pattern-col">
                        {[0,1,2,3].map(row => (
                          <div key={row} className="ps-pattern-cell" style={{
                            background: di < 4 && row < 2 ? "#22c55e" :
                                        di < 4 && row === 2 ? "#fbbf24" : "#e5e7eb",
                          }} />
                        ))}
                        <div className="ps-pattern-day">{d}</div>
                      </div>
                    ))}
                  </div>
                  <div className="ps-pattern-legend">
                    <span style={{ color: "#22c55e" }}>■</span> Present
                    <span style={{ color: "#fbbf24" }}>■</span> Late
                    <span style={{ color: "#bae6fd" }}>■</span> WFH
                    <span style={{ color: "#e5e7eb" }}>■</span> Absent
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [onboardOpen, setOnboardOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("attendance");
  const [activeFlow, setActiveFlow] = useState("payday");
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoModalSubmitted, setDemoModalSubmitted] = useState(false);
  const [plans, setPlans] = useState([]);
  const [plansLoading, setPlansLoading] = useState(true);
  const [demoForm, setDemoForm] = useState({ name: '', email: '', phone: '', company: '', team_size: '' });
  const [demoSubmitting, setDemoSubmitting] = useState(false);
  const [demoError, setDemoError] = useState('');
  const reduceMotion = useReducedMotion();

  // Scroll story: progress is measured in viewport heights (0 hero, 1 chaos, 2 order, 3 release).
  const controlRef = useRef({ progress: 0, started: false });
  const [sceneReady, setSceneReady] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [storyStage, setStoryStage] = useState(0);

  useSmoothScroll(reduceMotion === false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const progress = window.scrollY / (window.innerHeight || 1);
      controlRef.current.progress = progress;
      setStoryStage(progress > 3.4 ? 3 : progress > 1.55 ? 2 : progress > 0.7 ? 1 : 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleSceneReady = useCallback(() => setSceneReady(true), []);
  const handleLoaderDone = useCallback(() => {
    controlRef.current.started = true;
    setRevealed(true);
  }, []);

  // Reduced motion: no loader, no 3D field — show the page straight away.
  useEffect(() => {
    if (reduceMotion) handleLoaderDone();
  }, [reduceMotion, handleLoaderDone]);

  const heroIn = (delay, y, duration = 0.8) => ({
    initial: { opacity: 0, y },
    animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration, ease: EASE_OUT, delay },
  });

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://api.slickhrms.com'}/public/plans`)
      .then(r => r.json())
      .then(json => setPlans(json?.data || []))
      .catch(() => {})
      .finally(() => setPlansLoading(false));
  }, []);

  useEffect(() => {
    if (!demoModalOpen) return;
    const onKeyDown = e => { if (e.key === "Escape") { setDemoModalOpen(false); setDemoError(''); } };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [demoModalOpen]);

  // Module tabs — each card describes something that ships in the app today.
  const tabsData = {
    people: {
      tag: "People",
      features: [
        { title: "Roles that fit your org", desc: "CEO, Admin, HR, Manager and Member out of the box, plus custom roles with a permission matrix you control.", icon: <ShieldCheck size={22} /> },
        { title: "Directory & org chart", desc: "Everyone's profile, department and reporting line in one searchable place — exportable to PDF.", icon: <Network size={22} /> },
        { title: "Profiles & documents", desc: "Employees request profile changes for HR to approve; ID and joining documents stay on their record.", icon: <FileText size={22} /> },
      ],
    },
    attendance: {
      tag: "Attendance",
      features: [
        { title: "Geo-fenced check-in", desc: "Check-ins count only inside your office radius — add every office location you have.", icon: <Radar size={22} /> },
        { title: "Work from home", desc: "Employees request WFH days; on approved days they check in from anywhere.", icon: <House size={22} /> },
        { title: "Missed-punch corrections", desc: "Forgot to check out? Request a correction; the manager approves or edits the times.", icon: <CalendarClock size={22} /> },
        { title: "Team today, week & month", desc: "Who's in, who's late, who's on leave — filter by status and drill into any week or month.", icon: <Activity size={22} /> },
        { title: "Late marks with grace", desc: "Set office hours and grace minutes per company; late arrivals are marked automatically.", icon: <Clock size={22} /> },
        { title: "Multiple sessions a day", desc: "Step out and back in — every session counts toward the hours worked.", icon: <TrendingUp size={22} /> },
      ],
    },
    leave: {
      tag: "Leave",
      features: [
        { title: "Your leave policy", desc: "Casual, sick, earned, maternity and paternity entitlements, carry-forward and unpaid-leave rules.", icon: <ListChecks size={22} /> },
        { title: "Approval chains", desc: "One, two or three levels — manager, HR, then admin/CEO. Each step is a different person.", icon: <GitBranch size={22} /> },
        { title: "Working days only", desc: "Weekends and public holidays are never deducted; the holiday calendar is built in.", icon: <Calendar size={22} /> },
        { title: "Live balances", desc: "Employees see what's left; HR sees every balance and exports them to PDF.", icon: <BadgeCheck size={22} /> },
        { title: "Policy document", desc: "Attach your leave policy PDF for every employee to download.", icon: <FileText size={22} /> },
        { title: "Updates at every step", desc: "The employee is notified as their request moves forward — no chasing.", icon: <Bell size={22} /> },
      ],
    },
    payroll: {
      tag: "Payroll",
      features: [
        { title: "Salary structures", desc: "Basic, HRA, allowances, PF and professional tax — with a revision history for every change.", icon: <IndianRupee size={22} /> },
        { title: "Automatic loss-of-pay", desc: "Approved unpaid leave flows straight into payroll as LOP. HR can review before saving.", icon: <CalendarClock size={22} /> },
        { title: "One-click payroll run", desc: "Generate the whole company's payslips for a month in one step, with a run history.", icon: <Zap size={22} /> },
        { title: "PDF payslips", desc: "Employees download their own payslips, generated from saved records.", icon: <FileCheck2 size={22} /> },
      ],
    },
    exit: {
      tag: "Exit & FnF",
      features: [
        { title: "Resignation workflow", desc: "Employee resigns, the reporting manager reviews, HR confirms and the notice period starts.", icon: <DoorOpen size={22} /> },
        { title: "Clearance checklist", desc: "IT, finance and admin clearance items tracked to done before the last day.", icon: <ClipboardCheck size={22} /> },
        { title: "Full & final settlement", desc: "HR prepares the FnF, the employee reviews and accepts it, HR marks it paid.", icon: <Receipt size={22} /> },
        { title: "Relieving & experience letters", desc: "Generated as PDFs once the exit is approved.", icon: <FileText size={22} /> },
      ],
    },
    projects: {
      tag: "Projects",
      features: [
        { title: "Projects & tasks", desc: "Project status, team, tasks with due dates and a progress view for every project.", icon: <FolderKanban size={22} /> },
        { title: "Tickets", desc: "Raise, assign and resolve tickets with priorities, linked to projects.", icon: <Ticket size={22} /> },
        { title: "Clients & assets", desc: "Keep client contacts, guest access and project assets in one place.", icon: <Laptop size={22} /> },
        { title: "Project roles", desc: "Separate project permissions — read, create, update, delete — per module.", icon: <ShieldCheck size={22} /> },
      ],
    },
    team: {
      tag: "Teamwork",
      features: [
        { title: "Notices", desc: "Announcements for everyone or a department, with images, in one feed.", icon: <Megaphone size={22} /> },
        { title: "Messenger", desc: "Channels and direct messages built into the same workspace.", icon: <MessagesSquare size={22} /> },
        { title: "Company documents", desc: "Policies and handbooks organised by category for everyone to read.", icon: <FileText size={22} /> },
        { title: "Device tracking", desc: "Laptops and phones allocated to people, with return history.", icon: <Laptop size={22} /> },
      ],
    },
  };

  // How the main workflows run end to end
  const FLOWS = {
    payday: {
      tag: "Day → Payday",
      intro: "Verified attendance and approved leave become salaries — nothing is retyped.",
      steps: [
        { who: "Employee", title: "Checks in", desc: "Inside the office geo-fence, or anywhere on an approved WFH day." },
        { who: "Manager", title: "Approves corrections", desc: "Missed punches are fixed with a request, not a spreadsheet." },
        { who: "Approvers", title: "Clear leave", desc: "Working days counted; the approval chain signs off." },
        { who: "HR", title: "Runs payroll", desc: "Unpaid leave becomes loss-of-pay automatically." },
        { who: "Employee", title: "Downloads payslip", desc: "A PDF built from the saved payslip." },
      ],
    },
    leave: {
      tag: "Leave approval",
      intro: "You choose 1, 2 or 3 levels in the leave policy. Each step must be a different person.",
      steps: [
        { who: "Employee", title: "Applies", desc: "Dates in, working days and balance worked out for them." },
        { who: "Level 1", title: "Manager review", desc: "The reporting manager — or HR, if there's no manager." },
        { who: "Level 2", title: "HR verification", desc: "HR checks dates and balance." },
        { who: "Level 3", title: "Final approval", desc: "Admin or CEO signs off." },
        { who: "Slick", title: "Updates balance", desc: "Deducted once, and the employee is notified." },
      ],
    },
    exit: {
      tag: "Exit & settlement",
      intro: "Every step of a departure in one tracked flow — no email chains.",
      steps: [
        { who: "Employee", title: "Resigns", desc: "Last working day and reason, submitted in the app." },
        { who: "Manager", title: "Reviews", desc: "The reporting manager approves or rejects." },
        { who: "HR", title: "Confirms & clears", desc: "Notice period starts; clearance items are ticked off." },
        { who: "HR + Employee", title: "Settles FnF", desc: "HR prepares it, the employee accepts it, HR marks it paid." },
        { who: "Slick", title: "Issues letters", desc: "Relieving and experience letters as PDFs." },
      ],
    },
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* ── Scroll-story backdrop: tinted gradients + 3D field ── */}
      <div className="story-gradients" aria-hidden="true" style={{ opacity: storyStage === 3 ? 0 : 1 }}>
        {[0, 1, 2].map(n => (
          <div key={n} className={`story-gradient story-gradient--${n}`} style={{ opacity: Math.min(storyStage, 2) === n ? 1 : 0 }} />
        ))}
      </div>
      {!reduceMotion && <GravityField controlRef={controlRef} onReady={handleSceneReady} />}
      {!revealed && !reduceMotion && <Preloader ready={sceneReady} onDone={handleLoaderDone} />}

      {/* Header / Navbar */}
      <motion.header
        className={`header-glass${storyStage < 3 ? " header-glass--story" : ""}`}
        initial={{ opacity: 0, y: -16 }}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
      >
        <div className="container nav-container">

          {/* Logo */}
          <a href="#" className="logo-wrapper" id="nav-logo" aria-label="Slick home">
            <SlickLogo />
          </a>

          {/* Divider */}
          <div className="nav-divider" />

          {/* Desktop Nav Links */}
          <nav className="nav-links-wrapper" aria-label="Main">
            <ul className="nav-links">
              <li><a href="#features" className="nav-link">Features</a></li>
              <li><a href="#journey" className="nav-link">Why Slick</a></li>
              <li><a href="#flows" className="nav-link">How it works</a></li>
              <li><a href="#pricing" className="nav-link">Pricing</a></li>
              <li><a href="#faq" className="nav-link">FAQ</a></li>
            </ul>
          </nav>

          {/* Right actions */}
          <div className="nav-actions">
            <a href="https://app.slickhrms.com" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Sign in</a>
            <OrbPill className="nav-cta" onClick={() => setDemoModalOpen(true)}>Book a demo</OrbPill>

            {/* Mobile toggle */}
            <button
              className="mobile-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu-links"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.div
              className="mobile-menu"
              id="mobile-menu-links"
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              style={{ overflow: "hidden" }}
            >
              <a href="#features"    className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Features</a>
              <a href="#journey"  className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Why Slick</a>
              <a href="#flows"    className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>How it works</a>
              <a href="#pricing"     className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
              <a href="#faq"         className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
              <a href="https://app.slickhrms.com" target="_blank" rel="noopener noreferrer" className="mobile-nav-link">Sign in</a>
              <button type="button" className="btn btn-primary" style={{ marginTop: "0.5rem" }} onClick={() => { setMobileMenuOpen(false); setDemoModalOpen(true); }}>Book a Demo</button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main className="story">
        {/* ── 01 HERO ── */}
        <section className="story-section story-hero">
          <div className="story-hero-row">
            <div className="story-hero-left">
              <motion.p className="story-eyebrow" {...heroIn(0.15, 14)}>[ HR &amp; employee platform ]</motion.p>
              <motion.h1 className="story-headline" {...heroIn(0.28, 22, 1)}>
                Less admin.<br className="story-br-sm" /> More people.
              </motion.h1>
            </div>
            <motion.div className="story-hero-right" {...heroIn(0.45, 22)}>
              <p className="story-hero-copy">
                Slick brings attendance, leave, payroll, exits and projects into one calm workspace — so HR can focus on people, not paperwork.
              </p>
              <div className="story-hero-ctas">
                <OrbPill solid onClick={() => setOnboardOpen(true)}>Start your workspace</OrbPill>
                <button type="button" className="story-text-link" onClick={() => setDemoModalOpen(true)}>Book a demo</button>
              </div>
              <p className="story-credit">Attendance · Leave · Payroll · Exit · Projects</p>
              <p className="story-scroll-cue" aria-hidden="true"><ArrowDown size={14} /> Scroll</p>
            </motion.div>
          </div>
        </section>

        {/* ── 02 CHAOS ── */}
        <section className="story-section story-drop">
          <div className="story-grid">
            <div className="story-col-main">
              <StoryReveal as="p" className="story-label">[ 02 — Before Slick ]</StoryReveal>
              <StoryReveal as="h2" className="story-heading" delay={0.1}>When HR runs<br />on spreadsheets.</StoryReveal>
              <StoryReveal as="p" className="story-copy" delay={0.2}>
                Paper registers, approvals buried in chat threads, payroll rebuilt by hand every month.
                Keep scrolling and watch it all come crashing down — the way it does for most growing teams.
              </StoryReveal>
            </div>
            <StoryReveal className="story-col-side story-cards" delay={0.25}>
              {[
                { idx: "01", key: "Attendance", value: "Paper registers", desc: "Proxy check-ins nobody catches" },
                { idx: "02", key: "Leave", value: "Chat approvals", desc: "Requests lost in busy threads" },
                { idx: "03", key: "Payroll", value: "Spreadsheets", desc: "Errors found after payday" },
              ].map(card => (
                <div className="glass-card" key={card.idx}>
                  <div className="glass-card-inner">
                    <div className="glass-card-head">
                      <span>{card.idx}</span>
                      <span className="glass-card-key">{card.key}</span>
                      <span className="glass-card-dot" />
                    </div>
                    <p className="glass-card-value">{card.value}</p>
                    <p className="glass-card-desc">{card.desc}</p>
                  </div>
                </div>
              ))}
            </StoryReveal>
          </div>
        </section>

        {/* ── 03 ORDER ── */}
        <section className="story-section story-shape">
          <div>
            <StoryReveal as="p" className="story-label">[ 03 — With Slick ]</StoryReveal>
            <StoryReveal as="h2" className="story-heading story-heading--narrow" delay={0.1}>Chaos, then order.</StoryReveal>
          </div>
          <div className="story-shape-foot">
            <StoryReveal as="p" className="story-copy" delay={0.15}>
              Every check-in, leave request and payslip finds its place in one system. Move your cursor
              through it and watch the order ripple, scatter, and recover.
            </StoryReveal>
            <StoryReveal className="story-hint-wrap" delay={0.28}>
              <span className="story-hint"><MousePointer2 size={14} aria-hidden="true" /> Swipe through it</span>
            </StoryReveal>
          </div>
        </section>

        {/* ── 04 RELEASE ── */}
        <section className="story-section story-release">
          <div className="story-release-inner">
            <StoryReveal as="p" className="story-label">[ 04 — Effortless ]</StoryReveal>
            <StoryReveal as="h2" className="story-heading story-heading--xl" delay={0.12}>And then,<br />effortless.</StoryReveal>
            <StoryReveal as="p" className="story-copy story-copy--center" delay={0.24}>
              The busywork lifts off your desk. Check-ins, approvals and payslips run on their own — and your
              team gets back to the work that matters.
            </StoryReveal>
            <StoryReveal className="story-release-ctas" delay={0.34}>
              <OrbPill solid onClick={() => setOnboardOpen(true)}>Start your workspace</OrbPill>
              <button type="button" className="story-text-link" onClick={() => setDemoModalOpen(true)}>Book a demo</button>
            </StoryReveal>
          </div>
        </section>
      </main>

      {/* Everything after the story paints above the fixed 3D canvas */}
      <div className="page-rest">

      {/* ── PRODUCT SHOWCASE ── */}
      <section className="showcase-section">
        <div className="container showcase-grid">
          <Reveal className="showcase-copy">
            <span className="section-tag">Inside Slick</span>
            <h2 className="section-title">Your whole workforce, one calm dashboard</h2>
            <p>
              Live attendance, pending approvals, payroll status and team activity — everything an HR lead
              checks every morning, on one screen.
            </p>
            <div className="hero-stats-row">
              {[
                { num: "3-level", lbl: "Approval chains" },
                { num: "2-step", lbl: "Secure sign-in" },
                { num: "1-click", lbl: "Payroll run" },
              ].map((s, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <div className="hero-stat-div" />}
                  <div className="hero-stat-item">
                    <div className="hero-stat-num">{s.num}</div>
                    <div className="hero-stat-lbl">{s.lbl}</div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </Reveal>
          <Reveal className="hero-clario-right" delay={0.1}>
          <div className="hero-screenshot-wrap" role="img" aria-label="Slick dashboard showing attendance insights, task overview and a monthly report">
            <SlickDashboardMockup />
            {/* Floating badge — all records */}
            <div className="hero-float-badge hero-float-badge--top">
              <div className="hfb-avatars">
                {["#7c3aed","#3431CC","#059669"].map((c,i) => (
                  <div key={i} className="hfb-avatar" style={{ background: c, marginLeft: i ? "-6px" : 0 }}>{["P","A","R"][i]}</div>
                ))}
              </div>
              <div>
                <div className="hfb-title">All employee records in one workspace</div>
                <div className="hfb-sub" style={{ color: "#ec4899", fontWeight: 700 }}>25.2K+ Employee Profiles</div>
              </div>
            </div>
            {/* Floating badge — client journey */}
            <div className="hero-float-badge hero-float-badge--mid">
              <div className="hfb-journey">
                <div className="hfb-journey-title">Attendance Journey</div>
                {[
                  { label: "Check-in Recorded", time: "Jun 23 · 9:40 AM", done: true },
                  { label: "Mid-day Sync", time: "Jun 23 · 1:20 PM", done: true },
                  { label: "Check-out Pending", time: "", done: false },
                ].map((step, si) => (
                  <div key={si} className="hfb-step">
                    <div className={`hfb-dot ${step.done ? "hfb-dot--done" : "hfb-dot--pending"}`} />
                    <div>
                      <div className="hfb-step-lbl">{step.label}</div>
                      {step.time && <div className="hfb-step-time">{step.time}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Floating badge — export */}
            <div className="hero-float-badge hero-float-badge--bot">
              <div>
                <div className="hfb-export-title">Monthly Report</div>
                <div className="hfb-export-sub">Shared with 12 team members</div>
              </div>
              <span className="hfb-export-btn" aria-hidden="true">Export File ↗</span>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* ── TRUST STRIP ────────────────────────────────── */}
      <section className="trust-strip">
        <div className="container">
          <Reveal as="p" className="trust-strip-label" duration={0.4}>Built for teams across every industry</Reveal>
          <ul className="trust-logos">
            {[
              { Icon: Briefcase,     name: "IT & Services" },
              { Icon: ShoppingBag,   name: "Retail" },
              { Icon: Factory,       name: "Manufacturing" },
              { Icon: HeartPulse,    name: "Healthcare" },
              { Icon: Truck,         name: "Logistics" },
              { Icon: GraduationCap, name: "Education" },
            ].map(({ Icon, name }) => (
              <li key={name} className="trust-logo-item">
                <Icon size={18} aria-hidden="true" /> {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── The Slick journey: pinned, scroll-driven walkthrough ── */}
      <Journey onStart={() => setOnboardOpen(true)} onDemo={() => setDemoModalOpen(true)} />

      {/* Main Features & Marketplace Tabs Section */}
      <section className="container" id="features" style={{ padding: "6rem 0" }}>
        <Reveal className="section-header">
          <span className="section-tag">Platform Modules</span>
          <h2 className="section-title">Everything HR needs, in one workspace</h2>
          <p>
            Start with the modules your team needs today and add more as you grow — from core HR
            administration to employee engagement.
          </p>
        </Reveal>

        {/* Tab switch navigation (Petpooja style) */}
        <div className="tabs-container">
          <div className="tab-nav" id="marketplace-tabs" role="tablist" aria-label="Platform modules">
            {Object.keys(tabsData).map((key) => (
              <button
                key={key}
                className={`tab-btn ${activeTab === key ? "active" : ""}`}
                onClick={() => setActiveTab(key)}
                id={`tab-${key}`}
                role="tab"
                aria-selected={activeTab === key}
              >
                {activeTab === key && (
                  <motion.span
                    layoutId="module-tab-indicator"
                    className="tab-indicator"
                    transition={{ type: "spring", bounce: 0, visualDuration: 0.3 }}
                  />
                )}
                <span className="tab-label">{tabsData[key].tag}</span>
              </button>
            ))}
          </div>

          {/* Grid of features corresponding to selected tab — replays its entrance on every tab switch */}
          <AnimatePresence mode="wait">
            <motion.div
              className="features-grid"
              id="features-display-grid"
              key={activeTab}
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              exit={reduceMotion ? undefined : "hidden"}
              variants={staggerContainerVariants}
            >
              {tabsData[activeTab].features.map((feature, idx) => (
                <motion.div className="feature-card" key={idx} variants={fadeUpVariants} transition={{ duration: 0.35, ease: EASE_OUT }}>
                  <div className="feature-icon-wrapper">
                    {feature.icon}
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-desc">{feature.desc}</p>
                  <button type="button" className="feature-link" onClick={() => setDemoModalOpen(true)}>
                    See it in a demo <ChevronRight size={14} />
                  </button>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── Feature strip ── */}
      <FeatureMarquee />

      {/* ── How work flows: the three journeys HR runs most ── */}
      <section className="flows-section" id="flows">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-tag">How it flows</span>
            <h2 className="section-title">From check-in to payslip, without the chasing</h2>
            <p>Every request has an owner, a next step and a record. Pick a workflow to see who does what.</p>
          </Reveal>

          <div className="tab-nav flows-tabs" role="tablist" aria-label="Workflows">
            {Object.entries(FLOWS).map(([key, flow]) => (
              <button
                key={key}
                type="button"
                className={`tab-btn ${activeFlow === key ? "active" : ""}`}
                onClick={() => setActiveFlow(key)}
                role="tab"
                aria-selected={activeFlow === key}
              >
                {activeFlow === key && (
                  <motion.span layoutId="flow-tab-indicator" className="tab-indicator" transition={{ type: "spring", bounce: 0, visualDuration: 0.3 }} />
                )}
                <span className="tab-label">{flow.tag}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFlow}
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              exit={reduceMotion ? undefined : "hidden"}
              variants={staggerContainerVariants}
            >
              <p className="flows-intro">{FLOWS[activeFlow].intro}</p>
              <ol className="flows-track">
                {FLOWS[activeFlow].steps.map((step, i) => (
                  <motion.li key={step.title} className="flows-step" variants={fadeUpVariants} transition={{ duration: 0.35, ease: EASE_OUT }}>
                    <span className="flows-num" aria-hidden="true">{i + 1}</span>
                    <span className="flows-who">{step.who}</span>
                    <h3 className="flows-title">{step.title}</h3>
                    <p className="flows-desc">{step.desc}</p>
                  </motion.li>
                ))}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 3D Interactive Tilt Card Showcase */}
      <section className="interactive-showcase">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-tag">Why Slick</span>
            <h2 className="section-title">Built for the way modern teams work</h2>
            <p>Attendance you can trust, approvals that follow your org chart, and payroll that reads both.</p>
          </Reveal>

          <RevealStagger className="showcase-grid" id="3d-showcase-grid">
            <RevealItem>
              <TiltCard>
                <div className="tilt-icon-wrapper">
                  <Radar size={26} />
                </div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Attendance you can trust</h3>
                <p style={{ fontSize: "0.9rem" }}>
                  Geo-fenced check-ins, approved WFH days and manager-approved corrections — no proxy punches, no edited registers.
                </p>
              </TiltCard>
            </RevealItem>

            <RevealItem>
              <TiltCard>
                <div className="tilt-icon-wrapper">
                  <GitBranch size={26} />
                </div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Approvals that follow your org</h3>
                <p style={{ fontSize: "0.9rem" }}>
                  Leave, WFH, corrections and exits go to the right manager, then HR or leadership — with a record of who approved each step.
                </p>
              </TiltCard>
            </RevealItem>

            <RevealItem>
              <TiltCard>
                <div className="tilt-icon-wrapper">
                  <IndianRupee size={26} />
                </div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Payroll that reads attendance</h3>
                <p style={{ fontSize: "0.9rem" }}>
                  Unpaid leave becomes loss-of-pay on its own, PF and professional tax are applied, and payslips are one click away.
                </p>
              </TiltCard>
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

      {/* Why Slick — Benefits section with 3D avatars */}
      <section className="why-section">
        {/* Left avatar */}
        <div className="why-avatar why-avatar--left" aria-hidden="true">
          <WhyTeamCard />
        </div>
        {/* Right avatar */}
        <div className="why-avatar why-avatar--right" aria-hidden="true">
          <WhyKudosCard />
        </div>

        <div className="container why-inner">
          <Reveal as="p" className="why-subtitle">One platform for everything — whether you&apos;re a startup, growing SME, or large enterprise. Slick simplifies your daily HR routine.</Reveal>
          <RevealStagger className="why-grid">
            {[
              { icon:<Users size={32}/>,        label:"Applicable to all industries",     color:"#6366f1" },
              { icon:<TrendingUp size={32}/>,   label:"Improved organisational efficiency",color:"#3431CC" },
              { icon:<Award size={32}/>,        label:"Enhanced human capital management", color:"#8b5cf6" },
              { icon:<Shield size={32}/>,       label:"Boosting workplace accountability", color:"#3431CC" },
              { icon:<Zap size={32}/>,          label:"One-stop HR solution",              color:"#6366f1" },
              { icon:<HeartHandshake size={32}/>,label:"Employee happiness first",         color:"#8b5cf6" },
            ].map((item, i) => (
              <RevealItem className="why-card" key={i}>
                <div className="why-card-icon" style={{ color: item.color }}>{item.icon}</div>
                <p className="why-card-label">{item.label}</p>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="stats-section">
        <RevealStagger className="container stats-grid" id="stats-numbers-grid">
          <RevealItem className="stat-item">
            <div className="stat-number"><StatCounter endNumber={15} suffix="+" /></div>
            <div className="stat-label">Modules in one workspace</div>
          </RevealItem>
          <RevealItem className="stat-item">
            <div className="stat-number"><StatCounter endNumber={3} suffix=" levels" /></div>
            <div className="stat-label">Approval chains you control</div>
          </RevealItem>
          <RevealItem className="stat-item">
            <div className="stat-number"><StatCounter endNumber={5} suffix="+" /></div>
            <div className="stat-label">Built-in roles, plus custom</div>
          </RevealItem>
          <RevealItem className="stat-item">
            <div className="stat-number"><StatCounter endNumber={2} suffix="-step" /></div>
            <div className="stat-label">Secure sign-in</div>
          </RevealItem>
        </RevealStagger>
      </section>

      {/* Dark CTA Banner */}
      <section className="cta-banner">
        <div className="container cta-banner-grid">
          {/* Left */}
          <Reveal className="cta-banner-left">
            <h2 className="cta-banner-title">Let&apos;s automate<br />what&apos;s slowing<br />you down.</h2>
            <p className="cta-banner-sub">Seamless HR operations, attendance tracking &amp; employee engagement — all in one Slick dashboard.</p>
            <button type="button" className="btn cta-banner-btn" onClick={() => setDemoModalOpen(true)}>Get Started <ArrowRight size={16} /></button>
          </Reveal>

          {/* Right — layered dashboard mockup */}
          <Reveal
            className="cta-banner-visual"
            delay={0.15}
            variants={{ hidden: { opacity: 0, scale: 0.94 }, visible: { opacity: 1, scale: 1 } }}
          >
            {/* Back card */}
            <div className="cta-card cta-card-back">
              <div style={{ display:"flex", alignItems:"center", gap:"0.4rem", marginBottom:"0.75rem" }}>
                <div style={{ width:10, height:10, borderRadius:"50%", background:"#ef4444" }} />
                <div style={{ width:10, height:10, borderRadius:"50%", background:"#eab308" }} />
                <div style={{ width:10, height:10, borderRadius:"50%", background:"#22c55e" }} />
              </div>
              {/* Mini sidebar */}
              <div style={{ display:"flex", gap:"0.6rem" }}>
                <div style={{ width:72, background:"#3431CC", borderRadius:8, padding:"0.6rem 0.5rem", display:"flex", flexDirection:"column", gap:"0.4rem" }}>
                  {["Dashboard","Employees","Attendance","Leave","Finance"].map((item,i)=>(
                    <div key={i} style={{ fontSize:"0.5rem", color: i===0 ? "#fff" : "rgba(255,255,255,0.5)", fontWeight:700, background: i===0 ? "rgba(255,255,255,0.15)" : "transparent", borderRadius:4, padding:"0.25rem 0.4rem", fontFamily:"var(--font-heading)" }}>{item}</div>
                  ))}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:"0.6rem", fontWeight:700, color:"var(--secondary)", marginBottom:"0.4rem", fontFamily:"var(--font-heading)" }}>Today&apos;s Employees</div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0.35rem", marginBottom:"0.5rem" }}>
                    {[["Present","8"],["On Leave","2"],["Late","1"],["Total","11"]].map(([l,v],i)=>(
                      <div key={i} style={{ background:"rgba(52,49,204,0.06)", borderRadius:6, padding:"0.35rem 0.5rem" }}>
                        <div style={{ fontSize:"0.45rem", color:"var(--text-muted)", fontWeight:600 }}>{l}</div>
                        <div style={{ fontSize:"0.8rem", fontWeight:800, color:"var(--secondary)", fontFamily:"var(--font-heading)" }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  {/* Donut stand-in */}
                  <div style={{ display:"flex", justifyContent:"center", margin:"0.3rem 0" }}>
                    <svg viewBox="0 0 60 60" width="55" height="55">
                      <circle cx="30" cy="30" r="22" fill="none" stroke="#e5e7eb" strokeWidth="10"/>
                      <circle cx="30" cy="30" r="22" fill="none" stroke="#3431CC" strokeWidth="10" strokeDasharray="87 51" strokeDashoffset="22" strokeLinecap="round"/>
                      <circle cx="30" cy="30" r="22" fill="none" stroke="#a5b4fc" strokeWidth="10" strokeDasharray="30 108" strokeDashoffset="-65" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Front floating card */}
            <div className="cta-card cta-card-front">
              <div style={{ fontSize:"0.6rem", fontWeight:700, color:"var(--primary)", textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:"0.4rem", fontFamily:"var(--font-heading)" }}>Attendance Log</div>
              {[["Aarav Singh","Present","#16a34a"],["Priya Mehta","Present","#16a34a"],["Rohit Kumar","Late","#d97706"],["Sneha Joshi","Absent","#dc2626"]].map(([name,status,color],i)=>(
                <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"0.3rem 0", borderBottom: i<3 ? "1px solid rgba(18,16,99,0.05)" : "none" }}>
                  <span style={{ fontSize:"0.62rem", color:"var(--secondary)", fontWeight:600 }}>{name}</span>
                  <span style={{ fontSize:"0.58rem", color, fontWeight:700 }}>{status}</span>
                </div>
              ))}
            </div>

            {/* Glow ring */}
            <div className="cta-glow-ring" />
          </Reveal>
        </div>
      </section>

      {/* ── Built-in safeguards ── */}
      <section className="safeguards-section" id="security">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-tag">Built-in safeguards</span>
            <h2 className="section-title">Serious about people data</h2>
            <p>HR holds your most sensitive records. Slick protects them by default — no add-ons, no settings to remember.</p>
          </Reveal>
          <RevealStagger className="safeguards-grid">
            {[
              { Icon: KeyRound, title: "Two-step sign-in", desc: "Password plus a one-time code to your work email, with lockout after repeated wrong attempts." },
              { Icon: Database, title: "Your company only", desc: "Every record is scoped to your organisation. Nobody outside it can read or change your data." },
              { Icon: ShieldCheck, title: "Permissions enforced on the server", desc: "Roles aren't just hidden buttons — every request is checked against what that person may do." },
              { Icon: EyeOff, title: "Sensitive IDs masked", desc: "PAN and bank details are shown masked, never sent to the browser in full." },
              { Icon: FileCheck2, title: "Tamper-proof documents", desc: "Payslips and invoices are generated from saved records — nobody can edit the numbers on the way out." },
              { Icon: UserCheck, title: "Every approval on record", desc: "Who approved which step, and when — for leave, corrections, WFH and exits." },
            ].map(({ Icon, title, desc }) => (
              <RevealItem key={title} className="safeguard-card">
                <span className="safeguard-icon"><Icon size={20} aria-hidden="true" /></span>
                <h3 className="safeguard-title">{title}</h3>
                <p className="safeguard-desc">{desc}</p>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────── */}
      <section className="testimonials-section">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-tag">Our Testimonials</span>
            <h2 className="section-title">Trusted by HR teams at growing businesses</h2>
          </Reveal>
          <RevealStagger className="testimonials-grid">
            {[
              {
                quote: "Managing our HR has never been easier. Everything from attendance to payroll now happens automatically, helping our team stay productive and close on operations instead of repetitive tasks.",
                name: "Sara T.",
                role: "HR Manager, Startup",
                rating: 5,
              },
              {
                quote: "The workflow automation saves us hours every week. We used to spend half our day chasing approvals — now it all happens in the background. Slick has completely changed how we work.",
                name: "John D.",
                role: "Operations Lead, SME",
                rating: 5,
              },
              {
                quote: "Having every employee interaction and activity history in one HR platform has completely changed how we work. It's intuitive, reliable, and keeps our entire team aligned.",
                name: "Emily K.",
                role: "CEO, Scale-up",
                rating: 5,
              },
            ].map((t, i) => (
              <RevealItem key={i} className="testimonial-card">
                <div className="testimonial-quote-mark" aria-hidden="true">&ldquo;</div>
                <p className="testimonial-text">{t.quote}</p>
                <div className="testimonial-footer">
                  <div className="testimonial-stars" role="img" aria-label={`Rated ${t.rating} out of 5`}>
                    {Array.from({ length: t.rating }).map((_, si) => (
                      <Star key={si} size={13} fill="#ec4899" color="#ec4899" />
                    ))}
                  </div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="pricing-section" id="pricing">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-tag">Pricing Plans</span>
            <h2 className="section-title">Simple pricing that scales with your team</h2>
            <p>Transparent plans for startups through to large, distributed enterprises.</p>
          </Reveal>

          <RevealStagger className="pricing-grid">
            {plansLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="pricing-card" style={{ minHeight: 340, opacity: 0.4, animation: 'pulse 1.5s infinite' }} />
              ))
            ) : plans.length === 0 ? (
              <div className="pricing-empty">
                <p>Plans are tailored to your team size. <button type="button" className="faq-link" onClick={() => setDemoModalOpen(true)}>Talk to sales</button> for a quote.</p>
              </div>
            ) : plans.map((plan, idx) => {
              const isPopular = idx === Math.floor(plans.length / 2);
              const isCustom  = plan.price === 0;
              const priceDisplay = isCustom
                ? <div className="price-val">Custom<span></span></div>
                : <div className="price-val">₹{plan.price.toLocaleString('en-IN')}<span>/{plan.billing_cycle === 'yearly' ? 'yr' : 'mo'}</span></div>;
              return (
                <RevealItem key={plan.id} className={`pricing-card${isPopular ? ' popular' : ''}`}>
                  <h3 className="price-title">{plan.name}</h3>
                  {priceDisplay}
                  {plan.max_members > 0 && (
                    <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 8 }}>
                      Up to {plan.max_members} employees
                    </p>
                  )}
                  <ul className="price-features">
                    {plan.features.map((f, fi) => (
                      <li key={fi}><Check size={16} /> {featLabel(f)}</li>
                    ))}
                  </ul>
                  <button
                    className={`btn ${isPopular ? 'btn-primary' : 'btn-outlined'}`}
                    style={{ marginTop: 'auto', width: '100%', cursor: 'pointer' }}
                    onClick={() => setDemoModalOpen(true)}
                  >
                    {isCustom ? 'Contact Sales' : `Choose ${plan.name}`}
                  </button>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section" id="faq">
        <div className="container faq-grid">
          {/* Left */}
          <Reveal className="faq-left">
            <span className="faq-tag">FAQs</span>
            <h2 className="faq-title">Frequently asked<br />questions</h2>
            <p className="faq-subtitle">Can&apos;t find what you&apos;re looking for? <a href="mailto:hello@slickcrm.ai" className="faq-link">Email our team</a>.</p>
          </Reveal>

          {/* Right — accordion */}
          <RevealStagger className="faq-list">
            {[
              {
                q: "Who can use Slick?",
                a: "Any organisation with people to manage — startups, SMEs and larger teams. Start with attendance and leave, and switch on payroll, exits and projects as you grow."
              },
              {
                q: "How does check-in work?",
                a: "Employees check in from the web or app. With a geo-fence on, check-ins only count inside your office radius (you can add several offices). On an approved work-from-home day they can check in from anywhere. Missed punches are fixed through a correction request the manager approves."
              },
              {
                q: "Can I set up my own leave policy?",
                a: "Yes. Set casual, sick, earned, maternity and paternity entitlements, carry-forward, unpaid-leave and loss-of-pay rules, your holiday calendar, and how many approval levels a request needs (1, 2 or 3). Weekends and public holidays are never deducted."
              },
              {
                q: "How does payroll work?",
                a: "Define each employee's salary structure — basic, HRA, allowances, PF and professional tax. Approved unpaid leave becomes loss-of-pay automatically, you run payroll for the month in one step, and employees download their payslips as PDFs."
              },
              {
                q: "What happens when someone leaves?",
                a: "The employee resigns in the app, their manager reviews it, and HR confirms the exit and starts the notice period. Clearance items are tracked, the full & final settlement is accepted by the employee and marked paid, and relieving and experience letters are generated."
              },
              {
                q: "Is employee data secure?",
                a: "Sign-in needs a password and a one-time code sent to your work email. Every record is limited to your own company, permissions are checked on the server for every action, sensitive IDs like PAN are masked, and payslips are generated only from saved records."
              },
              {
                q: "Does Slick include project management?",
                a: "Yes. Projects, tasks, tickets, clients and assets come with their own role-based permissions, so you can give someone access to projects without giving them HR access."
              },
            ].map((item, i) => (
              <RevealItem key={i}>
                <FaqItem question={item.q} answer={item.a} />
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* ── Demo CTA Banner ── */}
      <section className="demo-cta-section">
        <div className="container">
          <div className="demo-cta-wrap">
            <div className="demo-cta-char demo-cta-char--left" aria-hidden="true">
              <DemoHostCard />
            </div>

            {/* Card content */}
            <Reveal className="demo-cta-card">
              <h2 className="demo-cta-title">Experience Is Worth More Than Words</h2>
              <p className="demo-cta-subtitle">See Slick with your own workflows in a 30-minute walkthrough. Pick a slot and we&apos;ll tailor the demo to your team.</p>
              <motion.button className="btn btn-primary demo-cta-btn" whileTap={{ scale: 0.96 }} onClick={() => setDemoModalOpen(true)}>
                <CalendarIcon size={17} /> Schedule a demo
              </motion.button>
            </Reveal>

            <div className="demo-cta-char demo-cta-char--right" aria-hidden="true">
              <DemoCallCard />
            </div>
          </div>
        </div>
      </section>

      </div>

      {/* ── Onboard Flow ── */}
      <AnimatePresence>
        {onboardOpen && (
          <OnboardFlow key="onboard-flow" plans={plans} onClose={() => setOnboardOpen(false)} />
        )}
      </AnimatePresence>

      {/* ── Demo Modal ── */}
      <AnimatePresence>
        {demoModalOpen && (
          <motion.div
            className="demo-modal-overlay"
            data-native-scroll
            onClick={() => { setDemoModalOpen(false); setDemoError(''); }}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="demo-modal"
              onClick={e => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Book a free demo"
              initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
            >
              <button className="demo-modal-close" onClick={() => { setDemoModalOpen(false); setDemoError(''); }} aria-label="Close dialog"><X size={20}/></button>
            {demoModalSubmitted ? (
              <div style={{ textAlign:"center", padding:"2rem 1rem" }}>
                <CheckCircle2 size={52} color="#22c55e" style={{ margin:"0 auto 1rem" }}/>
                <h3 style={{ marginBottom:".5rem" }}>Request Sent!</h3>
                <p style={{ color:"var(--text-muted)" }}>Our team will reach out within the hour to confirm your demo slot.</p>
                <button className="btn btn-primary" style={{ marginTop:"1.5rem" }} onClick={() => { setDemoModalOpen(false); setDemoModalSubmitted(false); }}>Done</button>
              </div>
            ) : (
              <>
                <div className="demo-modal-header">
                  <h3>Book a Free Demo</h3>
                  <p>Fill in your details and we'll confirm a slot that works for you.</p>
                </div>
                <form className="demo-modal-form" onSubmit={async e => {
                  e.preventDefault();
                  setDemoError('');
                  setDemoSubmitting(true);
                  try {
                    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://api.slickhrms.com'}/demo/request`, {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(demoForm),
                    });
                    if (!res.ok) throw new Error('Failed');
                    setDemoModalSubmitted(true);
                    setDemoForm({ name: '', email: '', phone: '', company: '', team_size: '' });
                  } catch {
                    setDemoError('Something went wrong. Please try again.');
                  } finally {
                    setDemoSubmitting(false);
                  }
                }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="demo-name">Full Name</label>
                    <input id="demo-name" autoComplete="name" className="form-input" type="text" required placeholder="Your full name"
                      value={demoForm.name} onChange={e => setDemoForm(f => ({ ...f, name: e.target.value }))}/>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="demo-email">Work Email</label>
                    <input id="demo-email" autoComplete="email" className="form-input" type="email" required placeholder="you@company.com"
                      value={demoForm.email} onChange={e => setDemoForm(f => ({ ...f, email: e.target.value }))}/>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="demo-phone">Phone Number <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(optional)</span></label>
                    <input id="demo-phone" autoComplete="tel" className="form-input" type="tel" placeholder="+91 98765 43210"
                      value={demoForm.phone} onChange={e => setDemoForm(f => ({ ...f, phone: e.target.value }))}/>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="demo-company">Company Name</label>
                    <input id="demo-company" autoComplete="organization" className="form-input" type="text" required placeholder="Acme Corp"
                      value={demoForm.company} onChange={e => setDemoForm(f => ({ ...f, company: e.target.value }))}/>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="demo-size">Team Size</label>
                    <select id="demo-size" className="form-input" value={demoForm.team_size} onChange={e => setDemoForm(f => ({ ...f, team_size: e.target.value }))}>
                      <option value="">Select team size</option>
                      <option value="1–10">1–10 employees</option>
                      <option value="11–50">11–50 employees</option>
                      <option value="51–200">51–200 employees</option>
                      <option value="200+">200+ employees</option>
                    </select>
                  </div>
                  {demoError && <p role="alert" style={{ color: '#dc2626', fontSize: 13, marginTop: 4 }}>{demoError}</p>}
                  <button className="btn btn-primary" type="submit" disabled={demoSubmitting} style={{ width:"100%", marginTop:".5rem", opacity: demoSubmitting ? 0.7 : 1 }}>
                    {demoSubmitting ? 'Sending…' : 'Confirm Demo Request'}
                  </button>
                </form>
              </>
            )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FOOTER ─────────── */}
      <footer className="g-footer">
        <div className="g-footer-bloom g-footer-bloom--a" aria-hidden="true" />
        <div className="g-footer-bloom g-footer-bloom--b" aria-hidden="true" />

        <div className="g-marquee" aria-hidden="true">
          <div className="g-marquee-track">
            {[0, 1].map(rep => (
              <React.Fragment key={rep}>
                {["Less admin", "More people", "Attendance on autopilot", "Payroll in one click"].map(word => (
                  <span className="g-marquee-item" key={`${rep}-${word}`}>
                    {word}<span className="g-marquee-dot" />
                  </span>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="g-footer-body">
          <div className="g-footer-grid">
            <Reveal className="g-footer-cta">
              <p className="g-footer-label">[ Let&apos;s talk ]</p>
              <h2 className="g-footer-heading">Ready to bring<br />order to HR?</h2>
              <a className="g-email-pill" href="mailto:hello@slickcrm.ai">
                <span>hello@slickcrm.ai</span>
                <span className="orb orb--lg" aria-hidden="true"><ArrowUpRight size={18} /></span>
              </a>
            </Reveal>

            <RevealStagger className="g-footer-cols">
              {[
                { title: "Product", links: [
                  ["Attendance & Shifts", "#features"], ["Leave Management", "#features"],
                  ["Payroll & Payslips", "#features"], ["Exit & FnF", "#flows"],
                ] },
                { title: "Platform", links: [
                  ["Features", "#features"], ["How it flows", "#flows"], ["Security", "#security"],
                  ["Pricing", "#pricing"], ["FAQs", "#faq"], ["Sign in", "https://app.slickhrms.com"],
                ] },
                { title: "Contact", links: [
                  ["hello@slickcrm.ai", "mailto:hello@slickcrm.ai"], ["+91 97735 34787", "tel:+919773534787"],
                  ["Privacy Policy", "#"], ["Terms of Service", "#"],
                ] },
              ].map(col => (
                <RevealItem key={col.title} className="g-footer-col">
                  <h3 className="g-footer-col-title">{col.title}</h3>
                  <ul>
                    {col.links.map(([label, href]) => (
                      <li key={label}>
                        <a
                          href={href}
                          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {label} <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>

          <div className="g-footer-bottom">
            <div className="g-footer-brand">
              <SlickLogo tone="light" />
              <span className="g-footer-copy">© {new Date().getFullYear()} Slick Platforms Inc. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Chat Bot */}
      <ChatBot />
    </MotionConfig>
  );
}
