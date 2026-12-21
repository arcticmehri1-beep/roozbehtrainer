// موتور انیمیشن مفصلی اختصاصی (۴۰+ حرکت کاملاً متمایز و غیرتکراری)
// مبتنی بر requestAnimationFrame • کاملاً آفلاین • بدون باگ CSS/SVG

const ACCENT = '#c6ff4a';
const CYAN = '#22d3ee';
const BODY = '#e2e8f0';
const EQUIP = '#94a3b8';
const JOINT = '#0f172a';
const BENCH = '#334155';
const ROSE = '#fb7185';

function seg(x1, y1, x2, y2, width = 10, color = BODY) {
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
}

function plateSide(cx, cy, r = 13) {
  return `
    <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" fill="${ACCENT}" stroke="${JOINT}" stroke-width="2.4"/>
    <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r * 0.34).toFixed(1)}" fill="${JOINT}"/>
  `;
}

function barbellH(cx, cy, hw = 52) {
  return `
    <line x1="${(cx - hw).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(cx + hw).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${EQUIP}" stroke-width="5" stroke-linecap="round"/>
    <rect x="${(cx - hw - 4).toFixed(1)}" y="${(cy - 15).toFixed(1)}" width="10" height="30" rx="3" fill="${ACCENT}"/>
    <rect x="${(cx + hw - 6).toFixed(1)}" y="${(cy - 15).toFixed(1)}" width="10" height="30" rx="3" fill="${ACCENT}"/>
  `;
}

function db(cx, cy, w = 15, h = 9) {
  return `<rect x="${(cx - w / 2).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w}" height="${h}" rx="3.5" fill="${ACCENT}" stroke="${JOINT}" stroke-width="1.5"/>`;
}

function getPhaseInfo(t) {
  const p = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
  let label = 'حالت شروع';
  if (t < 0.08 || t > 0.92) label = 'حالت شروع';
  else if (t < 0.43) label = 'فاز کنترل / رفت (دم)';
  else if (t < 0.57) label = 'مکث و انقباض هدف';
  else label = 'فاز فشار / برگشت (بازدم)';
  return { p, label };
}

function stageBase() {
  return `
    <defs>
      <radialGradient id="sg" cx="50%" cy="55%" r="54%">
        <stop offset="0%" stop-color="${ACCENT}" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#0d1117" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="320" height="210" rx="16" fill="#0d1117"/>
    <ellipse cx="160" cy="128" rx="135" ry="74" fill="url(#sg)"/>
    <line x1="20" y1="182" x2="300" y2="182" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
  `;
}

