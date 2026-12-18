'use strict';

// ---------- Kardio: velotrenajorning boshqa turlari, SkiErg, arqonlar, step va gilamdagi kardio ----------

// --- Yotiq velotrenajor (Recumbent Bike) ---
const RC = { hip: [86, 105], C: [130, 109], r: 12 };
scene('recumbent', {
  dur: 1900, alt: 'Yotiq velotrenajorda mashq qilayotgan odam', hl: ['legs'],
  bg: Ln(44, 143, 206, 143, COL.frame, 5) + Ln(130, 109, 164, 143, COL.frame, 6) + Ln(178, 143, 178, 64, COL.frame, 5)
    + R(160, 44, 40, 22, COL.dark, 4) + R(165, 48, 30, 12, COL.screen, 2)
    + Ln(84, 118, 84, 143, COL.frame, 5) + Ln(68, 116, 52, 143, COL.frame, 5)
    + Ln(75, 110, 56, 68, COL.pad, 10) + R(63, 111, 42, 7, COL.black, 3.5)
    + Ln(94, 113, 97, 96, COL.frame, 4) + Ln(93, 95, 102, 92, COL.dark, 5) + Ci(RC.C[0], RC.C[1], 4.5, COL.dark),
  labels: [[44, 56, 'Suyanchiq', 58, 76], [86, 138, 'O‘rindiq', 86, 120], [196, 30, 'Ekran', 184, 46], [168, 124, 'Pedal', 143, 112, 'start']],
  pose: u => {
    const th = TAU * u, C = RC.C, r = RC.r;
    const pa = [C[0] + r * Math.cos(th), C[1] + r * Math.sin(th)], pb = [C[0] - r * Math.cos(th), C[1] - r * Math.sin(th)];
    const foot = p => [p[0] - 3, p[1] - 4];
    return { hip: RC.hip, T: -24, hd: 12, A: { an: foot(pa), ft: 78 + 10 * Math.sin(th), wr: [98, 95] }, B: { an: foot(pb), ft: 78 - 10 * Math.sin(th) } };
  },
  back: (J, u) => {
    const th = TAU * u, C = RC.C, r = RC.r, pb = [C[0] - r * Math.cos(th), C[1] - r * Math.sin(th)];
    return L2(C, pb, COL.dark, 3.5) + R(pb[0] - 6, pb[1] - 1.5, 12, 3.4, COL.plateD, 1.5);
  },
  front: (J, u) => {
    const th = TAU * u, C = RC.C, r = RC.r, pa = [C[0] + r * Math.cos(th), C[1] + r * Math.sin(th)];
    return L2(C, pa, COL.black, 3.5) + R(pa[0] - 6, pa[1] - 1.5, 12, 3.4, COL.mv, 1.5) + Ci(C[0], C[1], 3, COL.mvD);
  },
});

