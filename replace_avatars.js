const fs = require('fs');
const file = 'src/app/page.js';
let content = fs.readFileSync(file, 'utf8');

const beforeReplacement = `                  {/* ── QUEUE AVATARS (Matching flat illustration style) ── */}
                  {/* Person 8 (Top Right) - Red shirt, backpack */}
                  <g className="ba-avatar-queue" style={{animationDelay: '0.7s', '--tx': '230px', '--ty': '50px', '--ts': '0.45'}}>
                    <path d="M 25 100 L 22 160 L 15 160 L 18 100" fill="#4b5563"/>
                    <path d="M 35 100 L 38 160 L 31 160 L 28 100" fill="#374151"/>
                    <path d="M 18 40 C 18 30, 42 30, 42 40 L 40 100 C 40 105, 20 105, 20 100 Z" fill="#ef4444"/>
                    <rect x="22" y="45" width="16" height="30" rx="6" fill="#1f2937"/>
                    <circle cx="30" cy="22" r="14" fill="#451a03"/>
                  </g>
                  {/* Person 7 - Light blue shirt */}
                  <g className="ba-avatar-queue" style={{animationDelay: '0.6s', '--tx': '200px', '--ty': '60px', '--ts': '0.5'}}>
                    <path d="M 25 100 L 22 160 L 15 160 L 18 100" fill="#2563eb"/>
                    <path d="M 35 100 L 38 160 L 31 160 L 28 100" fill="#1d4ed8"/>
                    <path d="M 15 45 C 15 35, 45 35, 45 45 L 42 105 C 42 110, 18 110, 18 105 Z" fill="#93c5fd"/>
                    <circle cx="30" cy="22" r="14" fill="#111827"/>
                  </g>
                  {/* Person 6 - Yellow dress, red backpack */}
                  <g className="ba-avatar-queue" style={{animationDelay: '0.5s', '--tx': '170px', '--ty': '70px', '--ts': '0.55'}}>
                    <path d="M 25 100 L 25 160 L 20 160 L 20 100" fill="#fca5a5"/>
                    <path d="M 35 100 L 35 160 L 30 160 L 30 100" fill="#fca5a5"/>
                    <path d="M 15 45 C 15 35, 45 35, 45 45 L 48 110 L 12 110 Z" fill="#fde047"/>
                    <path d="M 18 45 C 18 35, 42 35, 42 45 L 40 80 C 40 85, 20 85, 20 80 Z" fill="#b45309"/>
                    <rect x="22" y="45" width="16" height="25" rx="6" fill="#ef4444"/>
                    <circle cx="30" cy="22" r="13" fill="#451a03"/>
                  </g>
                  {/* Person 5 - Blue jacket */}
                  <g className="ba-avatar-queue" style={{animationDelay: '0.4s', '--tx': '140px', '--ty': '85px', '--ts': '0.6'}}>
                    <path d="M 25 100 L 20 160 L 13 160 L 18 100" fill="#374151"/>
                    <path d="M 35 100 L 40 160 L 33 160 L 28 100" fill="#1f2937"/>
                    <path d="M 12 45 C 12 35, 48 35, 48 45 L 44 105 C 44 110, 16 110, 16 105 Z" fill="#0ea5e9"/>
                    <circle cx="30" cy="22" r="14" fill="#111827"/>
                    <rect x="20" y="18" width="20" height="10" rx="3" fill="#1e3a8a"/>
                  </g>
                  {/* Person 4 - Pink jacket, skirt */}
                  <g className="ba-avatar-queue" style={{animationDelay: '0.3s', '--tx': '110px', '--ty': '100px', '--ts': '0.65'}}>
                    <path d="M 25 100 L 25 160 L 20 160 L 20 100" fill="#fca5a5"/>
                    <path d="M 35 100 L 35 160 L 30 160 L 30 100" fill="#fca5a5"/>
                    <path d="M 15 100 L 45 100 L 42 130 L 18 130 Z" fill="#4c1d95"/>
                    <path d="M 16 45 C 16 35, 44 35, 44 45 L 40 100 L 20 100 Z" fill="#ec4899"/>
                    <circle cx="30" cy="22" r="13" fill="#451a03"/>
                    <circle cx="30" cy="6" r="8" fill="#451a03"/>
                  </g>
                  {/* Person 3 - Yellow sweater, brown pants, hat */}
                  <g className="ba-avatar-queue" style={{animationDelay: '0.2s', '--tx': '80px', '--ty': '115px', '--ts': '0.7'}}>
                    <path d="M 25 100 L 22 160 L 15 160 L 18 100" fill="#78350f"/>
                    <path d="M 35 100 L 38 160 L 31 160 L 28 100" fill="#451a03"/>
                    <path d="M 14 45 C 14 35, 46 35, 46 45 L 42 105 C 42 110, 18 110, 18 105 Z" fill="#fde047"/>
                    <circle cx="30" cy="22" r="14" fill="#fca5a5"/>
                    <rect x="18" y="10" width="24" height="14" rx="4" fill="#92400e"/>
                    <rect x="14" y="20" width="32" height="4" rx="2" fill="#78350f"/>
                  </g>
                  {/* Person 2 - Purple hoodie, backpack */}
                  <g className="ba-avatar-queue" style={{animationDelay: '0.1s', '--tx': '50px', '--ty': '130px', '--ts': '0.75'}}>
                    <path d="M 25 100 L 22 160 L 15 160 L 18 100" fill="#4b5563"/>
                    <path d="M 35 100 L 38 160 L 31 160 L 28 100" fill="#374151"/>
                    <path d="M 12 45 C 12 35, 48 35, 48 45 L 44 105 C 44 110, 16 110, 16 105 Z" fill="#8b5cf6"/>
                    <path d="M 12 45 L 48 105" stroke="#4c1d95" strokeWidth="4"/>
                    <rect x="35" y="75" width="16" height="24" rx="8" fill="#4c1d95" transform="rotate(-30 43 87)"/>
                    <circle cx="30" cy="22" r="14" fill="#111827"/>
                    <circle cx="30" cy="6" r="8" fill="#111827"/>
                  </g>
                  {/* Person 1 - Orange jacket */}
                  <g className="ba-avatar-queue" style={{animationDelay: '0s', '--tx': '20px', '--ty': '145px', '--ts': '0.8'}}>
                    <path d="M 25 100 L 22 160 L 15 160 L 18 100" fill="#1f2937"/>
                    <path d="M 35 100 L 38 160 L 31 160 L 28 100" fill="#111827"/>
                    <path d="M 14 45 C 14 35, 46 35, 46 45 L 42 105 C 42 110, 18 110, 18 105 Z" fill="#f97316"/>
                    <circle cx="30" cy="22" r="13" fill="#111827"/>
                    <circle cx="20" cy="18" r="8" fill="#111827"/>
                  </g>`;

