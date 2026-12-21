// موتور انیمیشن مفصلی مبتنی بر requestAnimationFrame (بدون وابستگی به باگ‌های transform در CSS/SVG)
// کاملاً آفلاین، نرم، با کنترل پخش/توقف، حرکت آهسته و اسلایدر بررسی فریم‌به‌فریم

const ACCENT = '#c6ff4a';
const CYAN = '#22d3ee';
const BODY = '#e2e8f0';
const EQUIP = '#94a3b8';
const JOINT = '#0f172a';
const BENCH = '#334155';

// تابع کمکی رسم خط/استخوان با مفصل گرد
function seg(x1, y1, x2, y2, width = 10, color = BODY) {
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
}

function barbellHorizontal(cx, cy, halfWidth = 52) {
  return `
    <line x1="${(cx - halfWidth).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(cx + halfWidth).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${EQUIP}" stroke-width="5.5" stroke-linecap="round"/>
    <rect x="${(cx - halfWidth - 4).toFixed(1)}" y="${(cy - 16).toFixed(1)}" width="10" height="32" rx="3" fill="${ACCENT}"/>
    <rect x="${(cx + halfWidth - 6).toFixed(1)}" y="${(cy - 16).toFixed(1)}" width="10" height="32" rx="3" fill="${ACCENT}"/>
  `;
}

function plateSide(cx, cy, r = 13) {
  return `
    <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" fill="${ACCENT}" stroke="${JOINT}" stroke-width="2.5"/>
    <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r * 0.34).toFixed(1)}" fill="${JOINT}"/>
  `;
}

function dumbbell(cx, cy, w = 16, h = 10) {
  return `
    <rect x="${(cx - w / 2).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w}" height="${h}" rx="4" fill="${ACCENT}" stroke="${JOINT}" stroke-width="1.5"/>
  `;
}

// محاسبه فاز نرم (0 = شروع، 1 = نقطه اوج/پایین، 0 = بازگشت)
function getPhaseInfo(t) {
  // t in [0, 1)
  const p = 0.5 - 0.5 * Math.cos(t * Math.PI * 2); // 0 -> 1 -> 0
  let label = 'حالت شروع';
  if (t < 0.08 || t > 0.92) label = 'حالت شروع';
  else if (t < 0.43) label = 'فاز رفت / کنترل (دم)';
  else if (t < 0.57) label = 'مکث و انقباض هدف';
  else label = 'فاز فشار / بازگشت (بازدم)';
  return { p, label };
}