function renderFrame(animType, p, t = 0) {
  const base = stageBase();

  switch (animType) {
    // === CHEST ===
    case 'bench_press': {
      const barY = 58 + p * 54;
      const elbowX = 112 - p * 14;
      const elbowY = 92 + p * 44;
      return `${base}
        <rect x="78" y="136" width="144" height="11" rx="4" fill="${BENCH}"/>
        <rect x="96" y="147" width="10" height="35" rx="2" fill="${BENCH}"/>
        <rect x="196" y="147" width="10" height="35" rx="2" fill="${BENCH}"/>
        <circle cx="88" cy="120" r="13" fill="${BODY}"/>
        ${seg(103, 126, 198, 126, 15, BODY)}
        ${seg(198, 126, 232, 138, 12, BODY)}
        ${seg(232, 138, 240, 176, 10, BODY)}
        ${seg(124, 124, elbowX, elbowY, 9, CYAN)}
        ${seg(elbowX, elbowY, 124, barY, 8.5, CYAN)}
        ${plateSide(124, barY, 15)}`;
    }

    case 'incline_press': {
      const barX = 148 - p * 22;
      const barY = 48 + p * 46;
      const ex = 116 - p * 10;
      const ey = 84 + p * 28;
      return `${base}
        <polygon points="88,182 104,182 162,134 150,126" fill="${BENCH}"/>
        ${seg(96, 134, 158, 92, 10, BENCH)}
        ${seg(158, 134, 212, 134, 10, BENCH)}
        <circle cx="110" cy="84" r="12.5" fill="${BODY}"/>
        ${seg(120, 96, 166, 126, 14, BODY)}
        ${seg(166, 126, 206, 132, 11, BODY)}
        ${seg(206, 132, 216, 176, 9.5, BODY)}
        ${seg(132, 102, ex, ey, 8.5, CYAN)}
        ${seg(ex, ey, barX, barY, 8, CYAN)}
        ${plateSide(barX, barY, 14)}`;
    }

    case 'decline_press': {
      const barY = 74 + p * 48;
      return `${base}
        ${seg(92, 126, 198, 152, 10, BENCH)}
        <rect x="192" y="132" width="12" height="50" rx="3" fill="${BENCH}"/>
        <circle cx="192" cy="140" r="12" fill="${BODY}"/>
        ${seg(178, 140, 108, 118, 14, BODY)}
        ${seg(108, 118, 86, 144, 10, BODY)}
        ${seg(162, 134, 162 + p * 14, 104 + p * 34, 8.5, CYAN)}
        ${seg(162 + p * 14, 104 + p * 34, 162, barY, 8, CYAN)}
        ${plateSide(162, barY, 14)}`;
    }

    case 'pushup': {
      const drop = p * 35;
      const sx = 206, sy = 114 + drop;
      return `${base}
        ${seg(72, 174, (72 + sx) / 2, (174 + sy) / 2, 11, BODY)}
        ${seg((72 + sx) / 2, (174 + sy) / 2, sx, sy, 13, BODY)}
        <circle cx="${(sx + 19).toFixed(1)}" cy="${(sy - 7).toFixed(1)}" r="12" fill="${BODY}"/>
        ${seg(sx, sy, 190 - p * 18, (sy + 174) / 2, 9, CYAN)}
        ${seg(190 - p * 18, (sy + 174) / 2, 206, 175, 8.5, CYAN)}`;
    }

    case 'incline_pushup': {
      const drop = p * 26;
      const sx = 194, sy = 88 + drop;
      return `${base}
        <rect x="182" y="142" width="54" height="40" rx="6" fill="${BENCH}"/>
        ${seg(74, 174, sx, sy, 12, BODY)}
        <circle cx="${(sx + 18).toFixed(1)}" cy="${(sy - 9).toFixed(1)}" r="12" fill="${BODY}"/>
        ${seg(sx, sy, 184 - p * 12, (sy + 142) / 2, 9, CYAN)}
        ${seg(184 - p * 12, (sy + 142) / 2, 198, 142, 8.5, CYAN)}`;
    }

    case 'decline_pushup': {
      const drop = p * 30;
      const sx = 212, sy = 122 + drop;
      return `${base}
        <rect x="64" y="138" width="52" height="44" rx="6" fill="${BENCH}"/>
        ${seg(102, 136, sx, sy, 12, BODY)}
        <circle cx="${(sx + 18).toFixed(1)}" cy="${(sy - 4).toFixed(1)}" r="12" fill="${BODY}"/>
        ${seg(sx, sy, 198 - p * 16, (sy + 176) / 2, 9, CYAN)}
        ${seg(198 - p * 16, (sy + 176) / 2, 212, 176, 8.5, CYAN)}`;
    }

    case 'dips': {
      const drop = p * 32;
      const hy = 112 + drop;
      const sy = 64 + drop;
      return `${base}
        <line x1="126" y1="100" x2="126" y2="182" stroke="${BENCH}" stroke-width="6"/>
        <line x1="194" y1="100" x2="194" y2="182" stroke="${BENCH}" stroke-width="6"/>
        <line x1="114" y1="100" x2="206" y2="100" stroke="${EQUIP}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="160" cy="${(sy - 16).toFixed(1)}" r="12" fill="${BODY}"/>
        <rect x="144" y="${sy.toFixed(1)}" width="32" height="46" rx="11" fill="${BODY}"/>
        ${seg(152, hy, 146, hy + 46, 10, BODY)}
        ${seg(168, hy, 174, hy + 46, 10, BODY)}
        ${seg(144, sy + 8, 126, sy + 20 - p * 18, 8.5, CYAN)}
        ${seg(126, sy + 20 - p * 18, 126, 100, 8, CYAN)}
        ${seg(176, sy + 8, 194, sy + 20 - p * 18, 8.5, CYAN)}
        ${seg(194, sy + 20 - p * 18, 194, 100, 8, CYAN)}`;
    }

    case 'fly': {
      const a = 0.08 + p * 1.18;
      const lx = 138 - Math.cos(a) * 68, ly = 84 + Math.sin(a) * 26;
      const rx = 182 + Math.cos(a) * 68, ry = 84 + Math.sin(a) * 26;
      return `${base}
        <circle cx="160" cy="48" r="13" fill="${BODY}"/>
        <rect x="140" y="66" width="40" height="58" rx="13" fill="${BODY}"/>
        ${seg(149, 124, 142, 176, 11, BODY)}
        ${seg(171, 124, 178, 176, 11, BODY)}
        <ellipse cx="160" cy="86" rx="${(12 + p * 9).toFixed(1)}" ry="11" fill="${ACCENT}" opacity="${(0.18 + p * 0.45).toFixed(2)}"/>
        ${seg(142, 78, lx, ly, 9, CYAN)}
        ${seg(178, 78, rx, ry, 9, CYAN)}
        ${db(lx, ly)} ${db(rx, ry)}`;
    }

    case 'pec_deck': {
      const xOff = 56 - p * 44;
      return `${base}
        <rect x="142" y="60" width="36" height="82" rx="10" fill="${BENCH}"/>
        <circle cx="160" cy="54" r="12" fill="${BODY}"/>
        <rect x="144" y="70" width="32" height="54" rx="10" fill="${BODY}"/>
        ${seg(150, 124, 142, 176, 10, BODY)}
        ${seg(170, 124, 178, 176, 10, BODY)}
        ${seg(144, 80, 160 - xOff, 92, 9, CYAN)}
        ${seg(176, 80, 160 + xOff, 92, 9, CYAN)}
        <rect x="${(156 - xOff).toFixed(1)}" y="74" width="8" height="32" rx="3" fill="${ACCENT}"/>
        <rect x="${(156 + xOff).toFixed(1)}" y="74" width="8" height="32" rx="3" fill="${ACCENT}"/>`;
    }

    // === BACK ===
    case 'pulldown': {
      const barY = 38 + p * 58;
      return `${base}
        <line x1="160" y1="8" x2="160" y2="${barY.toFixed(1)}" stroke="#64748b" stroke-width="3"/>
        <rect x="136" y="148" width="48" height="10" rx="4" fill="${BENCH}"/>
        <circle cx="160" cy="82" r="12.5" fill="${BODY}"/>
        <rect x="142" y="98" width="36" height="50" rx="11" fill="${BODY}"/>
        <line x1="98" y1="${barY.toFixed(1)}" x2="222" y2="${barY.toFixed(1)}" stroke="${ACCENT}" stroke-width="6" stroke-linecap="round"/>
        ${seg(144, 104, 120 + p * 6, 74 + p * 52, 8.5, CYAN)}
        ${seg(120 + p * 6, 74 + p * 52, 112 + p * 8, barY, 8, CYAN)}
        ${seg(176, 104, 200 - p * 6, 74 + p * 52, 8.5, CYAN)}
        ${seg(200 - p * 6, 74 + p * 52, 208 - p * 8, barY, 8, CYAN)}`;
    }

    case 'pullup': {
      const lift = p * 44;
      const headY = 92 - lift;
      return `${base}
        <line x1="88" y1="30" x2="232" y2="30" stroke="${EQUIP}" stroke-width="6" stroke-linecap="round"/>
        <line x1="88" y1="30" x2="88" y2="182" stroke="${BENCH}" stroke-width="4"/>
        <line x1="232" y1="30" x2="232" y2="182" stroke="${BENCH}" stroke-width="4"/>
        <circle cx="160" cy="${headY.toFixed(1)}" r="12" fill="${BODY}"/>
        <rect x="144" y="${(headY + 14).toFixed(1)}" width="32" height="46" rx="10" fill="${BODY}"/>
        ${seg(152, headY + 60, 148, headY + 96, 10, BODY)}
        ${seg(168, headY + 60, 172, headY + 96, 10, BODY)}
        ${seg(144, headY + 22, 126, (headY + 30) / 2, 8, CYAN)}
        ${seg(126, (headY + 30) / 2, 130, 30, 7.5, CYAN)}
        ${seg(176, headY + 22, 194, (headY + 30) / 2, 8, CYAN)}
        ${seg(194, (headY + 30) / 2, 190, 30, 7.5, CYAN)}`;
    }

    case 'straight_arm_pd': {
      const ang = 0.25 + p * 1.15;
      const hx = 148 + Math.sin(ang) * 58;
      const hy = 72 + Math.cos(ang) * 44;
      return `${base}
        <line x1="252" y1="22" x2="252" y2="182" stroke="${BENCH}" stroke-width="7"/>
        <line x1="250" y1="36" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#64748b" stroke-width="2.5"/>
        <circle cx="132" cy="54" r="12" fill="${BODY}"/>
        ${seg(126, 118, 134, 70, 14, BODY)}
        ${seg(126, 118, 116, 176, 11, BODY)}
        ${seg(126, 118, 142, 176, 11, BODY)}
        ${seg(138, 72, hx, hy, 9, CYAN)}
        ${db(hx, hy, 12, 12)}`;
    }

    case 'barbell_row': {
      const hy = 152 - p * 44;
      const hx = 192 - p * 24;
      return `${base}
        ${seg(132, 128, 122, 176, 11, BODY)}
        ${seg(132, 128, 146, 176, 11, BODY)}
        ${seg(132, 128, 186, 86, 15, BODY)}
        <circle cx="204" cy="73" r="12" fill="${BODY}"/>
        ${seg(186, 86, 172 - p * 32, 114 - p * 24, 9, CYAN)}
        ${seg(172 - p * 32, 114 - p * 24, hx, hy, 8.5, CYAN)}
        ${plateSide(hx, hy, 13)}`;
    }

    case 'seated_row': {
      const hx = 212 - p * 54;
      return `${base}
        <line x1="264" y1="40" x2="264" y2="182" stroke="${BENCH}" stroke-width="7"/>
        <rect x="86" y="148" width="66" height="10" rx="4" fill="${BENCH}"/>
        <line x1="262" y1="108" x2="${hx.toFixed(1)}" y2="108" stroke="#64748b" stroke-width="2.5"/>
        <circle cx="118" cy="64" r="12" fill="${BODY}"/>
        ${seg(118, 140, 118, 82, 14, BODY)}
        ${seg(118, 140, 212, 146, 11, BODY)}
        ${seg(124, 90, hx - 12, 122 - p * 12, 9, CYAN)}
        ${seg(hx - 12, 122 - p * 12, hx, 108, 8.5, CYAN)}
        ${db(hx, 108, 10, 18)}`;
    }

    case 'face_pull': {
      const hx = 216 - p * 60;
      return `${base}
        <line x1="264" y1="24" x2="264" y2="182" stroke="${BENCH}" stroke-width="7"/>
        <line x1="262" y1="68" x2="${hx.toFixed(1)}" y2="68" stroke="#64748b" stroke-width="2.5"/>
        <circle cx="132" cy="64" r="12" fill="${BODY}"/>
        ${seg(132, 122, 132, 80, 14, BODY)}
        ${seg(132, 122, 122, 176, 11, BODY)}
        ${seg(132, 122, 146, 176, 11, BODY)}
        ${seg(138, 82, hx - 14, 72 - p * 8, 8.5, CYAN)}
        ${seg(hx - 14, 72 - p * 8, hx, 68, 8, CYAN)}
        ${db(hx, 68, 10, 16)}`;
    }

    // === LEGS ===
    case 'squat': {
      const drop = p * 48;
      const hx = 148 - p * 28, hy = 104 + drop;
      const kx = 154 + p * 22, ky = 142 + p * 8;
      const sx = 152 - p * 12, sy = 58 + drop * 1.05;
      return `${base}
        ${seg(152, 176, kx, ky, 12, BODY)}
        ${seg(kx, ky, hx, hy, 13.5, CYAN)}
        ${seg(hx, hy, sx, sy, 15, BODY)}
        <circle cx="${(sx + 2).toFixed(1)}" cy="${(sy - 17).toFixed(1)}" r="12.5" fill="${BODY}"/>
        ${plateSide(sx - 2, sy + 2, 15)}`;
    }

    case 'goblet_squat': {
      const drop = p * 44;
      const hx = 146 - p * 22, hy = 106 + drop;
      const kx = 154 + p * 20, ky = 142 + p * 8;
      const sx = 152 - p * 6, sy = 62 + drop;
      return `${base}
        ${seg(152, 176, kx, ky, 12, BODY)}
        ${seg(kx, ky, hx, hy, 13.5, CYAN)}
        ${seg(hx, hy, sx, sy, 14, BODY)}
        <circle cx="${sx.toFixed(1)}" cy="${(sy - 16).toFixed(1)}" r="12" fill="${BODY}"/>
        ${seg(sx + 4, sy + 8, sx + 22, sy + 22, 8.5, CYAN)}
        ${db(sx + 24, sy + 24, 14, 22)}`;
    }

    case 'leg_press': {
      const slide = p * 42;
      const sledX = 224 - slide, sledY = 74 + slide * 0.72;
      return `${base}
        <line x1="120" y1="146" x2="250" y2="56" stroke="${BENCH}" stroke-width="6"/>
        <rect x="74" y="132" width="52" height="12" rx="4" fill="${BENCH}"/>
        ${seg(86, 132, 114, 144, 13, BODY)}
        <circle cx="80" cy="114" r="12" fill="${BODY}"/>
        ${seg(114, 144, 166 - slide * 0.35, 118 + slide * 0.3, 12, CYAN)}
        ${seg(166 - slide * 0.35, 118 + slide * 0.3, sledX, sledY, 11, CYAN)}
        <line x1="${(sledX - 6).toFixed(1)}" y1="${(sledY - 22).toFixed(1)}" x2="${(sledX + 14).toFixed(1)}" y2="${(sledY + 18).toFixed(1)}" stroke="${ACCENT}" stroke-width="8" stroke-linecap="round"/>`;
    }

    case 'deadlift': {
      const hinge = p * 1.05;
      const hx = 146 - p * 18, hy = 112 + p * 4;
      const sx = hx + Math.sin(hinge) * 56, sy = hy - Math.cos(hinge) * 56;
      const by = Math.min(164, sy + 58);
      return `${base}
        ${seg(148, 176, 152, 142, 12, BODY)}
        ${seg(152, 142, hx, hy, 13, CYAN)}
        ${seg(hx, hy, sx, sy, 15, BODY)}
        <circle cx="${(sx + Math.sin(hinge) * 16).toFixed(1)}" cy="${(sy - Math.cos(hinge) * 16).toFixed(1)}" r="12" fill="${BODY}"/>
        ${seg(sx, sy + 4, sx + 4, by, 8.5, CYAN)}
        ${plateSide(sx + 4, by, 14)}`;
    }

    case 'lunges': {
      const drop = p * 32;
      return `${base}
        <circle cx="152" cy="${(56 + drop).toFixed(1)}" r="12" fill="${BODY}"/>
        ${seg(152, 70 + drop, 152, 116 + drop, 14, BODY)}
        ${seg(152, 116 + drop, 198, 138 + drop * 0.3, 12, CYAN)}
        ${seg(198, 138 + drop * 0.3, 206, 176, 11, BODY)}
        ${seg(152, 116 + drop, 118, 146 + drop * 0.85, 11, BODY)}
        ${seg(118, 146 + drop * 0.85, 92, 176, 10, BODY)}`;
    }

    case 'leg_extension': {
      const ang = 0.05 + p * 1.4; // shin swings forward & up
      const kx = 166, ky = 124;
      const fx = kx + Math.sin(ang) * 48;
      const fy = ky + Math.cos(ang) * 48;
      return `${base}
        <rect x="96" y="128" width="76" height="12" rx="4" fill="${BENCH}"/>
        <rect x="96" y="76" width="12" height="58" rx="4" fill="${BENCH}"/>
        <circle cx="118" cy="64" r="12" fill="${BODY}"/>
        ${seg(118, 78, 118, 124, 14, BODY)}
        ${seg(118, 124, kx, ky, 13, BODY)}
        ${seg(kx, ky, fx, fy, 11, CYAN)}
        ${plateSide(fx, fy, 9)}`;
    }

    case 'leg_curl': {
      const ang = 0.1 + p * 1.6;
      const kx = 186, ky = 128;
      const fx = kx + Math.cos(ang) * 46;
      const fy = ky - Math.sin(ang) * 46;
      return `${base}
        <rect x="78" y="132" width="134" height="12" rx="4" fill="${BENCH}"/>
        <circle cx="88" cy="116" r="12" fill="${BODY}"/>
        ${seg(102, 122, kx, ky, 14, BODY)}
        ${seg(kx, ky, fx, fy, 11, CYAN)}
        ${plateSide(fx, fy, 9)}`;
    }

    case 'hip_thrust': {
      const lift = p * 38;
      const hy = 152 - lift;
      return `${base}
        <rect x="64" y="114" width="52" height="68" rx="6" fill="${BENCH}"/>
        <circle cx="102" cy="96" r="12" fill="${BODY}"/>
        ${seg(114, 112, 168, hy, 14, BODY)}
        ${seg(168, hy, 212, 126, 12, CYAN)}
        ${seg(212, 126, 216, 176, 10.5, BODY)}
        ${plateSide(168, hy - 8, 13)}`;
    }

    case 'calf_raise': {
      const lift = p * 18;
      return `${base}
        <rect x="130" y="168" width="60" height="14" rx="4" fill="${BENCH}"/>
        <circle cx="160" cy="${(46 - lift).toFixed(1)}" r="12" fill="${BODY}"/>
        <rect x="144" y="${(62 - lift).toFixed(1)}" width="32" height="50" rx="11" fill="${BODY}"/>
        ${seg(152, 112 - lift, 152, 158 - lift, 11, BODY)}
        ${seg(168, 112 - lift, 168, 158 - lift, 11, BODY)}
        <circle cx="152" cy="${(162 - lift * 0.4).toFixed(1)}" r="7" fill="${ACCENT}" opacity="${(0.2 + p * 0.5).toFixed(2)}"/>
        <circle cx="168" cy="${(162 - lift * 0.4).toFixed(1)}" r="7" fill="${ACCENT}" opacity="${(0.2 + p * 0.5).toFixed(2)}"/>`;
    }

    // === SHOULDERS & ARMS ===
    case 'ohp': {
      const barY = 76 - p * 48;
      return `${base}
        <circle cx="160" cy="70" r="12.5" fill="${BODY}"/>
        <rect x="141" y="86" width="38" height="48" rx="12" fill="${BODY}"/>
        ${seg(149, 134, 145, 176, 11, BODY)}
        ${seg(171, 134, 175, 176, 11, BODY)}
        ${seg(140, 92, 118, 104 - p * 44, 8.5, CYAN)}
        ${seg(118, 104 - p * 44, 124, barY, 8, CYAN)}
        ${seg(180, 92, 202, 104 - p * 44, 8.5, CYAN)}
        ${seg(202, 104 - p * 44, 196, barY, 8, CYAN)}
        ${barbellH(160, barY, 54)}`;
    }

    case 'lateral_raise': {
      const ang = 0.2 + p * 1.3;
      const lx = 140 - Math.sin(ang) * 56, ly = 80 + Math.cos(ang) * 56;
      const rx = 180 + Math.sin(ang) * 56, ry = 80 + Math.cos(ang) * 56;
      return `${base}
        <circle cx="160" cy="48" r="12.5" fill="${BODY}"/>
        <rect x="141" y="66" width="38" height="56" rx="12" fill="${BODY}"/>
        ${seg(149, 122, 144, 176, 11, BODY)}
        ${seg(171, 122, 176, 176, 11, BODY)}
        ${seg(141, 78, lx, ly, 8.5, CYAN)}
        ${seg(179, 78, rx, ry, 8.5, CYAN)}
        ${db(lx, ly)} ${db(rx, ry)}`;
    }

    case 'front_raise': {
      const ang = 0.1 + p * 1.4;
      const hx = 152 + Math.sin(ang) * 54;
      const hy = 78 + Math.cos(ang) * 54;
      return `${base}
        <circle cx="152" cy="48" r="12" fill="${BODY}"/>
        <rect x="140" y="64" width="24" height="56" rx="10" fill="${BODY}"/>
        ${seg(148, 120, 144, 176, 10, BODY)}
        ${seg(156, 120, 162, 176, 10, BODY)}
        ${seg(152, 76, hx, hy, 8.5, CYAN)}
        ${db(hx, hy, 12, 16)}`;
    }

    case 'shrug': {
      const lift = p * 16;
      return `${base}
        <circle cx="160" cy="52" r="12.5" fill="${BODY}"/>
        <rect x="140" y="${(70 - lift * 0.4).toFixed(1)}" width="40" height="56" rx="12" fill="${BODY}"/>
        ${seg(148, 126, 144, 176, 11, BODY)}
        ${seg(172, 126, 176, 176, 11, BODY)}
        ${seg(136, 76 - lift, 134, 128 - lift, 8.5, CYAN)}
        ${seg(184, 76 - lift, 186, 128 - lift, 8.5, CYAN)}
        ${barbellH(160, 130 - lift, 48)}`;
    }

    case 'curl': {
      const ang = 1.25 - p * 2.25;
      const hx = 152 + Math.cos(ang) * 38, hy = 108 + Math.sin(ang) * 38;
      return `${base}
        <circle cx="152" cy="48" r="12.5" fill="${BODY}"/>
        <rect x="139" y="64" width="26" height="58" rx="10" fill="${BODY}"/>
        ${seg(148, 122, 144, 176, 10.5, BODY)}
        ${seg(158, 122, 164, 176, 10.5, BODY)}
        ${seg(152, 74, 152, 108, 9.5, BODY)}
        ${seg(152, 108, hx, hy, 8.5, CYAN)}
        ${db(hx, hy, 12, 20)}`;
    }

    case 'preacher_curl': {
      const ang = 0.7 - p * 1.9;
      const hx = 166 + Math.cos(ang) * 38, hy = 122 + Math.sin(ang) * 38;
      return `${base}
        <polygon points="146,112 178,136 168,182 146,182" fill="${BENCH}"/>
        <circle cx="118" cy="64" r="12" fill="${BODY}"/>
        ${seg(118, 80, 128, 134, 14, BODY)}
        ${seg(128, 134, 124, 176, 10, BODY)}
        ${seg(126, 86, 166, 122, 9.5, BODY)}
        ${seg(166, 122, hx, hy, 8.5, CYAN)}
        ${db(hx, hy, 12, 18)}`;
    }

    case 'tricep_pushdown': {
      const ang = -0.25 + p * 1.65;
      const hx = 164 + Math.cos(ang) * 36, hy = 104 + Math.sin(ang) * 36;
      return `${base}
        <line x1="226" y1="20" x2="226" y2="182" stroke="${BENCH}" stroke-width="7"/>
        <line x1="224" y1="30" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#64748b" stroke-width="2.5"/>
        <circle cx="152" cy="52" r="12" fill="${BODY}"/>
        <rect x="140" y="68" width="24" height="56" rx="10" fill="${BODY}"/>
        ${seg(148, 124, 144, 176, 10, BODY)}
        ${seg(156, 124, 162, 176, 10, BODY)}
        ${seg(156, 74, 164, 104, 9, BODY)}
        ${seg(164, 104, hx, hy, 8.5, CYAN)}
        ${db(hx, hy, 12, 10)}`;
    }

    case 'overhead_tricep': {
      const hy = 72 - p * 44;
      return `${base}
        <circle cx="160" cy="70" r="12" fill="${BODY}"/>
        <rect x="144" y="86" width="32" height="52" rx="11" fill="${BODY}"/>
        ${seg(152, 138, 148, 176, 10, BODY)}
        ${seg(168, 138, 172, 176, 10, BODY)}
        ${seg(148, 90, 148, 52, 8.5, BODY)}
        ${seg(172, 90, 172, 52, 8.5, BODY)}
        ${seg(148, 52, 160, hy, 8, CYAN)}
        ${seg(172, 52, 160, hy, 8, CYAN)}
        ${db(160, hy, 18, 16)}`;
    }

    case 'skull_crusher': {
      const ang = -0.3 - p * 1.45;
      const hx = 128 + Math.cos(ang) * 34, hy = 86 + Math.sin(ang) * 34;
      return `${base}
        <rect x="78" y="136" width="144" height="11" rx="4" fill="${BENCH}"/>
        <circle cx="90" cy="120" r="12.5" fill="${BODY}"/>
        ${seg(104, 126, 200, 126, 14, BODY)}
        ${seg(200, 126, 232, 176, 10, BODY)}
        ${seg(124, 122, 128, 86, 9, BODY)}
        ${seg(128, 86, hx, hy, 8.5, CYAN)}
        ${plateSide(hx, hy, 10)}`;
    }

    // === CORE & CARDIO ===
    case 'plank':
      return `${base}
        ${seg(74, 168, 214, 130, 13, BODY)}
        <circle cx="232" cy="123" r="12" fill="${BODY}"/>
        ${seg(206, 133, 206, 170, 9.5, CYAN)}
        ${seg(206, 171, 236, 171, 8.5, CYAN)}
        <circle cx="148" cy="148" r="${(12 + p * 12).toFixed(1)}" fill="${ACCENT}" opacity="${(0.45 - p * 0.25).toFixed(2)}"/>
        <circle cx="148" cy="148" r="6" fill="${ACCENT}"/>`;

    case 'side_plank':
      return `${base}
        <circle cx="110" cy="112" r="12" fill="${BODY}"/>
        ${seg(122, 120, 234, 170, 13, BODY)}
        ${seg(122, 124, 122, 172, 9.5, CYAN)}
        ${seg(104, 172, 134, 172, 8, CYAN)}
        <circle cx="176" cy="146" r="${(10 + p * 10).toFixed(1)}" fill="${ACCENT}" opacity="${(0.4 - p * 0.22).toFixed(2)}"/>`;

    case 'crunch': {
      const ang = 0.2 + p * 0.62;
      const sx = 160 - Math.cos(ang) * 62, sy = 164 - Math.sin(ang) * 62;
      return `${base}
        ${seg(160, 164, 198, 120, 12, BODY)}
        ${seg(198, 120, 228, 168, 11, BODY)}
        ${seg(160, 164, sx, sy, 14, CYAN)}
        <circle cx="${(sx - 10).toFixed(1)}" cy="${(sy - 11).toFixed(1)}" r="12" fill="${BODY}"/>`;
    }

    case 'hanging_leg_raise': {
      const ang = p * 1.45;
      const fx = 160 + Math.sin(ang) * 52, fy = 112 + Math.cos(ang) * 52;
      return `${base}
        <line x1="110" y1="22" x2="210" y2="22" stroke="${EQUIP}" stroke-width="5"/>
        <circle cx="160" cy="60" r="11" fill="${BODY}"/>
        ${seg(160, 22, 160, 74, 8, CYAN)}
        ${seg(160, 74, 160, 112, 13, BODY)}
        ${seg(160, 112, fx, fy, 11, CYAN)}`;
    }

    case 'russian_twist': {
      const shift = Math.sin(t * Math.PI * 2) * 32;
      return `${base}
        <circle cx="152" cy="76" r="12" fill="${BODY}"/>
        ${seg(152, 92, 152, 146, 14, BODY)}
        ${seg(152, 146, 206, 166, 11, BODY)}
        ${seg(152, 108, 152 + shift, 124, 9, CYAN)}
        ${plateSide(152 + shift, 124, 11)}`;
    }

    case 'flutter_kicks': {
      const l1 = Math.sin(t * Math.PI * 2) * 26;
      const l2 = -l1;
      return `${base}
        <circle cx="88" cy="154" r="12" fill="${BODY}"/>
        ${seg(102, 162, 162, 162, 14, BODY)}
        ${seg(162, 162, 232, 144 + l1, 10, CYAN)}
        ${seg(162, 162, 232, 144 + l2, 10, ACCENT)}`;
    }

    case 'mountain_climbers': {
      const d1 = p * 38;
      const d2 = (1 - p) * 38;
      return `${base}
        <circle cx="222" cy="108" r="12" fill="${BODY}"/>
        ${seg(206, 114, 134, 138, 13, BODY)}
        ${seg(204, 118, 210, 174, 9, CYAN)}
        ${seg(134, 138, 92 + d1, 172 - d1 * 0.65, 10, ACCENT)}
        ${seg(134, 138, 92 + d2, 172 - d2 * 0.65, 10, BODY)}`;
    }

    case 'running': {
      const ph = t * Math.PI * 2;
      const leg1 = Math.sin(ph) * 28;
      const leg2 = -leg1;
      return `${base}
        <rect x="74" y="166" width="170" height="10" rx="5" fill="${BENCH}"/>
        <line x1="226" y1="86" x2="226" y2="168" stroke="${BENCH}" stroke-width="6"/>
        <circle cx="164" cy="${(52 + Math.abs(Math.sin(ph)) * 6).toFixed(1)}" r="12" fill="${BODY}"/>
        ${seg(160, 68, 152, 116, 13, BODY)}
        ${seg(152, 116, 152 + leg1, 162, 10, CYAN)}
        ${seg(152, 116, 152 + leg2, 162, 10, ACCENT)}
        ${seg(158, 76, 158 - leg1 * 0.7, 106, 8, BODY)}`;
    }

    case 'cycling': {
      const ph = t * Math.PI * 2;
      const px = 160 + Math.cos(ph) * 18;
      const py = 148 + Math.sin(ph) * 18;
      return `${base}
        <circle cx="160" cy="148" r="20" fill="none" stroke="${BENCH}" stroke-width="5"/>
        <line x1="120" y1="120" x2="120" y2="176" stroke="${BENCH}" stroke-width="5"/>
        <line x1="208" y1="78" x2="208" y2="176" stroke="${BENCH}" stroke-width="5"/>
        <circle cx="144" cy="56" r="12" fill="${BODY}"/>
        ${seg(124, 114, 148, 72, 13, BODY)}
        ${seg(148, 76, 206, 86, 8, BODY)}
        ${seg(124, 114, px, py, 10.5, CYAN)}
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6" fill="${ACCENT}"/>`;
    }

    case 'elliptical': {
      const s = Math.sin(t * Math.PI * 2) * 26;
      return `${base}
        <line x1="88" y1="172" x2="232" y2="172" stroke="${BENCH}" stroke-width="8" stroke-linecap="round"/>
        <circle cx="160" cy="48" r="12" fill="${BODY}"/>
        ${seg(158, 64, 156, 114, 13, BODY)}
        ${seg(156, 114, 156 + s, 166, 10, CYAN)}
        ${seg(156, 114, 156 - s, 166, 10, ACCENT)}
        ${seg(160, 74, 188 - s * 0.5, 92, 8.5, BODY)}`;
    }

    case 'jump_rope': {
      const jump = p * 22;
      const ropeY = Math.cos(t * Math.PI * 2) * 76 + 106;
      return `${base}
        <path d="M 118 ${108 - jump} Q 160 ${ropeY.toFixed(1)} 202 ${108 - jump}" fill="none" stroke="${ACCENT}" stroke-width="2.5"/>
        <circle cx="160" cy="${(56 - jump).toFixed(1)}" r="12" fill="${BODY}"/>
        <rect x="145" y="${(72 - jump).toFixed(1)}" width="30" height="48" rx="10" fill="${BODY}"/>
        ${seg(152, 120 - jump, 150, 168 - jump, 10, CYAN)}
        ${seg(168, 120 - jump, 170, 168 - jump, 10, CYAN)}
        ${seg(145, 86 - jump, 118, 108 - jump, 8, BODY)}
        ${seg(175, 86 - jump, 202, 108 - jump, 8, BODY)}`;
    }

    case 'box_jump': {
      const x = 104 + p * 86;
      const arcY = 118 - Math.sin(p * Math.PI) * 58 - p * 34;
      return `${base}
        <rect x="174" y="128" width="66" height="54" rx="6" fill="${BENCH}"/>
        <circle cx="${x.toFixed(1)}" cy="${(arcY - 46).toFixed(1)}" r="12" fill="${BODY}"/>
        ${seg(x, arcY - 32, x, arcY + 12, 13, BODY)}
        ${seg(x, arcY + 12, x + 8, arcY + 46, 10.5, CYAN)}
        ${seg(x, arcY + 12, x - 8, arcY + 46, 10.5, ACCENT)}`;
    }

    case 'rowing_cardio': {
      const slide = p * 36;
      const hx = 206 - slide * 1.4;
      return `${base}
        <line x1="68" y1="158" x2="254" y2="158" stroke="${BENCH}" stroke-width="6"/>
        <circle cx="${(152 - slide).toFixed(1)}" cy="72" r="12" fill="${BODY}"/>
        ${seg(148 - slide, 146, 150 - slide, 88, 13, BODY)}
        ${seg(148 - slide, 146, 224, 146, 10.5, CYAN)}
        ${seg(150 - slide, 94, hx, 108, 8.5, CYAN)}
        <line x1="252" y1="108" x2="${hx.toFixed(1)}" y2="108" stroke="${EQUIP}" stroke-width="2.5"/>`;
    }

    // === 23 ADDITIONAL UNIQUE SCHEMATICS (69/69 ZERO REPETITION) ===
    case 'flat_db_press': {
      const dy = 60 + p * 50;
      const elbowX = 112 - p * 14;
      return `${base}
        <rect x="78" y="136" width="144" height="11" rx="4" fill="${BENCH}"/>
        <circle cx="88" cy="120" r="13" fill="${BODY}"/>
        ${seg(103, 126, 198, 126, 15, BODY)}
        ${seg(198, 126, 232, 138, 12, BODY)}
        ${seg(232, 138, 240, 176, 10, BODY)}
        ${seg(126, 124, elbowX, 96 + p * 38, 9, CYAN)}
        ${seg(elbowX, 96 + p * 38, 124, dy, 8.5, CYAN)}
        ${db(124, dy, 20, 11)}
        ${db(144, dy - 3, 20, 11)}`;
    }

    case 'incline_bb_press': {
      const barX = 148 - p * 22, barY = 48 + p * 44;
      return `${base}
        ${seg(96, 134, 158, 92, 10, BENCH)}
        ${seg(158, 134, 212, 134, 10, BENCH)}
        <circle cx="110" cy="84" r="12.5" fill="${BODY}"/>
        ${seg(120, 96, 166, 126, 14, BODY)}
        ${seg(166, 126, 206, 132, 11, BODY)}
        ${seg(206, 132, 216, 176, 9.5, BODY)}
        ${seg(132, 102, 116 - p * 10, 84 + p * 26, 8.5, CYAN)}
        ${seg(116 - p * 10, 84 + p * 26, barX, barY, 8, CYAN)}
        ${barbellH(barX, barY, 26)}`;
    }

    case 'cable_crossover': {
      const a = 0.1 + p * 1.1;
      const lx = 136 - Math.cos(a) * 60, ly = 90 + Math.sin(a) * 28;
      const rx = 184 + Math.cos(a) * 60, ry = 90 + Math.sin(a) * 28;
      return `${base}
        <line x1="42" y1="24" x2="42" y2="182" stroke="${BENCH}" stroke-width="6"/>
        <line x1="278" y1="24" x2="278" y2="182" stroke="${BENCH}" stroke-width="6"/>
        <line x1="44" y1="44" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" stroke="#64748b" stroke-width="2"/>
        <line x1="276" y1="44" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#64748b" stroke-width="2"/>
        <circle cx="160" cy="52" r="12" fill="${BODY}"/>
        <rect x="142" y="68" width="36" height="54" rx="12" fill="${BODY}"/>
        ${seg(150, 122, 144, 176, 10, BODY)}
        ${seg(170, 122, 176, 176, 10, BODY)}
        ${seg(142, 78, lx, ly, 8.5, CYAN)}
        ${seg(178, 78, rx, ry, 8.5, CYAN)}
        ${db(lx, ly, 10, 10)} ${db(rx, ry, 10, 10)}`;
    }

    case 'rear_delt_raise': {
      const a = 0.1 + p * 1.25;
      const hx = 182 - Math.sin(a) * 34;
      const hy = 132 - Math.cos(a) * 18 - p * 36;
      return `${base}
        ${seg(132, 128, 124, 176, 11, BODY)}
        ${seg(132, 128, 146, 176, 11, BODY)}
        ${seg(132, 128, 188, 92, 14, BODY)}
        <circle cx="204" cy="80" r="12" fill="${BODY}"/>
        ${seg(186, 94, hx, hy, 8.5, CYAN)}
        ${db(hx, hy, 12, 10)}`;
    }

    case 'close_lat_pulldown': {
      const barY = 40 + p * 56;
      return `${base}
        <line x1="160" y1="8" x2="160" y2="${barY.toFixed(1)}" stroke="#64748b" stroke-width="3"/>
        <rect x="136" y="148" width="48" height="10" rx="4" fill="${BENCH}"/>
        <circle cx="160" cy="82" r="12.5" fill="${BODY}"/>
        <rect x="142" y="98" width="36" height="50" rx="11" fill="${BODY}"/>
        <polygon points="148,${barY} 172,${barY} 160,${barY + 12}" fill="none" stroke="${ACCENT}" stroke-width="4.5" stroke-linejoin="round"/>
        ${seg(144, 104, 140, 74 + p * 50, 8.5, CYAN)}
        ${seg(140, 74 + p * 50, 150, barY + 6, 8, CYAN)}
        ${seg(176, 104, 180, 74 + p * 50, 8.5, CYAN)}
        ${seg(180, 74 + p * 50, 170, barY + 6, 8, CYAN)}`;
    }

    case 'db_row': {
      const hy = 154 - p * 44;
      return `${base}
        <rect x="92" y="128" width="110" height="10" rx="4" fill="${BENCH}"/>
        ${seg(124, 126, 176, 92, 13, BODY)}
        <circle cx="192" cy="80" r="11.5" fill="${BODY}"/>
        ${seg(128, 128, 122, 176, 10, BODY)}
        ${seg(178, 96, 186, 128, 8.5, BODY)}
        ${seg(176, 94, 158 - p * 18, 118 - p * 22, 8.5, CYAN)}
        ${seg(158 - p * 18, 118 - p * 22, 174, hy, 8, CYAN)}
        ${db(174, hy, 18, 10)}`;
    }

    case 't_bar_row': {
      const lift = p * 34;
      const barY = 148 - lift;
      return `${base}
        <line x1="234" y1="176" x2="162" y2="${barY.toFixed(1)}" stroke="${EQUIP}" stroke-width="5"/>
        ${seg(126, 128, 118, 176, 11, BODY)}
        ${seg(126, 128, 140, 176, 11, BODY)}
        ${seg(126, 128, 174, 88, 14, BODY)}
        <circle cx="192" cy="76" r="12" fill="${BODY}"/>
        ${seg(170, 94, 162, barY, 8.5, CYAN)}
        ${plateSide(176, barY + 4, 13)}`;
    }

    case 'inverted_row': {
      const lift = p * 34;
      const sy = 122 - lift;
      return `${base}
        <line x1="184" y1="74" x2="184" y2="182" stroke="${BENCH}" stroke-width="5"/>
        <line x1="162" y1="74" x2="206" y2="74" stroke="${EQUIP}" stroke-width="5"/>
        ${seg(82, 174, 184, sy, 13, BODY)}
        <circle cx="202" cy="${(sy - 6).toFixed(1)}" r="11.5" fill="${BODY}"/>
        ${seg(184, sy, 184, 74, 8.5, CYAN)}`;
    }

    case 'chin_up': {
      const lift = p * 44;
      const headY = 92 - lift;
      return `${base}
        <line x1="100" y1="30" x2="220" y2="30" stroke="${EQUIP}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="160" cy="${headY.toFixed(1)}" r="12" fill="${BODY}"/>
        <rect x="145" y="${(headY + 14).toFixed(1)}" width="30" height="46" rx="10" fill="${BODY}"/>
        ${seg(152, headY + 60, 148, headY + 96, 10, BODY)}
        ${seg(168, headY + 60, 172, headY + 96, 10, BODY)}
        ${seg(145, headY + 22, 146, 30, 8, CYAN)}
        ${seg(175, headY + 22, 174, 30, 8, CYAN)}
        <circle cx="160" cy="${(headY + 34).toFixed(1)}" r="6" fill="${ACCENT}" opacity="${(0.2 + p * 0.5).toFixed(2)}"/>`;
    }

    case 'front_squat': {
      const drop = p * 46;
      const hx = 148 - p * 18, hy = 104 + drop;
      const kx = 154 + p * 22, ky = 142 + p * 8;
      const sx = 154 - p * 4, sy = 58 + drop;
      return `${base}
        ${seg(152, 176, kx, ky, 12, BODY)}
        ${seg(kx, ky, hx, hy, 13.5, CYAN)}
        ${seg(hx, hy, sx, sy, 14, BODY)}
        <circle cx="${sx.toFixed(1)}" cy="${(sy - 16).toFixed(1)}" r="12" fill="${BODY}"/>
        ${seg(sx, sy + 6, sx + 26, sy + 2, 8.5, CYAN)}
        ${plateSide(sx + 16, sy + 2, 13)}`;
    }

    case 'bodyweight_squat': {
      const drop = p * 46;
      const hx = 148 - p * 26, hy = 104 + drop;
      const kx = 154 + p * 22, ky = 142 + p * 8;
      const sx = 152 - p * 10, sy = 58 + drop;
      return `${base}
        ${seg(152, 176, kx, ky, 12, BODY)}
        ${seg(kx, ky, hx, hy, 13.5, CYAN)}
        ${seg(hx, hy, sx, sy, 14, BODY)}
        <circle cx="${(sx + 2).toFixed(1)}" cy="${(sy - 16).toFixed(1)}" r="12" fill="${BODY}"/>
        ${seg(sx + 4, sy + 8, sx + 40, sy + 6, 8.5, ACCENT)}`;
    }

    case 'rdl': {
      const hinge = p * 1.1;
      const hx = 148 - p * 20, hy = 112;
      const sx = hx + Math.sin(hinge) * 56, sy = hy - Math.cos(hinge) * 56;
      return `${base}
        ${seg(148, 176, 150, 142, 12, BODY)}
        ${seg(150, 142, hx, hy, 13, CYAN)}
        ${seg(hx, hy, sx, sy, 14, BODY)}
        <circle cx="${(sx + Math.sin(hinge) * 16).toFixed(1)}" cy="${(sy - Math.cos(hinge) * 16).toFixed(1)}" r="12" fill="${BODY}"/>
        ${seg(sx, sy + 4, hx + 18, sy + 58, 8, CYAN)}
        ${plateSide(hx + 18, sy + 58, 12)}`;
    }

    case 'bodyweight_lunges': {
      const drop = p * 32;
      return `${base}
        <circle cx="152" cy="${(56 + drop).toFixed(1)}" r="12" fill="${BODY}"/>
        ${seg(152, 70 + drop, 152, 116 + drop, 14, BODY)}
        ${seg(152, 116 + drop, 198, 138 + drop * 0.3, 12, ACCENT)}
        ${seg(198, 138 + drop * 0.3, 206, 176, 11, BODY)}
        ${seg(152, 116 + drop, 118, 146 + drop * 0.85, 11, BODY)}
        ${seg(118, 146 + drop * 0.85, 92, 176, 10, BODY)}
        ${seg(152, 82 + drop, 174, 98 + drop, 7.5, CYAN)}`;
    }

    case 'seated_leg_curl': {
      const ang = 0.1 + p * 1.35;
      const kx = 172, ky = 122;
      const fx = kx + Math.cos(ang) * 46;
      const fy = ky + Math.sin(ang) * 46;
      return `${base}
        <rect x="102" y="126" width="76" height="10" rx="4" fill="${BENCH}"/>
        <rect x="102" y="76" width="12" height="54" rx="4" fill="${BENCH}"/>
        <circle cx="122" cy="64" r="12" fill="${BODY}"/>
        ${seg(122, 78, 122, 122, 13, BODY)}
        ${seg(122, 122, kx, ky, 13, BODY)}
        ${seg(kx, ky, fx, fy, 11, CYAN)}
        ${plateSide(fx, fy, 9)}`;
    }

    case 'seated_calf_raise': {
      const lift = p * 14;
      return `${base}
        <rect x="104" y="128" width="54" height="12" rx="4" fill="${BENCH}"/>
        <rect x="172" y="166" width="38" height="14" rx="4" fill="${BENCH}"/>
        <circle cx="124" cy="64" r="12" fill="${BODY}"/>
        ${seg(124, 78, 124, 126, 13, BODY)}
        ${seg(124, 126, 184, 122 - lift, 12, BODY)}
        ${seg(184, 122 - lift, 184, 166 - lift * 0.5, 11, CYAN)}
        ${plateSide(182, 110 - lift, 10)}`;
    }

    case 'db_shoulder_press': {
      const dy = 74 - p * 44;
      return `${base}
        <rect x="138" y="84" width="44" height="62" rx="8" fill="${BENCH}"/>
        <circle cx="160" cy="70" r="12" fill="${BODY}"/>
        <rect x="142" y="86" width="36" height="46" rx="11" fill="${BODY}"/>
        ${seg(142, 92, 120, 102 - p * 40, 8.5, CYAN)}
        ${seg(120, 102 - p * 40, 126, dy, 8, CYAN)}
        ${seg(178, 92, 200, 102 - p * 40, 8.5, CYAN)}
        ${seg(200, 102 - p * 40, 194, dy, 8, CYAN)}
        ${db(126, dy, 18, 10)} ${db(194, dy, 18, 10)}`;
    }

    case 'arnold_press': {
      const dy = 78 - p * 46;
      const spread = 12 + p * 26;
      return `${base}
        <circle cx="160" cy="70" r="12" fill="${BODY}"/>
        <rect x="142" y="86" width="36" height="48" rx="11" fill="${BODY}"/>
        ${seg(142, 94, 160 - spread, 102 - p * 38, 8.5, CYAN)}
        ${seg(160 - spread, 102 - p * 38, 160 - spread, dy, 8, CYAN)}
        ${seg(178, 94, 160 + spread, 102 - p * 38, 8.5, CYAN)}
        ${seg(160 + spread, 102 - p * 38, 160 + spread, dy, 8, CYAN)}
        ${db(160 - spread, dy, 16, 10)} ${db(160 + spread, dy, 16, 10)}`;
    }

    case 'barbell_curl': {
      const ang = 1.25 - p * 2.25;
      const hx = 152 + Math.cos(ang) * 38, hy = 108 + Math.sin(ang) * 38;
      return `${base}
        <circle cx="160" cy="48" r="12.5" fill="${BODY}"/>
        <rect x="142" y="64" width="36" height="58" rx="11" fill="${BODY}"/>
        ${seg(150, 122, 146, 176, 10.5, BODY)}
        ${seg(170, 122, 174, 176, 10.5, BODY)}
        ${seg(142, 76, 142, 108, 8.5, BODY)}
        ${seg(178, 76, 178, 108, 8.5, BODY)}
        ${seg(142, 108, 142, hy, 8, CYAN)}
        ${seg(178, 108, 178, hy, 8, CYAN)}
        ${barbellH(160, hy, 44)}`;
    }

    case 'hammer_curl': {
      const ang = 1.25 - p * 2.25;
      const hx = 152 + Math.cos(ang) * 38, hy = 108 + Math.sin(ang) * 38;
      return `${base}
        <circle cx="152" cy="48" r="12.5" fill="${BODY}"/>
        <rect x="139" y="64" width="26" height="58" rx="10" fill="${BODY}"/>
        ${seg(148, 122, 144, 176, 10.5, BODY)}
        ${seg(158, 122, 164, 176, 10.5, BODY)}
        ${seg(152, 74, 152, 108, 9.5, BODY)}
        ${seg(152, 108, hx, hy, 8.5, CYAN)}
        ${db(hx, hy, 10, 22)}`;
    }

    case 'rope_pushdown': {
      const ang = -0.25 + p * 1.65;
      const hx = 164 + Math.cos(ang) * 36, hy = 104 + Math.sin(ang) * 36;
      const flare = p * 10;
      return `${base}
        <line x1="226" y1="20" x2="226" y2="182" stroke="${BENCH}" stroke-width="7"/>
        <line x1="224" y1="30" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#64748b" stroke-width="2.5"/>
        <circle cx="152" cy="52" r="12" fill="${BODY}"/>
        <rect x="140" y="68" width="24" height="56" rx="10" fill="${BODY}"/>
        ${seg(148, 124, 144, 176, 10, BODY)}
        ${seg(156, 124, 162, 176, 10, BODY)}
        ${seg(156, 74, 164, 104, 9, BODY)}
        ${seg(164, 104, hx, hy, 8.5, CYAN)}
        ${seg(hx, hy, hx - flare, hy + 12, 4, ACCENT)}
        ${seg(hx, hy, hx + flare, hy + 12, 4, ACCENT)}`;
    }

    case 'cable_crunch': {
      const ang = 0.25 + p * 0.85;
      const hx = 122 + Math.sin(ang) * 38;
      const hy = 128 - Math.cos(ang) * 44;
      return `${base}
        <line x1="234" y1="22" x2="234" y2="182" stroke="${BENCH}" stroke-width="7"/>
        <line x1="232" y1="34" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#64748b" stroke-width="2.5"/>
        ${seg(92, 174, 134, 174, 11, BODY)}
        ${seg(124, 174, 124, 128, 12, BODY)}
        ${seg(124, 128, hx, hy, 14, CYAN)}
        <circle cx="${(hx + 4).toFixed(1)}" cy="${(hy - 12).toFixed(1)}" r="11.5" fill="${BODY}"/>`;
    }

    case 'air_bike': {
      const s = Math.sin(t * Math.PI * 2);
      return `${base}
        <circle cx="96" cy="144" r="12" fill="${BODY}"/>
        ${seg(110, 154, 162, 154, 14, BODY)}
        ${seg(162, 154, 198 + s * 18, 122 - s * 14, 10, CYAN)}
        ${seg(162, 154, 198 - s * 18, 122 + s * 14, 10, ACCENT)}`;
    }

    case 'jogging': {
      const ph = t * Math.PI * 2;
      const leg1 = Math.sin(ph) * 18;
      return `${base}
        <rect x="74" y="166" width="170" height="10" rx="5" fill="${BENCH}"/>
        <circle cx="164" cy="${(56 + Math.abs(Math.sin(ph)) * 4).toFixed(1)}" r="12" fill="${BODY}"/>
        ${seg(162, 72, 156, 118, 13, BODY)}
        ${seg(156, 118, 156 + leg1, 162, 10, CYAN)}
        ${seg(156, 118, 156 - leg1, 162, 10, ACCENT)}`;
    }

    default:
      return `${base}
        <circle cx="160" cy="56" r="13" fill="${BODY}"/>
        <rect x="142" y="74" width="36" height="52" rx="12" fill="${BODY}"/>
        ${seg(150, 126, 146, 176, 11, BODY)}
        ${seg(170, 126, 174, 176, 11, BODY)}`;
  }
}