const afterReplacement = `                  {/* ── AFTER AVATARS (Walking towards QR code) ── */}
                  {/* Person 1 (Left) - Man in dark suit */}
                  <g className="ba-avatar-scan" style={{animationDelay: '0.1s', '--tx': '20px', '--ty': '60px', '--ts': '0.9'}}>
                    <path d="M 25 100 L 20 170 L 12 170 L 18 100" fill="#4b5563"/>
                    <rect x="8" y="166" width="14" height="6" rx="3" fill="#1f2937"/>
                    <path d="M 35 100 L 42 160 L 34 160 L 28 100" fill="#374151"/>
                    <rect x="32" y="156" width="14" height="6" rx="3" fill="#111827"/>
                    <path d="M 12 40 C 12 30, 48 30, 48 40 L 44 110 C 44 115, 16 115, 16 110 Z" fill="#1e3a8a"/>
                    <path d="M 14 45 L 8 95" stroke="#1e3a8a" strokeWidth="8" strokeLinecap="round"/>
                    <rect x="2" y="95" width="12" height="20" rx="2" fill="#111827"/>
                    <rect x="6" y="91" width="4" height="4" fill="none" stroke="#374151" strokeWidth="2"/>
                    <path d="M 46 45 L 56 70 L 50 90" stroke="#1e3a8a" strokeWidth="8" strokeLinecap="round" fill="none"/>
                    <rect x="46" y="80" width="8" height="14" rx="2" fill="#e5e7eb" transform="rotate(-20 50 87)"/>
                    <path d="M 50 90 L 48 85" stroke="#fca5a5" strokeWidth="4" strokeLinecap="round"/>
                    <rect x="27" y="25" width="6" height="10" fill="#fca5a5"/>
                    <circle cx="30" cy="18" r="14" fill="#451a03"/>
                  </g>
                  {/* Person 2 (Center-Left) - Woman with long skirt */}
                  <g className="ba-avatar-scan" style={{animationDelay: '0.4s', '--tx': '100px', '--ty': '75px', '--ts': '0.85'}}>
                    <path d="M 20 95 L 10 170 C 10 175, 50 175, 50 170 L 40 95 Z" fill="#e0e7ff"/>
                    <path d="M 18 110 Q 30 115 42 110 M 15 130 Q 30 135 45 130 M 12 150 Q 30 155 48 150" stroke="#818cf8" strokeWidth="2" fill="none"/>
                    <rect x="18" y="170" width="8" height="6" rx="3" fill="#111827"/>
                    <rect x="34" y="170" width="8" height="6" rx="3" fill="#111827"/>
                    <path d="M 16 40 C 16 30, 44 30, 44 40 L 40 100 L 20 100 Z" fill="#1e40af"/>
                    <path d="M 18 45 L 12 85" stroke="#1e40af" strokeWidth="7" strokeLinecap="round"/>
                    <path d="M 42 45 L 48 70 L 44 85" stroke="#1e40af" strokeWidth="7" strokeLinecap="round" fill="none"/>
                    <rect x="40" y="75" width="8" height="14" rx="2" fill="#e5e7eb" transform="rotate(-15 44 82)"/>
                    <path d="M 44 85 L 42 80" stroke="#fca5a5" strokeWidth="4" strokeLinecap="round"/>
                    <rect x="27" y="25" width="6" height="10" fill="#fca5a5"/>
                    <path d="M 18 18 C 18 0, 42 0, 42 18 C 42 30, 36 60, 36 60 L 24 60 C 24 60, 18 30, 18 18 Z" fill="#451a03"/>
                  </g>
                  {/* Person 3 (Center-Right) - Woman in grey skirt, red bag */}
                  <g className="ba-avatar-scan" style={{animationDelay: '0.7s', '--tx': '180px', '--ty': '70px', '--ts': '0.85'}}>
                    <path d="M 26 120 L 24 165 L 19 165 L 21 120" fill="#fca5a5"/>
                    <path d="M 34 120 L 36 160 L 31 160 L 29 120" fill="#fca5a5"/>
                    <path d="M 24 165 L 20 170 L 24 170 Z" fill="#111827"/>
                    <path d="M 36 160 L 32 165 L 36 165 Z" fill="#111827"/>
                    <path d="M 20 95 L 18 135 L 42 135 L 40 95 Z" fill="#d1d5db"/>
                    <path d="M 18 40 C 18 30, 42 30, 42 40 L 38 100 L 22 100 Z" fill="#111827"/>
                    <path d="M 20 45 L 12 70 L 16 85" stroke="#fca5a5" strokeWidth="6" strokeLinecap="round" fill="none"/>
                    <rect x="12" y="75" width="8" height="14" rx="2" fill="#e5e7eb" transform="rotate(15 16 82)"/>
                    <path d="M 40 45 L 46 85" stroke="#fca5a5" strokeWidth="6" strokeLinecap="round"/>
                    <rect x="40" y="85" width="14" height="14" rx="2" fill="#ef4444"/>
                    <path d="M 43 85 L 43 80 L 51 80 L 51 85" fill="none" stroke="#ef4444" strokeWidth="2"/>
                    <rect x="27" y="25" width="6" height="10" fill="#fca5a5"/>
                    <circle cx="30" cy="18" r="13" fill="#451a03"/>
                    <circle cx="30" cy="4" r="8" fill="#451a03"/>
                  </g>
                  {/* Person 4 (Right) - Man in hoodie */}
                  <g className="ba-avatar-scan" style={{animationDelay: '0.2s', '--tx': '260px', '--ty': '85px', '--ts': '0.95'}}>
                    <path d="M 25 100 L 22 170 L 14 170 L 18 100" fill="#374151"/>
                    <rect x="10" y="165" width="14" height="6" rx="3" fill="#111827"/>
                    <path d="M 35 100 L 40 160 L 32 160 L 28 100" fill="#1f2937"/>
                    <rect x="30" y="156" width="14" height="6" rx="3" fill="#111827"/>
                    <path d="M 12 45 C 12 30, 48 30, 48 45 L 44 115 C 44 120, 16 120, 16 115 Z" fill="#1e40af"/>
                    <path d="M 16 40 L 44 40 L 30 60 Z" fill="#1e3a8a"/>
                    <path d="M 14 50 L 5 75 L 12 95" stroke="#1e40af" strokeWidth="9" strokeLinecap="round" fill="none"/>
                    <path d="M 12 95 L 15 90" stroke="#fca5a5" strokeWidth="4" strokeLinecap="round"/>
                    <rect x="6" y="85" width="8" height="14" rx="2" fill="#e5e7eb" transform="rotate(20 10 92)"/>
                    <path d="M 46 50 L 52 100" stroke="#1e40af" strokeWidth="9" strokeLinecap="round"/>
                    <path d="M 52 100 L 52 105" stroke="#fca5a5" strokeWidth="5" strokeLinecap="round"/>
                    <rect x="27" y="25" width="6" height="10" fill="#fca5a5"/>
                    <circle cx="30" cy="18" r="14" fill="#451a03"/>
                  </g>`;

// Do the replacement by slicing array of lines
let lines = content.split('\n');

// 1. Replace before avatars
let start1 = lines.findIndex(l => l.includes('{/* ── C5 back of queue'));
let end1 = lines.findIndex((l, i) => i > start1 && l.includes('{/* Clock widget'));
if(start1 !== -1 && end1 !== -1) {
  lines.splice(start1, end1 - start1, beforeReplacement);
}

// 2. Replace after avatars
let start2 = lines.findIndex(l => l.includes('{/* ── Avatar Left – navy suit'));
let end2 = lines.findIndex((l, i) => i > start2 && l.includes('{/* Success cards */'));
if(start2 !== -1 && end2 !== -1) {
  lines.splice(start2, end2 - start2, afterReplacement);
}

fs.writeFileSync(file, lines.join('\n'));
console.log("Successfully replaced avatars!");