function renderFrame(animType, p) {
  const stage = `
    <defs>
      <radialGradient id="sg" cx="50%" cy="55%" r="52%">
        <stop offset="0%" stop-color="${ACCENT}" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#0d1117" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="320" height="210" rx="16" fill="#0d1117"/>
    <ellipse cx="160" cy="128" rx="130" ry="72" fill="url(#sg)"/>
    <line x1="24" y1="180" x2="296" y2="180" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
  `;

  switch (animType) {
    case 'bench_press': {
      // p=0: arms locked high, p=1: bar down at chest
      const barY = 58 + p * 54;
      const shoulderX = 122;
      const shoulderY = 126;
      const elbowX = 112 - p * 12;
      const elbowY = 92 + p * 44;
      const handX = 122;
      const handY = barY;
      return `${stage}
        <!-- Bench -->
        <rect x="78" y="136" width="144" height="11" rx="4" fill="${BENCH}"/>
        <rect x="96" y="147" width="10" height="33" rx="2" fill="${BENCH}"/>
        <rect x="196" y="147" width="10" height="33" rx="2" fill="${BENCH}"/>
        <!-- Lying athlete -->
        <circle cx="88" cy="120" r="13" fill="${BODY}"/>
        ${seg(103, 126, 198, 126, 15, BODY)}
        ${seg(198, 126, 232, 138, 12, BODY)}
        ${seg(232, 138, 240, 175, 10, BODY)}
        <!-- Arms -->
        ${seg(shoulderX, shoulderY, elbowX, elbowY, 9, CYAN)}
        ${seg(elbowX, elbowY, handX, handY, 8.5, CYAN)}
        <!-- Bar & plate -->
        <line x1="122" y1="45" x2="122" y2="122" stroke="${ACCENT}" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.35"/>
        ${plateSide(handX, handY, 15)}
        <!-- Guide arrow -->
        <text x="268" y="${(barY + 4).toFixed(1)}" fill="${ACCENT}" font-size="11" font-weight="700" text-anchor="middle" font-family="Vazirmatn, sans-serif">${p > 0.5 ? '▲ فشار' : '▼ کنترل'}</text>
      `;
    }

    case 'pushup': {
      // p=0: top plank, p=1: chest near floor
      const drop = p * 36;
      const footX = 72;
      const footY = 172;
      const shoulderX = 205;
      const shoulderY = 112 + drop;
      const hipX = (footX + shoulderX) / 2;
      const hipY = (footY + shoulderY) / 2;
      const handX = 205;
      const handY = 174;
      const elbowX = 190 - p * 18;
      const elbowY = (shoulderY + handY) / 2;
      return `${stage}
        <!-- Body line -->
        ${seg(footX, footY, hipX, hipY, 11, BODY)}
        ${seg(hipX, hipY, shoulderX, shoulderY, 13, BODY)}
        <circle cx="${(shoulderX + 20).toFixed(1)}" cy="${(shoulderY - 7).toFixed(1)}" r="12" fill="${BODY}"/>
        <circle cx="${footX}" cy="${footY}" r="5" fill="${ACCENT}"/>
        <!-- Arm -->
        ${seg(shoulderX, shoulderY, elbowX, elbowY, 9, CYAN)}
        ${seg(elbowX, elbowY, handX, handY, 8.5, CYAN)}
        <text x="160" y="34" fill="#94a3b8" font-size="11.5" text-anchor="middle" font-family="Vazirmatn, sans-serif">بدن کاملاً صاف • آرنج با زاویه ۴۵ درجه</text>
      `;
    }

    case 'fly': {
      // Front view: arms open wide (p=0) -> hug together in front (p=1)
      const angle = 0.08 + p * 1.18; // radians inward & slightly down
      const armLen = 68;
      const lx = 138 - Math.cos(angle) * armLen;
      const ly = 84 + Math.sin(angle) * 28;
      const rx = 182 + Math.cos(angle) * armLen;
      const ry = 84 + Math.sin(angle) * 28;
      return `${stage}
        <!-- Torso -->
        <circle cx="160" cy="48" r="13" fill="${BODY}"/>
        <rect x="140" y="66" width="40" height="58" rx="13" fill="${BODY}"/>
        ${seg(149, 124, 142, 175, 11, BODY)}
        ${seg(171, 124, 178, 175, 11, BODY)}
        <!-- Chest glow -->
        <ellipse cx="160" cy="86" rx="${(14 + p * 8).toFixed(1)}" ry="11" fill="${ACCENT}" opacity="${(0.18 + p * 0.45).toFixed(2)}"/>
        <!-- Arms -->
        ${seg(142, 78, lx, ly, 9, CYAN)}
        ${seg(178, 78, rx, ry, 9, CYAN)}
        ${dumbbell(lx, ly, 16, 10)}
        ${dumbbell(rx, ry, 16, 10)}
      `;
    }

    case 'pulldown': {
      // p=0: bar high overhead, p=1: bar pulled to upper chest
      const barY = 38 + p * 58;
      const lHandX = 112 + p * 8;
      const rHandX = 208 - p * 8;
      const lElbowX = 122 + p * 6;
      const lElbowY = 74 + p * 52;
      const rElbowX = 198 - p * 6;
      const rElbowY = 74 + p * 52;
      return `${stage}
        <!-- Cable -->
        <line x1="160" y1="8" x2="160" y2="${barY.toFixed(1)}" stroke="#64748b" stroke-width="3"/>
        <rect x="136" y="148" width="48" height="10" rx="4" fill="${BENCH}"/>
        <!-- Seated body -->
        <circle cx="160" cy="82" r="12.5" fill="${BODY}"/>
        <rect x="142" y="98" width="36" height="50" rx="11" fill="${BODY}"/>
        <!-- Bar -->
        <line x1="${(lHandX - 14).toFixed(1)}" y1="${barY.toFixed(1)}" x2="${(rHandX + 14).toFixed(1)}" y2="${barY.toFixed(1)}" stroke="${ACCENT}" stroke-width="6" stroke-linecap="round"/>
        <!-- Arms -->
        ${seg(144, 104, lElbowX, lElbowY, 8.5, CYAN)}
        ${seg(lElbowX, lElbowY, lHandX, barY, 8, CYAN)}
        ${seg(176, 104, rElbowX, rElbowY, 8.5, CYAN)}
        ${seg(rElbowX, rElbowY, rHandX, barY, 8, CYAN)}
      `;
    }

    case 'row': {
      // Side bent-over row: p=0 arms down, p=1 pulled to belly
      const handX = 192 - p * 26;
      const handY = 152 - p * 44;
      const shoulderX = 186;
      const shoulderY = 86;
      const elbowX = 172 - p * 32;
      const elbowY = 114 - p * 24;
      return `${stage}
        <!-- Fixed legs & bent torso -->
        ${seg(132, 128, 122, 175, 11, BODY)}
        ${seg(132, 128, 146, 175, 11, BODY)}
        ${seg(132, 128, shoulderX, shoulderY, 15, BODY)}
        <circle cx="204" cy="73" r="12" fill="${BODY}"/>
        <!-- Back glow -->
        <circle cx="158" cy="105" r="${(8 + p * 7).toFixed(1)}" fill="${ACCENT}" opacity="${(0.15 + p * 0.45).toFixed(2)}"/>
        <!-- Arm pulling -->
        ${seg(shoulderX, shoulderY, elbowX, elbowY, 9, CYAN)}
        ${seg(elbowX, elbowY, handX, handY, 8.5, CYAN)}
        ${plateSide(handX, handY, 13)}
      `;
    }

    case 'squat': {
      // Side squat with authentic hip/knee flexion
      const drop = p * 48;
      const hipX = 148 - p * 28;
      const hipY = 104 + drop;
      const kneeX = 154 + p * 22;
      const kneeY = 142 + p * 8;
      const ankleX = 152;
      const ankleY = 175;
      const shoulderX = 152 - p * 12;
      const shoulderY = 58 + drop * 1.05;
      return `${stage}
        <!-- Foot -->
        <rect x="140" y="173" width="28" height="7" rx="3" fill="#64748b"/>
        <!-- Shin & Thigh -->
        ${seg(ankleX, ankleY, kneeX, kneeY, 12, BODY)}
        ${seg(kneeX, kneeY, hipX, hipY, 13.5, CYAN)}
        <!-- Torso & Head -->
        ${seg(hipX, hipY, shoulderX, shoulderY, 15, BODY)}
        <circle cx="${(shoulderX + 2).toFixed(1)}" cy="${(shoulderY - 17).toFixed(1)}" r="12.5" fill="${BODY}"/>
        <!-- Barbell on traps -->
        ${plateSide(shoulderX - 2, shoulderY + 2, 15)}
        <line x1="80" y1="150" x2="240" y2="150" stroke="${ACCENT}" stroke-width="1" stroke-dasharray="4 4" opacity="0.25"/>
      `;
    }

    case 'deadlift': {
      // Romanian Deadlift hip hinge
      const hinge = p * 1.05; // radians forward
      const hipX = 146 - p * 18;
      const hipY = 112 + p * 4;
      const torsoLen = 56;
      const shoulderX = hipX + Math.sin(hinge) * torsoLen;
      const shoulderY = hipY - Math.cos(hinge) * torsoLen;
      const barX = shoulderX + 4;
      const barY = Math.min(162, shoulderY + 58);
      return `${stage}
        <!-- Slightly bent legs -->
        ${seg(148, 175, 152, 142, 12, BODY)}
        ${seg(152, 142, hipX, hipY, 13, CYAN)}
        <!-- Torso hinging -->
        ${seg(hipX, hipY, shoulderX, shoulderY, 15, BODY)}
        <circle cx="${(shoulderX + Math.sin(hinge) * 16).toFixed(1)}" cy="${(shoulderY - Math.cos(hinge) * 16).toFixed(1)}" r="12" fill="${BODY}"/>
        <!-- Arms straight down holding bar -->
        ${seg(shoulderX, shoulderY + 4, barX, barY, 8.5, CYAN)}
        ${plateSide(barX, barY, 14)}
      `;
    }

    case 'ohp': {
      // Front view Overhead Press
      const barY = 76 - p * 48;
      const elbowY = 104 - p * 44;
      return `${stage}
        <circle cx="160" cy="70" r="12.5" fill="${BODY}"/>
        <rect x="141" y="86" width="38" height="48" rx="12" fill="${BODY}"/>
        ${seg(149, 134, 145, 176, 11, BODY)}
        ${seg(171, 134, 175, 176, 11, BODY)}
        <!-- Arms pressing -->
        ${seg(140, 92, 118, elbowY, 8.5, CYAN)}
        ${seg(118, elbowY, 124, barY, 8, CYAN)}
        ${seg(180, 92, 202, elbowY, 8.5, CYAN)}
        ${seg(202, elbowY, 196, barY, 8, CYAN)}
        ${barbellHorizontal(160, barY, 54)}
      `;
    }

    case 'curl': {
      // Side bicep curl: angle from bottom (1.35 rad) up to shoulder (-1.1 rad)
      const elbowX = 152;
      const elbowY = 108;
      const angle = 1.25 - p * 2.25;
      const handX = elbowX + Math.cos(angle) * 38;
      const handY = elbowY + Math.sin(angle) * 38;
      return `${stage}
        <circle cx="152" cy="48" r="12.5" fill="${BODY}"/>
        <rect x="139" y="64" width="26" height="58" rx="10" fill="${BODY}"/>
        ${seg(148, 122, 144, 175, 10.5, BODY)}
        ${seg(158, 122, 164, 175, 10.5, BODY)}
        <!-- Fixed upper arm -->
        ${seg(152, 74, elbowX, elbowY, 9.5, BODY)}
        <!-- Bicep pulse glow -->
        <circle cx="156" cy="92" r="${(5 + p * 5).toFixed(1)}" fill="${ACCENT}" opacity="${(0.18 + p * 0.5).toFixed(2)}"/>
        <!-- Forearm rotating -->
        ${seg(elbowX, elbowY, handX, handY, 8.5, CYAN)}
        ${dumbbell(handX, handY, 14, 22)}
      `;
    }

    case 'plank': {
      // Subtle core bracing pulse
      return `${stage}
        ${seg(74, 168, 214, 130, 13, BODY)}
        <circle cx="232" cy="123" r="12" fill="${BODY}"/>
        ${seg(206, 133, 206, 170, 9.5, CYAN)}
        ${seg(206, 171, 236, 171, 8.5, CYAN)}
        <circle cx="148" cy="148" r="${(12 + p * 12).toFixed(1)}" fill="${ACCENT}" opacity="${(0.45 - p * 0.25).toFixed(2)}"/>
        <circle cx="148" cy="148" r="6" fill="${ACCENT}"/>
        <text x="160" y="54" fill="${ACCENT}" font-size="12" font-weight="700" text-anchor="middle" font-family="Vazirmatn, sans-serif">عضلات شکم و باسن کاملاً منقبض • تنفس آرام</text>
      `;
    }

    case 'crunch': {
      const hipX = 160;
      const hipY = 164;
      const torsoAngle = 0.2 + p * 0.62;
      const shoulderX = hipX - Math.cos(torsoAngle) * 62;
      const shoulderY = hipY - Math.sin(torsoAngle) * 62;
      return `${stage}
        <rect x="48" y="172" width="224" height="6" rx="3" fill="${BENCH}"/>
        <!-- Bent knees fixed -->
        ${seg(hipX, hipY, 198, 120, 12, BODY)}
        ${seg(198, 120, 228, 166, 11, BODY)}
        <!-- Torso curling -->
        ${seg(hipX, hipY, shoulderX, shoulderY, 14, CYAN)}
        <circle cx="${(shoulderX - 10).toFixed(1)}" cy="${(shoulderY - 11).toFixed(1)}" r="12" fill="${BODY}"/>
        <!-- Ab glow -->
        <circle cx="142" cy="154" r="${(6 + p * 7).toFixed(1)}" fill="${ACCENT}" opacity="${(0.18 + p * 0.48).toFixed(2)}"/>
      `;
    }

    default:
      return `${stage}
        <circle cx="160" cy="60" r="14" fill="${BODY}"/>
        <rect x="142" y="78" width="36" height="52" rx="12" fill="${BODY}"/>
        ${seg(150, 130, 146, 175, 11, BODY)}
        ${seg(170, 130, 174, 175, 11, BODY)}
      `;
  }
}

