const fs = require('fs');
const file = 'src/app/page.js';
let content = fs.readFileSync(file, 'utf8');

const standingReplacement = `/* ─── 3D Standing Avatar (Refined) ─────────────────────────── */
function Avatar3DStanding() {
  return (
    <svg viewBox="0 0 220 420" xmlns="http://www.w3.org/2000/svg" className="avatar-3d">
      <style>
        {\`
          @keyframes breathe {
            0%, 100% { transform: scaleY(1); }
            50% { transform: scaleY(1.02) translateY(-2px); }
          }
          @keyframes armMove {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(-2deg); }
          }
          @keyframes headBob {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(1deg) translateY(-1px); }
          }
          .man-torso { animation: breathe 3s ease-in-out infinite; transform-origin: bottom center; }
          .man-arm-right { animation: armMove 3s ease-in-out infinite; transform-origin: 140px 110px; }
          .man-head { animation: headBob 3s ease-in-out infinite; transform-origin: 100px 75px; }
        \`}
      </style>
      <ellipse cx="110" cy="390" rx="70" ry="12" fill="rgba(0,0,0,0.06)"/>
      {/* Right leg (back) */}
      <path d="M 105 220 L 110 365 C 110 375, 130 375, 130 365 L 125 220 Z" fill="#6b7280"/>
      {/* Left leg (front) */}
      <path d="M 85 220 L 75 365 C 75 375, 95 375, 95 365 L 110 220 Z" fill="#9ca3af"/>
      {/* Right shoe (back) */}
      <path d="M 110 365 L 130 380 C 145 385, 110 385, 110 365 Z" fill="#18181b"/>
      {/* Left shoe (front) */}
      <path d="M 75 365 L 60 380 C 60 385, 95 385, 95 365 Z" fill="#18181b"/>
      
      {/* Upper body group (breathing) */}
      <g className="man-torso">
        {/* Torso */}
        <path d="M 75 105 C 65 105, 65 130, 80 140 L 90 230 C 90 240, 125 240, 125 230 L 140 135 C 145 125, 140 100, 130 100 C 110 95, 90 95, 75 105 Z" fill="#1e3a8a"/>
        
        {/* White collar */}
        <path d="M 98 100 L 110 120 L 122 100 Z" fill="#f4f4f5"/>
        <path d="M 90 90 L 105 108 L 110 100 Z" fill="#ffffff"/>
        <path d="M 130 90 L 115 108 L 110 100 Z" fill="#e4e4e7"/>
        
        {/* Left arm (pocket) */}
        <path d="M 78 115 L 55 165 L 65 220" fill="none" stroke="#1e3a8a" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M 65 220 L 75 230" fill="none" stroke="#fca5a5" strokeWidth="10" strokeLinecap="round"/>
        
        {/* Right arm group */}
        <g className="man-arm-right">
          {/* Phone */}
          <rect x="135" y="150" width="20" height="34" rx="3" fill="#3f3f46" transform="rotate(20 145 167)"/>
          <rect x="138" y="153" width="14" height="28" rx="2" fill="#18181b" transform="rotate(20 145 167)"/>
          
          <path d="M 135 110 L 160 150 L 150 185" fill="none" stroke="#1e3a8a" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M 150 185 L 145 175" fill="none" stroke="#fca5a5" strokeWidth="10" strokeLinecap="round"/>
        </g>
        
        {/* Neck */}
        <rect x="102" y="75" width="16" height="25" fill="#fca5a5"/>
        
        {/* Head Group */}
        <g className="man-head">
          {/* Head Base */}
          <path d="M 96 75 C 96 40, 124 40, 124 75 C 124 95, 116 105, 110 105 C 104 105, 96 95, 96 75 Z" fill="#fca5a5"/>
          {/* Ear */}
          <ellipse cx="94" cy="65" rx="5" ry="8" fill="#e8a070"/>
          {/* Hair Front */}
          <path d="M 90 60 C 90 20, 130 20, 130 55 C 130 70, 120 70, 120 60 C 120 50, 95 45, 90 60 Z" fill="#111827"/>
          <path d="M 95 45 C 105 25, 125 35, 130 55 C 130 40, 110 30, 95 45 Z" fill="#1f2937"/>
        </g>
      </g>
    </svg>
  );
}`;

