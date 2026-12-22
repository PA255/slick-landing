"use client";

import { Zap } from "lucide-react";

/* Illustrations reused by the journey: they started life as the
   before/after, engagement and payroll sections of the landing page. */

// Shared by both scenes: a circular avatar bust from /public/avatars.
function AvatarBust({ src, size, clipId, ring }) {
  return (
    <>
      <circle cx={size / 2} cy={size / 2} r={size / 2 + 2} fill={ring} />
      <image href={src} x="0" y="0" width={size} height={size} clipPath={`url(#${clipId})`} preserveAspectRatio="xMidYMid slice" />
    </>
  );
}

function SpeechBubble({ x, y, width, text, tailX }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect width={width} height="20" rx="10" fill="#ffffff" />
      <path d={`M${tailX - 5},19 L${tailX},26 L${tailX + 5},19 Z`} fill="#ffffff" />
      <text x={width / 2} y="13.2" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#1e1b4b" fontFamily="var(--font-body), sans-serif">{text}</text>
    </g>
  );
}

const QUEUE = [
  { name: "sneha",  wait: "41 min", delay: "0s" },
  { name: "aarav",  wait: "36 min", delay: "0.2s" },
  { name: "vikram", wait: "29 min", delay: "0.4s" },
  { name: "meera",  wait: "22 min", delay: "0.1s" },
  { name: "isha",   wait: "15 min", delay: "0.3s" },
  { name: "nisha",  wait: "8 min",  delay: "0.5s" },
];

export function BeforeScene() {
  const size = 44;
  return (
    <svg viewBox="0 0 360 260" className="ba-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <clipPath id="before-avatar-clip" clipPathUnits="objectBoundingBox">
          <circle cx="0.5" cy="0.5" r="0.5" />
        </clipPath>
      </defs>
      {/* dark scene */}
      <rect width="360" height="260" fill="#15123c"/>
      <rect x="0" y="222" width="360" height="38" fill="#100d2e"/>
      {/* floor queue line */}
      <path d="M22,214 L338,214" stroke="rgba(255,255,255,0.08)" strokeWidth="2" strokeDasharray="5,4" strokeLinecap="round" fill="none"/>

      {/* The queue */}
      {QUEUE.map((p, i) => {
        const x = 24 + i * 52;
        return (
          <g key={p.name} className="ba-avatar-queue" style={{ animationDelay: p.delay, "--tx": `${x}px`, "--ty": "142px", "--ts": "1" }}>
            <AvatarBust src={`/avatars/${p.name}.svg`} size={size} clipId="before-avatar-clip" ring="rgba(255,255,255,0.14)" />
            <g transform={`translate(${size / 2 - 19},${size + 10})`}>
              <rect width="38" height="13" rx="6.5" fill="rgba(239,68,68,0.16)" />
              <circle cx="7" cy="6.5" r="2.2" fill="#f87171" />
              <text x="22" y="9.2" textAnchor="middle" fontSize="6.6" fontWeight="700" fill="#fca5a5" fontFamily="var(--font-body), sans-serif">{p.wait}</text>
            </g>
          </g>
        );
      })}

      {/* What the queue is thinking */}
      <SpeechBubble x={62} y={92} width={104} text="Is my leave approved?" tailX={36} />
      <SpeechBubble x={196} y={104} width={100} text="Payslip is wrong again" tailX={70} />

      <g className="ba-clock-widget" style={{'--tx': '6px', '--ty': '5px', '--ts': '1'}}>
        <rect width="60" height="66" rx="11" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.11)" strokeWidth="1"/>
        <circle cx="30" cy="30" r="20" fill="rgba(239,68,68,0.1)" stroke="#ef4444" strokeWidth="1.5"/>
        <line x1="30" y1="12" x2="30" y2="17" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
        <line x1="30" y1="43" x2="30" y2="48" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
        <line x1="11" y1="30" x2="16" y2="30" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
        <line x1="44" y1="30" x2="49" y2="30" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="30" cy="30" r="2.5" fill="#ef4444"/>
        <line x1="30" y1="30" x2="30" y2="15" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
        <line x1="30" y1="30" x2="42" y2="35" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
        <text x="5" y="62" fontSize="8" fill="#fca5a5" fontWeight="800" fontFamily="sans-serif">WAITING...</text>
      </g>
      <g className="ba-manual-widget" style={{'--tx': '289px', '--ty': '5px', '--ts': '1'}}>
        <rect x="3" y="6" width="42" height="52" rx="6" fill="rgba(255,255,255,0.05)" transform="rotate(-10,24,32)"/>
        <rect width="44" height="56" rx="7" fill="#1e1c3e" stroke="rgba(255,255,255,0.14)" strokeWidth="1"/>
        <rect x="3" y="3" width="38" height="50" rx="5" fill="rgba(254,249,195,0.88)"/>
        <rect x="6" y="7" width="28" height="4" rx="2" fill="#fbbf24" opacity=".7"/>
        <rect x="6" y="15" width="22" height="2" rx="1" fill="#9ca3af"/>
        <rect x="6" y="20" width="26" height="2" rx="1" fill="#9ca3af"/>
        <rect x="6" y="25" width="18" height="2" rx="1" fill="#ef4444" opacity=".5"/>
        <rect x="6" y="30" width="24" height="2" rx="1" fill="#9ca3af"/>
        <rect x="6" y="35" width="14" height="2" rx="1" fill="#ef4444" opacity=".3"/>
        <rect x="6" y="40" width="20" height="2" rx="1" fill="#9ca3af"/>
        <text x="6" y="52" fontSize="8" fill="#ef4444" fontWeight="800" fontFamily="sans-serif">MANUAL</text>
      </g>
    </svg>
  );
}