// --- Spin velosiped (Indoor Cycling Bike): o‘tirib va turib minish ---
const SP = { C: [112, 121], r: 14, bar: [147, 68] };
const spinPose = u => {
  const st = seg(u, 0.28, 0.38) - seg(u, 0.78, 0.88);          // 0 — o‘tirgan, 1 — turgan
  const th = 2 * TAU * u, C = SP.C, r = SP.r;
  const pa = [C[0] + r * Math.cos(th), C[1] + r * Math.sin(th)], pb = [C[0] - r * Math.cos(th), C[1] - r * Math.sin(th)];
  return { st, th, pa, pb, hip: [92 + 4 * st, 84 - 7 * st] };
};
scene('spin', {
  dur: 4200, alt: 'Spin velosipedda minayotgan odam: avval o‘tirib, keyin turib', hl: ['legs'],
  bg: Ln(66, 144, 100, 144, COL.frame, 5) + Ln(138, 144, 192, 144, COL.frame, 5)
    + Ln(112, 121, 90, 86, COL.frame, 6) + Ln(112, 121, 158, 121, COL.frame, 6) + Ln(84, 144, 112, 121, COL.frame, 5) + Ln(166, 144, 158, 121, COL.frame, 5)
    + R(79, 85, 28, 5, COL.black, 2.5) + Ln(92, 90, 92, 94, COL.frame, 4)
    + Ci(160, 121, 22, '#dbe4ef', `stroke="${COL.frameD}" stroke-width="3"`) + Ci(160, 121, 8, '#cbd5e1') + Ci(160, 121, 3, COL.frameD)
    + Ln(140, 120, 146, 74, COL.frame, 6) + Ln(141, 71, 154, 66, COL.dark, 5) + Ci(143, 96, 4, '#ef4444') + Ln(143, 96, 148, 96, COL.frameD, 2),
  labels: [[74, 78, 'O‘rindiq', 82, 86, 'end'], [190, 52, 'Rul', 153, 66], [200, 108, 'G‘ildirak', 181, 118], [196, 82, 'Qarshilik tugmasi', 147, 96]],
  pose: u => {
    const p = spinPose(u), ft = 90;
    const foot = q => [q[0] - 3, q[1] - 4];
    return { hip: p.hip, T: 40 + 12 * p.st, hd: -10, A: { an: foot(p.pa), ft: ft + 8 * Math.sin(p.th), wr: SP.bar }, B: { an: foot(p.pb), ft: ft - 8 * Math.sin(p.th) } };
  },
  back: (J, u) => {
    const p = spinPose(u), C = SP.C;
    return L2(C, p.pb, COL.dark, 3.5) + R(p.pb[0] - 6, p.pb[1] - 1.5, 12, 3.4, COL.plateD, 1.5);
  },
  front: (J, u) => {
    const p = spinPose(u), C = SP.C;
    return L2(C, p.pa, COL.black, 3.5) + R(p.pa[0] - 6, p.pa[1] - 1.5, 12, 3.4, COL.mv, 1.5) + Ci(C[0], C[1], 3, COL.mvD)
      + Ln(SP.bar[0] - 2, SP.bar[1] + 1, SP.bar[0] + 7, SP.bar[1] - 2, COL.dark, 4.5);
  },
});

