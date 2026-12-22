const fs = require('fs');
const file = 'src/app/page.js';
let content = fs.readFileSync(file, 'utf8');

const standingReplacement = `/* ─── 3D Standing Avatar ─────────────────────────── */
function Avatar3DStanding() {
  return (
    <svg viewBox="0 0 220 420" xmlns="http://www.w3.org/2000/svg" className="avatar-3d">
      <ellipse cx="110" cy="390" rx="70" ry="12" fill="rgba(0,0,0,0.06)"/>
      {/* Left leg */}
      <path d="M 90 220 L 75 365 C 75 370, 95 370, 95 365 L 110 220 Z" fill="#a1a1aa"/>
      {/* Right leg */}
      <path d="M 110 220 L 115 365 C 115 370, 135 370, 135 365 L 130 220 Z" fill="#71717a"/>
      {/* Left shoe */}
      <path d="M 75 365 L 60 380 C 60 385, 95 385, 95 365 Z" fill="#18181b"/>
      {/* Right shoe */}
      <path d="M 115 365 L 135 380 C 145 385, 115 385, 115 365 Z" fill="#18181b"/>
      
      {/* Torso */}
      <path d="M 80 100 C 70 100, 70 120, 80 130 L 90 230 C 90 240, 130 240, 130 230 L 140 130 C 150 120, 150 100, 140 100 Z" fill="#1e3a8a"/>
      
      {/* White collar */}
      <path d="M 100 100 L 110 125 L 120 100 Z" fill="#f4f4f5"/>
      <path d="M 90 90 L 105 110 L 110 105 Z" fill="#ffffff"/>
      <path d="M 130 90 L 115 110 L 110 105 Z" fill="#e4e4e7"/>
      
      {/* Left arm */}
      <path d="M 80 110 L 50 160 L 65 220" fill="none" stroke="#1e3a8a" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Left hand in pocket */}
      <path d="M 65 220 L 80 235" fill="none" stroke="#fca5a5" strokeWidth="12" strokeLinecap="round"/>
      
      {/* Right arm */}
      <path d="M 140 110 L 165 150 L 145 190" fill="none" stroke="#1e3a8a" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Right hand */}
      <path d="M 145 190 L 140 175" fill="none" stroke="#fca5a5" strokeWidth="12" strokeLinecap="round"/>
      
      {/* Phone */}
      <rect x="125" y="145" width="22" height="38" rx="4" fill="#3f3f46" transform="rotate(25 136 164)"/>
      <rect x="128" y="148" width="16" height="32" rx="2" fill="#18181b" transform="rotate(25 136 164)"/>

      {/* Neck */}
      <rect x="102" y="70" width="16" height="30" fill="#fca5a5"/>
      {/* Head */}
      <path d="M 96 75 C 96 40, 124 40, 124 75 C 124 95, 116 105, 110 105 C 104 105, 96 95, 96 75 Z" fill="#fca5a5"/>
      {/* Ear */}
      <ellipse cx="94" cy="65" rx="5" ry="8" fill="#e8a070"/>
      {/* Hair */}
      <path d="M 92 60 C 92 35, 126 35, 126 55 C 126 60, 124 65, 120 65 C 115 65, 115 45, 105 45 C 95 45, 95 55, 92 60 Z" fill="#111827"/>
      <path d="M 92 60 L 92 45 C 105 25, 128 35, 128 55 C 128 40, 110 35, 92 60 Z" fill="#1f2937"/>
    </svg>
  );
}`;