export function getExerciseAnimationMarkup(animType) {
  const { p, label } = getPhaseInfo(0);
  return `
    <div class="anim-stage" id="animStage">
      <svg class="ex-anim-svg" id="exAnimSvg" viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
        ${renderFrame(animType, p, 0)}
      </svg>
      <div class="anim-phase-badge" id="animPhaseBadge">${label}</div>
    </div>
    <div class="anim-scrubber-wrap">
      <input type="range" min="0" max="100" value="0" class="anim-scrubber" id="animScrubber" aria-label="بررسی فریم حرکت" />
    </div>
  `;
}

export function startExerciseAnimationLoop(animType) {
  const svg = document.getElementById('exAnimSvg');
  const badge = document.getElementById('animPhaseBadge');
  const scrubber = document.getElementById('animScrubber');
  if (!svg) return { stop() {}, togglePause() { return false; }, toggleSlow() { return false; } };

  let rafId = null;
  let lastTs = null;
  let t = 0;
  let paused = false;
  let slow = false;
  let scrubbing = false;

  const paint = () => {
    const { p, label } = getPhaseInfo(t);
    svg.innerHTML = renderFrame(animType, p, t);
    if (badge) badge.textContent = label;
    if (scrubber && !scrubbing) scrubber.value = String(Math.round(t * 100));
  };

  const tick = (ts) => {
    if (lastTs == null) lastTs = ts;
    const dt = (ts - lastTs) / 1000;
    lastTs = ts;
    if (!paused && !scrubbing) {
      const cycleSeconds = slow ? 4.4 : 2.0;
      t = (t + dt / cycleSeconds) % 1;
      paint();
    }
    rafId = requestAnimationFrame(tick);
  };

  if (scrubber) {
    scrubber.oninput = () => { scrubbing = true; t = Number(scrubber.value) / 100; paint(); };
    scrubber.onchange = () => { scrubbing = false; };
  }

  paint();
  rafId = requestAnimationFrame(tick);

  return {
    stop() { if (rafId) cancelAnimationFrame(rafId); },
    togglePause() { paused = !paused; return paused; },
    toggleSlow() { slow = !slow; return slow; }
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