export function getExerciseAnimationMarkup(animType) {
  const { p, label } = getPhaseInfo(0);
  return `
    <div class="anim-stage" id="animStage">
      <svg class="ex-anim-svg" id="exAnimSvg" viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
        ${renderFrame(animType, p)}
      </svg>
      <div class="anim-phase-badge" id="animPhaseBadge">${label}</div>
    </div>
    <div class="anim-scrubber-wrap">
      <input type="range" min="0" max="100" value="0" class="anim-scrubber" id="animScrubber" aria-label="بررسی فریم حرکت" />
    </div>
  `;
}

// راه‌اندازی حلقه انیمیشن زنده برای مودال حرکت
export function startExerciseAnimationLoop(animType, options = {}) {
  const svg = document.getElementById('exAnimSvg');
  const badge = document.getElementById('animPhaseBadge');
  const scrubber = document.getElementById('animScrubber');
  if (!svg) return () => {};

  let rafId = null;
  let lastTs = null;
  let t = 0; // 0..1
  let paused = false;
  let slow = false;
  let scrubbing = false;

  const paint = () => {
    const { p, label } = getPhaseInfo(t);
    svg.innerHTML = renderFrame(animType, p);
    if (badge) badge.textContent = label;
    if (scrubber && !scrubbing) scrubber.value = String(Math.round(t * 100));
  };

  const tick = (ts) => {
    if (lastTs == null) lastTs = ts;
    const dt = (ts - lastTs) / 1000;
    lastTs = ts;

    if (!paused && !scrubbing) {
      const cycleSeconds = slow ? 4.4 : 2.1;
      t = (t + dt / cycleSeconds) % 1;
      paint();
    }
    rafId = requestAnimationFrame(tick);
  };

  if (scrubber) {
    scrubber.oninput = () => {
      scrubbing = true;
      t = Number(scrubber.value) / 100;
      paint();
    };
    scrubber.onchange = () => {
      scrubbing = false;
    };
  }

  paint();
  rafId = requestAnimationFrame(tick);

  return {
    stop() {
      if (rafId) cancelAnimationFrame(rafId);
    },
    togglePause() {
      paused = !paused;
      return paused;
    },
    toggleSlow() {
      slow = !slow;
      return slow;
    }
  };
}

