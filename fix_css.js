const fs = require('fs');

// 1. Fix page.js (remove inline styles)
let page = fs.readFileSync('src/app/page.js', 'utf8');
page = page.replace(/<style>[\s\S]*?<\/style>/g, '');
fs.writeFileSync('src/app/page.js', page);

// 2. Append animations to globals.css
const cssAnimations = `
/* Avatar Animations */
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

.man-torso { animation: breathe 3s ease-in-out infinite; transform-origin: bottom center; }
.man-arm-right { animation: armMove 3s ease-in-out infinite; transform-origin: 140px 110px; }
.man-head { animation: headBob 3s ease-in-out infinite; transform-origin: 100px 75px; }

.woman-body { animation: bodySway 4s ease-in-out infinite; transform-origin: 120px 280px; }
.woman-arm-left { animation: typing 0.3s infinite; transform-origin: 90px 170px; }
.woman-arm-right { animation: typingRight 0.35s infinite; transform-origin: 150px 170px; }
`;

fs.appendFileSync('src/app/globals.css', cssAnimations);
console.log("CSS fixed!");
