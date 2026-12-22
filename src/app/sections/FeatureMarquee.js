"use client";

import {
  Radar,
  House,
  CalendarClock,
  CalendarDays,
  IndianRupee,
  FileCheck2,
  DoorOpen,
  FolderKanban,
  ShieldCheck,
  Megaphone,
  MessagesSquare,
} from "lucide-react";

const TONES = {
  attendance: { bg: "#eef0ff", fg: "#3431cc" },
  location: { bg: "#e0f2fe", fg: "#0369a1" },
  payroll: { bg: "#dcfce7", fg: "#15803d" },
  leave: { bg: "#fff1e6", fg: "#c2410c" },
  insights: { bg: "#f3e8ff", fg: "#7e22ce" },
  security: { bg: "#f1f5f9", fg: "#334155" },
  engagement: { bg: "#fce7f3", fg: "#be185d" },
};

// Every card here is a feature that ships in the Slick app today.
const ROWS = [
  [
    { Icon: Radar, title: "Geo-fenced check-in", tag: "Attendance", tone: "attendance", desc: "Check-ins only count inside your office radius. Several offices? Add them all." },
    { Icon: House, title: "Work from home", tag: "Attendance", tone: "location", desc: "Employees request WFH days; approved days check in from anywhere." },
    { Icon: CalendarClock, title: "Missed-punch fixes", tag: "Attendance", tone: "attendance", desc: "Forgot to check out? Request a correction and your manager approves it." },
    { Icon: CalendarDays, title: "Approval chains", tag: "Leave", tone: "leave", desc: "Manager → HR → CEO, one to three levels, set by your leave policy." },
    { Icon: IndianRupee, title: "Payroll from attendance", tag: "Payroll", tone: "payroll", desc: "Unpaid leave becomes LOP automatically. PF and professional tax built in." },
    { Icon: FileCheck2, title: "PDF payslips", tag: "Payroll", tone: "payroll", desc: "Every employee downloads their own payslip, generated from saved records." },
  ],
  [
    { Icon: DoorOpen, title: "Exit & FnF", tag: "Offboarding", tone: "insights", desc: "Resignation, notice period, clearance checklist and full & final settlement." },
    { Icon: FolderKanban, title: "Projects & tickets", tag: "Projects", tone: "insights", desc: "Projects, tasks, tickets, clients and assets with their own role permissions." },
    { Icon: ShieldCheck, title: "Roles & permissions", tag: "Security", tone: "security", desc: "CEO, Admin, HR, Manager, Member — plus custom roles you design." },
    { Icon: Megaphone, title: "Notices", tag: "Engagement", tone: "engagement", desc: "Company-wide or department announcements, with images, in one feed." },
    { Icon: MessagesSquare, title: "Team messenger", tag: "Engagement", tone: "engagement", desc: "Channels and direct messages built into the same workspace." },
  ],
];

function FeatureCard({ Icon, title, tag, tone, desc }) {
  const t = TONES[tone];
  return (
    <li className="fm-card">
      <div className="fm-card-top">
        <span className="fm-icon" style={{ background: t.bg, color: t.fg }}>
          <Icon size={20} strokeWidth={2} aria-hidden="true" />
        </span>
        <span className="fm-tag" style={{ color: t.fg }}>{tag}</span>
      </div>
      <h3 className="fm-title">{title}</h3>
      <p className="fm-desc">{desc}</p>
    </li>
  );
}

/* Two rows of feature cards drifting in opposite directions. Each row is
 * rendered twice for a seamless loop; the copy is hidden from assistive tech. */
export default function FeatureMarquee() {
  return (
    <section className="fm-section" aria-labelledby="fm-title">
      <div className="container fm-head">
        <span className="section-tag">Everything included</span>
        <h2 className="section-title" id="fm-title">Every HR tool your team needs, built in</h2>
        <p>Attendance, location, payroll, leave and engagement — one platform, one login, one bill.</p>
      </div>

      <div className="fm-rows">
        {ROWS.map((row, r) => (
          <div key={r} className={`fm-row${r === 1 ? " fm-row--reverse" : ""}`}>
            <div className="fm-track">
              <ul className="fm-set">
                {row.map(item => <FeatureCard key={item.title} {...item} />)}
              </ul>
              <ul className="fm-set" aria-hidden="true">
                {row.map(item => <FeatureCard key={item.title} {...item} />)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