export function getMuscleDiagramSVG(highlightIds = [], view = 'front') {
  const active = (id) => (highlightIds.includes(id) ? '#c6ff4a' : '#263241');
  const stroke = (id) => (highlightIds.includes(id) ? '#e8ff9e' : '#334155');
  const label = view === 'back' ? 'نمای پشت' : 'نمای جلو';

  return `
  <div class="muscle-diagram-wrap">
    <svg viewBox="0 0 110 175" width="88" height="142" xmlns="http://www.w3.org/2000/svg">
      <circle cx="55" cy="18" r="12" fill="#334155"/>
      <ellipse cx="33" cy="40" rx="11" ry="8" fill="${active('shoulders')}" stroke="${stroke('shoulders')}" stroke-width="1.2"/>
      <ellipse cx="77" cy="40" rx="11" ry="8" fill="${active('shoulders')}" stroke="${stroke('shoulders')}" stroke-width="1.2"/>
      <rect x="36" y="34" width="38" height="24" rx="7" fill="${view === 'back' ? active('back') : active('chest')}" stroke="${view === 'back' ? stroke('back') : stroke('chest')}" stroke-width="1.2"/>
      <rect x="40" y="60" width="30" height="32" rx="6" fill="${view === 'back' ? active('back') : active('core')}" stroke="${view === 'back' ? stroke('back') : stroke('core')}" stroke-width="1.2"/>
      <rect x="19" y="48" width="11" height="40" rx="5" fill="${active('arms')}" stroke="${stroke('arms')}" stroke-width="1.2"/>
      <rect x="80" y="48" width="11" height="40" rx="5" fill="${active('arms')}" stroke="${stroke('arms')}" stroke-width="1.2"/>
      <rect x="37" y="96" width="16" height="58" rx="7" fill="${active('legs')}" stroke="${stroke('legs')}" stroke-width="1.2"/>
      <rect x="57" y="96" width="16" height="58" rx="7" fill="${active('legs')}" stroke="${stroke('legs')}" stroke-width="1.2"/>
    </svg>
    <span class="muscle-view-tag">${label}</span>
  </div>`;
}