// --- Havo velotrenajori (Air Bike / Assault Bike): oyoq va qo‘l birga ishlaydi ---
const AB = { C: [120, 120], r: 13, P: [146, 116], L: 56, hip: [92, 82] };
const airGrip = (th, k) => {
  const f = (-36 + (k ? -1 : 1) * 14 * Math.sin(th)) * Math.PI / 180;
  return [AB.P[0] + AB.L * Math.sin(f), AB.P[1] - AB.L * Math.cos(f)];
};
scene('airbike', {
  dur: 1800, alt: 'Havo velotrenajorida mashq qilayotgan odam: oyoq va qo‘llar birga ishlaydi', hl: ['legs', 'arms'],
  bg: Ln(54, 144, 108, 144, COL.frame, 5) + Ln(148, 144, 214, 144, COL.frame, 5) + Ln(84, 140, 120, 120, COL.frame, 5) + Ln(86, 140, 88, 98, COL.frame, 5)
    + Ln(120, 120, 158, 120, COL.frame, 6) + Ln(190, 144, 176, 100, COL.frame, 6) + R(76, 92, 26, 6, COL.black, 3)
    + Ci(AB.C[0], AB.C[1], 4.5, COL.dark),
  labels: [[158, 47, 'Ekran', 157, 64], [210, 40, 'Havo parragi', 198, 77], [124, 25, 'Qo‘l dastasi', 123, 80], [76, 132, 'O‘rindiq', 82, 100, 'end']],
  pose: u => {
    const th = TAU * u, C = AB.C, r = AB.r;
    const pa = [C[0] + r * Math.cos(th), C[1] + r * Math.sin(th)], pb = [C[0] - r * Math.cos(th), C[1] - r * Math.sin(th)];
    const foot = p => [p[0] - 3, p[1] - 4];
    return { hip: AB.hip, T: 6, hd: -2, A: { an: foot(pa), ft: 88 + 8 * Math.sin(th), wr: airGrip(th, 0) }, B: { an: foot(pb), ft: 88 - 8 * Math.sin(th), wr: airGrip(th, 1) } };
  },
  back: (J, u) => {
    const th = TAU * u, C = AB.C, r = AB.r, pb = [C[0] - r * Math.cos(th), C[1] - r * Math.sin(th)], F = [176, 100];
    let fan = Ci(F[0], F[1], 31, '#e2e8f0', `stroke="${COL.frameD}" stroke-width="3.5"`);
    for (let k = 0; k < 8; k++) { const a = TAU * (2 * u + k / 8); fan += Ln(F[0], F[1], F[0] + 28 * Math.cos(a), F[1] + 28 * Math.sin(a), k % 2 ? COL.plate : COL.dark, 3); }
    fan += Ci(F[0], F[1], 5, COL.mv);
    fan += Ln(156, 118, 156, 82, COL.frame, 5) + R(142, 62, 30, 17, COL.dark, 3) + R(146, 65, 22, 9, COL.screen, 2);
    const gb = airGrip(th, 1);
    return fan + L2(AB.P, gb, COL.dark, 5) + Ci(gb[0], gb[1], 3, COL.black) + L2(C, pb, COL.dark, 3.5) + R(pb[0] - 6, pb[1] - 1.5, 12, 3.4, COL.plateD, 1.5);
  },
  front: (J, u) => {
    const th = TAU * u, C = AB.C, r = AB.r, pa = [C[0] + r * Math.cos(th), C[1] + r * Math.sin(th)], ga = airGrip(th, 0);
    return L2(AB.P, ga, COL.mv, 5.5) + Ci(ga[0], ga[1], 3.2, COL.mvD) + L2(C, pa, COL.black, 3.5) + R(pa[0] - 6, pa[1] - 1.5, 12, 3.4, COL.mv, 1.5) + Ci(C[0], C[1], 3, COL.mvD) + Ci(AB.P[0], AB.P[1], 3.5, COL.black);
  },
});