const sittingReplacement = `/* ─── 3D Sitting Avatar (Refined) ─────────────────── */
function Avatar3DSitting() {
  return (
    <svg viewBox="0 0 240 360" xmlns="http://www.w3.org/2000/svg" className="avatar-3d avatar-3d--sit">
      <style>
        {\`
          @keyframes typing {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-3px) rotate(-1deg); }
          }
          @keyframes typingRight {
            0%, 100% { transform: translateY(-3px) rotate(1deg); }
            50% { transform: translateY(0px) rotate(0deg); }
          }
          @keyframes bodySway {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(1deg); }
          }
          .woman-body { animation: bodySway 4s ease-in-out infinite; transform-origin: 120px 280px; }
          .woman-arm-left { animation: typing 0.3s infinite; transform-origin: 90px 170px; }
          .woman-arm-right { animation: typingRight 0.35s infinite; transform-origin: 150px 170px; }
        \`}
      </style>
      <ellipse cx="120" cy="330" rx="80" ry="15" fill="rgba(0,0,0,0.06)"/>
      
      {/* Left leg bent (back) */}
      <path d="M 120 280 C 60 280, 40 320, 60 330 C 80 340, 120 320, 120 310 Z" fill="#a1a1aa"/>
      <ellipse cx="60" cy="325" rx="12" ry="8" fill="#18181b" transform="rotate(20 60 325)"/>
      
      {/* Right leg bent (front) */}
      <path d="M 120 280 C 180 280, 200 320, 180 330 C 160 340, 120 320, 120 310 Z" fill="#71717a"/>
      <ellipse cx="180" cy="325" rx="12" ry="8" fill="#18181b" transform="rotate(-20 180 325)"/>
      
      <g className="woman-body">
        {/* Torso */}
        <path d="M 95 160 C 85 160, 80 180, 85 195 L 95 280 C 95 290, 145 290, 145 280 L 155 195 C 160 180, 155 160, 145 160 Z" fill="#1e3a8a"/>
        {/* Collar/neck line */}
        <path d="M 110 160 C 110 170, 130 170, 130 160 Z" fill="#fca5a5"/>

        {/* Neck */}
        <rect x="112" y="140" width="16" height="25" fill="#fca5a5"/>
        {/* Head */}
        <path d="M 106 145 C 106 100, 134 100, 134 145 C 134 165, 126 175, 120 175 C 114 175, 106 165, 106 145 Z" fill="#fca5a5"/>
        
        {/* Hair */}
        <path d="M 120 95 C 85 95, 95 150, 95 160 C 95 165, 105 165, 105 150 C 105 130, 135 130, 135 150 C 135 165, 145 165, 145 160 C 145 150, 155 95, 120 95 Z" fill="#111827"/>
        <circle cx="100" cy="150" r="12" fill="#111827"/>
        <circle cx="140" cy="150" r="12" fill="#111827"/>

        {/* Laptop Base (attached to body so it sways with her) */}
        <path d="M 80 275 L 160 275 L 170 295 L 70 295 Z" fill="#e4e4e7"/>
        <path d="M 70 295 L 170 295 L 168 300 L 72 300 Z" fill="#a1a1aa"/>
        
        {/* Laptop Screen */}
        <path d="M 90 215 L 150 215 L 160 275 L 80 275 Z" fill="#ffffff"/>
        {/* Apple Logo */}
        <ellipse cx="120" cy="245" rx="5" ry="5" fill="#a1a1aa"/>

        {/* Left arm (in front of laptop) */}
        <g className="woman-arm-left">
          <path d="M 95 170 L 70 230 L 90 275" fill="none" stroke="#1e3a8a" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M 90 275 L 100 282" fill="none" stroke="#fca5a5" strokeWidth="9" strokeLinecap="round"/>
        </g>

        {/* Right arm (in front of laptop) */}
        <g className="woman-arm-right">
          <path d="M 145 170 L 170 230 L 150 275" fill="none" stroke="#1e3a8a" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M 150 275 L 140 282" fill="none" stroke="#fca5a5" strokeWidth="9" strokeLinecap="round"/>
        </g>
      </g>
    </svg>
  );
}`;

let lines = content.split('\n');

// Replace Standing Avatar
let start1 = lines.findIndex(l => l.includes('/* ─── 3D Standing Avatar'));
let end1 = lines.findIndex((l, i) => i > start1 && l.includes('/* ─── 3D Sitting Avatar'));
if (start1 !== -1 && end1 !== -1) {
  lines.splice(start1, end1 - start1, standingReplacement);
}

// Replace Sitting Avatar
// Must recalculate index because array changed length
let start2 = lines.findIndex(l => l.includes('/* ─── 3D Sitting Avatar'));
let end2 = lines.findIndex((l, i) => i > start2 && l.includes('/* ─── Floating Chat Bot'));
if (start2 !== -1 && end2 !== -1) {
  lines.splice(start2, end2 - start2, sittingReplacement);
}

fs.writeFileSync(file, lines.join('\n'));
console.log("Successfully refined avatars with animations!");