const sittingReplacement = `/* ─── 3D Sitting Avatar (laptop) ─────────────────── */
function Avatar3DSitting() {
  return (
    <svg viewBox="0 0 240 360" xmlns="http://www.w3.org/2000/svg" className="avatar-3d avatar-3d--sit">
      <ellipse cx="120" cy="330" rx="80" ry="15" fill="rgba(0,0,0,0.06)"/>
      
      {/* Left leg bent */}
      <path d="M 120 280 C 60 280, 40 320, 60 330 C 80 340, 120 320, 120 310 Z" fill="#a1a1aa"/>
      {/* Right leg bent */}
      <path d="M 120 280 C 180 280, 200 320, 180 330 C 160 340, 120 320, 120 310 Z" fill="#71717a"/>
      {/* Shoes (black flats) */}
      <ellipse cx="60" cy="325" rx="12" ry="8" fill="#18181b" transform="rotate(20 60 325)"/>
      <ellipse cx="180" cy="325" rx="12" ry="8" fill="#18181b" transform="rotate(-20 180 325)"/>
      
      {/* Torso (dark blue sweater) */}
      <path d="M 90 160 C 80 160, 80 180, 90 190 L 95 280 C 95 290, 145 290, 145 280 L 150 190 C 160 180, 160 160, 150 160 Z" fill="#1e3a8a"/>
      
      {/* Collar/neck line */}
      <path d="M 110 160 C 110 170, 130 170, 130 160 Z" fill="#fca5a5"/>

      {/* Laptop Base (White/light grey) */}
      <path d="M 80 280 L 160 280 L 170 300 L 70 300 Z" fill="#e4e4e7"/>
      <path d="M 70 300 L 170 300 L 168 305 L 72 305 Z" fill="#a1a1aa"/>
      
      {/* Laptop Screen (White back) */}
      <path d="M 90 220 L 150 220 L 160 280 L 80 280 Z" fill="#ffffff"/>
      {/* Apple/Logo on back of laptop */}
      <ellipse cx="120" cy="250" rx="5" ry="5" fill="#a1a1aa"/>

      {/* Left arm (typing) */}
      <path d="M 90 170 L 70 230 L 90 275" fill="none" stroke="#1e3a8a" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M 90 275 L 100 285" fill="none" stroke="#fca5a5" strokeWidth="10" strokeLinecap="round"/>

      {/* Right arm (typing) */}
      <path d="M 150 170 L 170 230 L 150 275" fill="none" stroke="#1e3a8a" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M 150 275 L 140 285" fill="none" stroke="#fca5a5" strokeWidth="10" strokeLinecap="round"/>

      {/* Neck */}
      <rect x="112" y="140" width="16" height="25" fill="#fca5a5"/>
      {/* Head */}
      <path d="M 106 145 C 106 100, 134 100, 134 145 C 134 165, 126 175, 120 175 C 114 175, 106 165, 106 145 Z" fill="#fca5a5"/>
      
      {/* Hair (Short dark bob/fluffy) */}
      <path d="M 120 95 C 90 95, 95 145, 90 155 C 90 165, 105 160, 105 150 C 105 130, 135 130, 135 150 C 135 160, 150 165, 150 155 C 145 145, 150 95, 120 95 Z" fill="#111827"/>
      <circle cx="100" cy="145" r="10" fill="#111827"/>
      <circle cx="140" cy="145" r="10" fill="#111827"/>
    </svg>
  );
}`;

let lines = content.split('\n');

// Replace Standing Avatar
let start1 = lines.findIndex(l => l.includes('/* ─── 3D Standing Avatar ─────────────────────────── */'));
let end1 = lines.findIndex((l, i) => i > start1 && l.includes('/* ─── 3D Sitting Avatar (laptop) ─────────────────── */'));
if (start1 !== -1 && end1 !== -1) {
  lines.splice(start1, end1 - start1, standingReplacement);
}

// Replace Sitting Avatar
// Must recalculate index because array changed length
let start2 = lines.findIndex(l => l.includes('/* ─── 3D Sitting Avatar (laptop) ─────────────────── */'));
let end2 = lines.findIndex((l, i) => i > start2 && l.includes('/* ─── Floating Chat Bot ──────────────────────────── */'));
if (start2 !== -1 && end2 !== -1) {
  lines.splice(start2, end2 - start2, sittingReplacement);
}

fs.writeFileSync(file, lines.join('\n'));
console.log("Successfully replaced avatars!");