// --- Chang‘i trenajori (SkiErg): tik turib, arqonlarni tepadan pastga tortish ---
const SK = { Q: [165, 27], F: [181, 18] };
const skPose = u => {
  const hk = seg(u, 0.12, 0.44) - seg(u, 0.52, 0.94);          // son va tana: 0 — tik, 1 — eng pastda
  const ak = seg(u, 0.05, 0.40) - seg(u, 0.56, 0.92);          // qo‘llar: 0 — tepada, 1 — songa yetgan
  const T = 2 + 50 * hk, hip = [100 - 20 * hk, 85.5 + 11.5 * hk];
  const sx = hip[0] + 34 * Math.sin(rad(T)), sy = hip[1] - 34 * Math.cos(rad(T));
  const al = rad(140 - 170 * ak), R_ = 34 + 2.4 * Math.sin(Math.PI * ak);
  const w = [sx + R_ * Math.sin(al), sy + R_ * Math.cos(al)];
  return { hip, T, hd: -0.8 * T, A: { wr: w, an: [99, 141], ft: 90 }, B: { wr: [w[0] - 2.5, w[1] + 1.8], an: [92, 141], ft: 90 } };
};
const skCord = (w, col, wd) => {
  const dx = w[0] - SK.Q[0], dy = w[1] - SK.Q[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d * 5, ny = dx / d * 5;
  return L2(SK.Q, w, COL.dark, 1.5) + L2([w[0] + nx, w[1] + ny], [w[0] - nx, w[1] - ny], col, wd);
};
scene('skierg', {
  dur: 2800, thumb: 0.22, alt: 'Chang‘i trenajorida mashq qilayotgan odam: arqonlarni tepadan pastga tortadi', hl: ['arms', 'torso'],
  bg: Ln(150, 143, 214, 143, COL.frame, 6) + Ln(181, 144, 181, 26, COL.frame, 9)
    + R(159, 5, 45, 26, COL.frameD, 7) + Ln(204, 19, 209, 13, COL.black, 2) + Ci(209, 13, 3.2, '#ef4444') + Ci(SK.Q[0], SK.Q[1], 3.4, COL.black),
  labels: [[137, 13, 'Arqonlar', 158, 30], [221, 31, 'Damper', 207, 15], [219, 54, 'G‘ildirak', 192, 29]],
  pose: skPose,
  back: (J, u) => {
    const F = SK.F;
    let fly = Ci(F[0], F[1], 11.5, '#e2e8f0', `stroke="${COL.dark}" stroke-width="2"`);
    for (let k = 0; k < 6; k++) { const a = TAU * (3 * u + k / 6); fly += Ln(F[0], F[1], F[0] + 10 * Math.cos(a), F[1] + 10 * Math.sin(a), k % 2 ? COL.plate : COL.dark, 2.4); }
    return fly + Ci(F[0], F[1], 3, COL.mv) + skCord(J.B.wr, COL.black, 3.4);
  },
  front: (J, u) => skCord(J.A.wr, COL.mvD, 3.8),
});

// --- Sakrama arqon (Jump Rope), old tomondan: arqon bosh uzra aylanib, oyoq ostidan o‘tadi ---
const JR = { cx: 120, hand: 24 };
const jrAt = u => {
  const h = 7 * Math.pow(0.5 + 0.5 * Math.cos(TAU * u), 1.4);        // sakrash balandligi: u=0 da eng tepada, arqon oyoq ostidan o‘tadi
  const wy = 80 - h + 3.2 * Math.sin(TAU * u + 1.2), sw = 1.5 * Math.sin(TAU * u);
  return { h, hip: [JR.cx, 84 - h], wl: [JR.cx - JR.hand + sw, wy], wr: [JR.cx + JR.hand - sw, wy] };
};
const jrRope = (u, p) => {
  const th = TAU * (1 - u), c = Math.cos(th), HL = [p.wl[0], p.wl[1] - 6], HR = [p.wr[0], p.wr[1] - 6];
  const ay = c > 0 ? HL[1] + (144 - HL[1]) * c : HL[1] + (19 - HL[1]) * -c, y1 = (4 * ay - HL[1]) / 3, k = 26;
  return { front: Math.sin(th) > 0, svg: Pa(`M${f1(HL[0])} ${f1(HL[1])}C${f1(HL[0] - k)} ${f1(y1)} ${f1(HR[0] + k)} ${f1(y1)} ${f1(HR[0])} ${f1(HR[1])}`, 'none', COL.dark, 1.7) };
};
const jrHandles = p => L2([p.wl[0], p.wl[1] - 6.5], [p.wl[0], p.wl[1] + 6.5], COL.mvD, 4.4) + L2([p.wr[0], p.wr[1] - 6.5], [p.wr[0], p.wr[1] + 6.5], COL.mvD, 4.4);
scene('jumprope', {
  view: 'front', dur: 1200, thumb: 0.42, alt: 'Sakrama arqon bilan sakrayotgan odam: arqon bosh uzra aylanib, oyoq ostidan o‘tadi', hl: ['shin', 'farm'], eb: -1, ebB: 1, kb: 1, kbB: -1,
  labels: [[58, 112, 'Dasta', 96, 87], [196, 112, 'Bilaklar aylantiradi', 146, 87], [204, 136, 'Oyoq uchida', 130, 138]],
  back: (J, u) => { const r = jrRope(u, jrAt(u)); return r.front ? '' : r.svg; },
  front: (J, u) => { const p = jrAt(u), r = jrRope(u, p); return (r.front ? r.svg : '') + jrHandles(p); },
  pose: u => {
    const p = jrAt(u);
    return { hip: p.hip, T: 0, hd: 0, A: { wr: p.wl, th: -2, sh: -2 }, B: { wr: p.wr, th: 2, sh: 2 } };
  },
});

// --- Platformaga chiqish-tushish (Step-up): o‘ng, chap — chiqish; o‘ng, chap — tushish ---
const ST = { x: 112, w: 50, top: 133 };
const reach = (hip, t, m = 56) => { const dx = t[0] - hip[0], dy = t[1] - hip[1], d = Math.hypot(dx, dy); return d > m ? [hip[0] + dx * m / d, hip[1] + dy * m / d] : t; };
const stAt = u => {
  const a = seg(u, 0.04, 0.22) - seg(u, 0.54, 0.72), b = seg(u, 0.20, 0.42) - seg(u, 0.76, 0.94), hk = seg(u, 0.12, 0.40) - seg(u, 0.60, 0.88);
  const hip = [92 + 38 * hk, 84.5 - 11.5 * hk];
  const fa = [mix(97, 138, a), mix(141, 128, a) - 13 * Math.sin(Math.PI * a)], fb = [mix(88, 126, b), mix(141, 128, b) - 13 * Math.sin(Math.PI * b)];
  return { a, b, hk, hip, A: reach(hip, fa), B: reach(hip, fb) };
};
scene('stepup', {
  dur: 4400, thumb: 0.3, alt: 'Step platformasiga ketma-ket chiqib-tushayotgan odam', hl: ['legs'],
  bg: R(ST.x, ST.top, ST.w, 13, COL.pad, 3) + R(ST.x, ST.top, ST.w, 4.5, COL.padD, 2),
  labels: [[190, 112, 'Butun kaft platformada', 152, 132], [200, 150, 'Step platforma', 160, 141]],
  pose: u => {
    const p = stAt(u), sw = p.a - p.b, T = 4 + 9 * Math.sin(Math.PI * p.hk);
    return {
      hip: p.hip, T, hd: -0.5 * T,
      A: { an: p.A, ft: 90 - 32 * Math.sin(Math.PI * p.a), ua: -16 * sw, fa: -16 * sw + 28 },
      B: { an: p.B, ft: 90 - 32 * Math.sin(Math.PI * p.b), ua: 16 * sw, fa: 16 * sw + 28 },
    };
  },
});

// --- Jangovar arqonlar (Battle Ropes): navbatma-navbat to‘lqin hosil qilish ---
const BT = { anchor: [214, 100], amp: 8.5 };
const btRope = (ph, col, hand) => {
  const hm = hand[1] - BT.amp * Math.sin(ph);                       // to‘lqin o‘rtasi: qo‘l bilan arqon boshi birga harakatlanadi
  let d = '';
  for (let i = 0; i <= 36; i++) {
    const s = i / 36, x = hand[0] + (BT.anchor[0] - hand[0]) * s;
    const yb = hm + (BT.anchor[1] - hm) * s + 7 * Math.sin(Math.PI * s);
    const y = yb + (BT.amp + 4.5 * seg(s, 0, 0.25)) * Math.pow(1 - s, 0.55) * Math.sin(ph - TAU * 2.2 * s);
    d += (i ? 'L' : 'M') + f1(x) + ' ' + f1(y);
  }
  return Pa(d, 'none', col, 4.6);
};
scene('battle', {
  dur: 1400, thumb: 0.1, alt: 'Jangovar arqonlarni navbatma-navbat silkitayotgan odam', hl: ['arms', 'torso'],
  bg: Ln(214, 144, 214, 94, COL.frame, 7) + Ci(BT.anchor[0], BT.anchor[1] - 3, 5.5, COL.dark) + Ci(BT.anchor[0], BT.anchor[1] - 3, 2.2, COL.frame),
  labels: [[162, 36, 'Qo‘llar navbatma-navbat', 122, 80], [204, 76, 'Mahkamlagich', 212, 94], [46, 128, 'Tizzalar bukik', 98, 114]],
  back: (J, u) => btRope(TAU * u + Math.PI, COL.mvD, J.B.wr),
  front: (J, u) => btRope(TAU * u, COL.mv, J.A.wr) + Ci(J.A.wr[0], J.A.wr[1], 3.4, COL.skin) + Ci(J.B.wr[0], J.B.wr[1], 3.4, COL.skinF),
  pose: u => {
    const s = Math.sin(TAU * u), hip = [86, 93 + 2 * Math.cos(2 * TAU * u)], sh = [hip[0] + 34 * Math.sin(rad(25)), hip[1] - 34 * Math.cos(rad(25))];
    return { hip, T: 25, hd: -14, A: { wr: [sh[0] + 14, sh[1] + 25.5 + BT.amp * s], an: [101, 141], ft: 90 }, B: { wr: [sh[0] + 15, sh[1] + 25.5 - BT.amp * s], an: [91, 141], ft: 90 } };
  },
});

// --- Joyida yurish, tizzani baland ko‘tarib (High Knees March) ---
const bump = (u, a, b) => (u > a && u < b ? Math.pow(Math.sin(Math.PI * (u - a) / (b - a)), 2) : 0);
scene('march', {
  dur: 2400, thumb: 0.25, alt: 'Joyida tizzani bel balandligigacha ko‘tarib yurayotgan odam', hl: ['thigh', 'torso'],
  bg: R(62, 142, 100, 4, COL.mat, 2),
  labels: [[190, 70, 'Tizza bel balandligida', 142, 86], [50, 38, 'Qo‘llar navbatma-navbat', 106, 58]],
  pose: u => {
    const rA = bump(u, 0, 0.5), rB = bump(u, 0.5, 1), sw = rA - rB;
    return {
      hip: [108, 84], T: 3, hd: -2,
      A: { th: 90 * rA, sh: -8 * rA, ft: 90 - 22 * rA, ua: -30 * sw, fa: -30 * sw + 85 },
      B: { th: 90 * rB, sh: -8 * rB, ft: 90 - 22 * rB, ua: 30 * sw, fa: 30 * sw + 85 },
    };
  },
});

// --- Yengil yoyilish (Step Jack): sakramasdan, qadam bilan, old tomondan ---
const SJ = { cx: 120 };
scene('stepjack', {
  view: 'front', dur: 4000, thumb: 0.35, alt: 'Sakramasdan, yonga qadam tashlab qo‘llarni tepaga ko‘tarayotgan odam', hl: ['legs', 'arms'], eb: 1, ebB: -1, kb: 1, kbB: -1,
  bg: R(52, 142, 136, 4, COL.mat, 2),
  labels: [[44, 128, 'Yonga qadam', 94, 138], [200, 28, 'Qo‘llar tepaga', 143, 22]],
  pose: u => {
    const oa = seg(u, 0.0, 0.18) - seg(u, 0.5, 0.68), ob = seg(u, 0.2, 0.38) - seg(u, 0.7, 0.88), ak = seg(u, 0.0, 0.42) - seg(u, 0.5, 0.92);
    const hip = [SJ.cx, 84.5 + 3.2 * Math.max(oa, ob)];
    const aa = -(8 + 164 * ak), ab = 8 + 164 * ak;
    return {
      hip, T: 0, hd: 0,
      A: { an: reach([hip[0] - 6.5, hip[1]], [SJ.cx - 7 - 18 * oa, 141]), ua: aa, fa: aa },
      B: { an: reach([hip[0] + 6.5, hip[1]], [SJ.cx + 7 + 18 * ob, 141]), ua: ab, fa: ab },
    };
  },
});