const CHECKED_IN = [
  { name: "ananya", time: "09:02", delay: "0.1s" },
  { name: "kabir",  time: "09:04", delay: "0.4s" },
  { name: "arjun",  time: "09:05", delay: "0.7s" },
  { name: "neel",   time: "09:07", delay: "0.2s" },
];

export function AfterScene() {
  const size = 46;
  const xs = [24, 98, 216, 290];
  return (
    <svg viewBox="0 0 360 260" className="ba-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="journey-aft-bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#f0f4ff"/><stop offset="100%" stopColor="#e4eaff"/></linearGradient>
        <clipPath id="after-avatar-clip" clipPathUnits="objectBoundingBox">
          <circle cx="0.5" cy="0.5" r="0.5" />
        </clipPath>
      </defs>
      <rect width="360" height="260" fill="url(#journey-aft-bg)"/>
      <circle cx="14" cy="44" r="4" fill="rgba(52,49,204,0.14)"/>
      <circle cx="344" cy="32" r="3" fill="rgba(52,49,204,0.1)"/>

      {/* Connectors from each person to the geo-fence panel */}
      {xs.map((x, i) => (
        <path
          key={i}
          d={`M${x + size / 2},134 Q${(x + size / 2 + 180) / 2},${i === 1 || i === 2 ? 122 : 110} 180,112`}
          stroke="rgba(52,49,204,0.22)"
          strokeWidth="1.5"
          strokeDasharray="3,3"
          fill="none"
        />
      ))}

      {/* Geo-fence panel: office pin inside its check-in radius */}
      <g transform="translate(122,5)">
        <rect width="116" height="116" rx="14" fill="white" stroke="rgba(52,49,204,0.15)" strokeWidth="1.5"/>
        <rect x="6" y="6" width="104" height="104" rx="10" fill="#f5f7ff"/>
        {/* faint street grid */}
        <path d="M6,34 H110 M6,62 H110 M38,6 V110 M78,6 V110" stroke="rgba(52,49,204,0.08)" strokeWidth="3"/>
        <circle cx="58" cy="50" r="38" fill="rgba(52,49,204,0.08)" stroke="#3431CC" strokeWidth="1.4" strokeDasharray="4,3"/>
        <circle cx="58" cy="50" r="22" fill="rgba(52,49,204,0.1)"/>
        {/* office pin */}
        <path d="M58,30 C51,30 46,35 46,41.5 C46,50 58,60 58,60 C58,60 70,50 70,41.5 C70,35 65,30 58,30 Z" fill="#3431CC"/>
        <circle cx="58" cy="41.5" r="4.6" fill="white"/>
        <rect x="12" y="84" width="92" height="22" rx="7" fill="#3431CC"/>
        <text x="58" y="94" textAnchor="middle" fontSize="6.6" fill="white" fontWeight="800" fontFamily="sans-serif">MAIN OFFICE</text>
        <text x="58" y="102" textAnchor="middle" fontSize="5.6" fill="rgba(255,255,255,0.85)" fontWeight="600" fontFamily="sans-serif">INSIDE 150 M · VERIFIED</text>
      </g>

      {/* Checked-in team */}
      {CHECKED_IN.map((p, i) => (
        <g key={p.name} className="ba-avatar-scan" style={{ animationDelay: p.delay, "--tx": `${xs[i]}px`, "--ty": "136px", "--ts": "1" }}>
          <AvatarBust src={`/avatars/${p.name}.svg`} size={size} clipId="after-avatar-clip" ring="#ffffff" />
          <g transform={`translate(${size - 10},-2)`}>
            <circle cx="6" cy="6" r="7.5" fill="#ffffff" />
            <circle cx="6" cy="6" r="6" fill="#22c55e" />
            <path d="M3.2,6.2 L5.3,8.2 L8.9,4.1" stroke="#ffffff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g transform={`translate(${size / 2 - 22},${size + 8})`}>
            <rect width="44" height="13" rx="6.5" fill="#dcfce7" />
            <text x="22" y="9.1" textAnchor="middle" fontSize="6.6" fontWeight="700" fill="#15803d" fontFamily="var(--font-body), sans-serif">In · {p.time}</text>
          </g>
        </g>
      ))}

      {/* Today's summary */}
      <g className="ba-success-card" style={{ "--tx": "88px", "--ty": "214px", "--ts": "1" }}>
        <rect width="184" height="34" rx="10" fill="#ffffff" stroke="rgba(52,49,204,0.1)" strokeWidth="1"/>
        <text x="12" y="14" fontSize="7" fontWeight="700" fill="#6b7280" fontFamily="var(--font-body), sans-serif">TODAY</text>
        <text x="12" y="26" fontSize="9" fontWeight="800" fill="#121063" fontFamily="var(--font-body), sans-serif">48 / 50 checked in</text>
        <rect x="104" y="15" width="68" height="5" rx="2.5" fill="#e0e7ff"/>
        <rect x="104" y="15" width="65" height="5" rx="2.5" fill="#3431CC"/>
      </g>
    </svg>
  );
}

export function EngagementMockup() {
  return (
    <div className="mockup-container engagement-mockup">
      <div className="mockup-card mockup-main" style={{ background: "#ffffff", borderColor: "var(--border-glass-glow)" }}>
        <h4 style={{ fontSize: "1rem", marginBottom: "1rem", color: "var(--secondary)" }}>Notices</h4>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <div style={{ background: "rgba(18,16,99,0.02)", padding: "0.75rem", borderRadius: "8px", borderLeft: "4px solid var(--primary)", border: "1px solid var(--border-glass)", overflow: "hidden" }}>
            <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--primary)" }}>Everyone · HR</p>
            <p style={{ fontSize: "0.85rem", color: "var(--text-main)", marginTop: "0.15rem", wordBreak: "break-word" }}>&quot;Diwali holidays are on the calendar — office closed 20–21 Oct.&quot;</p>
          </div>
          <div style={{ background: "rgba(18,16,99,0.02)", padding: "0.75rem", borderRadius: "8px", borderLeft: "4px solid var(--accent)", border: "1px solid var(--border-glass)", overflow: "hidden" }}>
            <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--accent)" }}>Engineering · Manager</p>
            <p style={{ fontSize: "0.85rem", color: "var(--text-main)", marginTop: "0.15rem", wordBreak: "break-word" }}>&quot;Welcome Vikram to the team! Say hi in #engineering.&quot;</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PayrollMockup() {
  return (
    <div className="payroll-visual journey-payroll">
                  <div className="payroll-card payroll-card-main">
        <div className="payroll-card-header">
          <div>
            <p style={{ fontSize:"0.7rem", fontWeight:700, color:"var(--text-muted)", textTransform:"uppercase", letterSpacing:"0.06em" }}>June 2026 · 11 Employees</p>
            <h4 style={{ fontSize:"1rem", fontWeight:800, color:"var(--secondary)", fontFamily:"var(--font-heading)", marginTop:"0.2rem" }}>Payroll Summary</h4>
          </div>
          <span className="payroll-status-pill">Auto-Generated</span>
        </div>

        {/* Employee rows */}
        <div className="payroll-table">
          <div className="payroll-table-head">
            <span>Employee</span><span>Days</span><span>Basic</span><span>Net Pay</span>
          </div>
          {[
            { name:"Aarav Singh",   role:"Manager",   days:26, basic:"₹45,000", net:"₹52,340" },
            { name:"Priya Mehta",   role:"Developer", days:24, basic:"₹38,000", net:"₹43,780" },
            { name:"Rohit Kumar",   role:"Designer",  days:25, basic:"₹32,000", net:"₹36,900" },
            { name:"Sneha Joshi",   role:"HR",        days:26, basic:"₹28,000", net:"₹31,450" },
          ].map((emp, i) => (
            <div className="payroll-row" key={i}>
              <div className="payroll-employee">
                <div className="payroll-avatar" style={{ background: ["#ede9fe","#dcfce7","#fef9c3","#fee2e2"][i], color: ["#7c3aed","#16a34a","#ca8a04","#dc2626"][i] }}>
                  {emp.name.split(" ").map(n=>n[0]).join("")}
                </div>
                <div>
                  <p style={{ fontSize:"0.72rem", fontWeight:700, color:"var(--secondary)" }}>{emp.name}</p>
                  <p style={{ fontSize:"0.6rem", color:"var(--text-muted)" }}>{emp.role}</p>
                </div>
              </div>
              <span className="payroll-cell">{emp.days}</span>
              <span className="payroll-cell">{emp.basic}</span>
              <span className="payroll-cell payroll-net">{emp.net}</span>
            </div>
          ))}
        </div>

        {/* Total bar */}
        <div className="payroll-total-bar">
          <span style={{ fontSize:"0.8rem", fontWeight:700, color:"var(--secondary)" }}>Total Disbursement</span>
          <span style={{ fontSize:"1.1rem", fontWeight:800, color:"var(--primary)", fontFamily:"var(--font-heading)" }}>₹1,64,470</span>
        </div>
      </div>
                  <div className="payroll-badge payroll-badge-pdf floating">
        <div style={{ width:32, height:32, borderRadius:8, background:"#fee2e2", color:"#dc2626", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.7rem", fontWeight:800 }}>PDF</div>
        <div>
          <p style={{ fontSize:"0.7rem", fontWeight:700, color:"var(--secondary)" }}>Payslip Ready</p>
          <p style={{ fontSize:"0.6rem", color:"var(--text-muted)" }}>Download &amp; share instantly</p>
        </div>
      </div>
                  <div className="payroll-badge payroll-badge-calc floating-reverse">
        <div style={{ width:32, height:32, borderRadius:"50%", background:"var(--tertiary)", color:"var(--primary)", display:"flex", alignItems:"center", justifyContent:"center" }}>
          <Zap size={16} />
        </div>
        <div>
          <p style={{ fontSize:"0.7rem", fontWeight:700, color:"var(--secondary)" }}>Auto Calculated</p>
          <p style={{ fontSize:"0.6rem", color:"var(--text-muted)" }}>PF · PT · LOP included</p>
        </div>
      </div>
    </div>
  );
}
