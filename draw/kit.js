// 画笔：所有画面都是网页里直接画的 SVG（不再预先烤成图片），所以每样东西都能单独动、单独点。
// 画风照 Human101 的 visual-style：深棕圆头线、粗细均匀、纯色平涂、没有阴影和渐变。
(function () {
  const INK = "#3b2f2f";
  // 颜色从 Human101 的场景图里吸出来的，偏柔
  const C = { white: "#fffdf6", cream: "#fdf1d8", coral: "#f08a72", pink: "#fbbab3", yellow: "#f7d264", orange: "#fba85a", mint: "#b2dfca", sage: "#98c7ad", leaf: "#96be7c", moss: "#80b05a", sky: "#9fd2f3", pale: "#dcebf5", blue: "#9bb3d3", navy: "#7f9cc7", lilac: "#cfc3e8", plum: "#a583e0", wood: "#c99b74", dark: "#94694d", tan: "#e6bd90", grey: "#d8d8d6", steel: "#b4bbbe", black: "#5a4f50", red: "#e0695a" };
  const shade = (c, k = .86) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
  const a = (o) => Object.entries(o || {}).map(([k, v]) => ` ${k}="${v}"`).join("");
  // 有描边的形状
  const P = (d, fill = "none", w = 4, o) => `<path d="${d}" fill="${fill}" stroke-width="${w}"${a(o)}/>`;
  const rect = (x, y, w, h, r = 6, fill = "none", sw = 4, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke-width="${sw}"${a(o)}/>`;
  // 方块不用尺子画：四条边各有一点点弧度；大块木头自动加几条木纹
  const R = (x, y, w, h, r = 6, fill = "none", sw = 4, o) => {
    if (w < 26 || h < 16 || r > Math.min(w, h) * .4) return rect(x, y, w, h, r, fill, sw, o);
    const q = Math.min(r + 2, 12), n = (i) => ((Math.abs(Math.sin(x * 3.1 + y * 7.7 + w * 1.3 + h * 2.9 + i * 12.9)) * 999) % 1 - .5), b = Math.min(3, Math.min(w, h) * .03), f1 = (v) => +v.toFixed(1), X = x + w, Y = y + h;
    const d = `M${x + q},${f1(y + n(1))} Q${f1(x + w / 2)},${f1(y + n(2) * b)} ${X - q},${f1(y + n(3))} Q${X},${y} ${f1(X + n(4))},${y + q} Q${f1(X + n(5) * b)},${f1(y + h / 2)} ${f1(X + n(6))},${Y - q} Q${X},${Y} ${X - q},${f1(Y + n(7))} Q${f1(x + w / 2)},${f1(Y + n(8) * b)} ${x + q},${f1(Y + n(9))} Q${x},${Y} ${f1(x + n(10))},${Y - q} Q${f1(x + n(11) * b)},${f1(y + h / 2)} ${f1(x + n(12))},${y + q} Q${x},${y} ${x + q},${f1(y + n(1))} Z`;
    let g = "";
    if ((fill === C.wood || fill === C.tan || fill === C.dark) && w > 120 && h > 85 && h < 200) for (let i = 1, m = Math.round(w / 46); i < m; i++) { const lx = f1(x + w * i / m + n(i) * 6); g += `<path d="M${lx},${f1(y + 16 + (n(i + 20) + .5) * 12)} V${f1(Y - 10 - (n(i + 40) + .5) * 34)}" fill="none" stroke="${INK}" stroke-width="2.2" opacity=".45"/>`; }
    return `<path d="${d}" fill="${fill}" stroke-width="${sw}"${a(o)}/>` + g;
  };
  const O = (x, y, r, fill = "none", sw = 4, o) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke-width="${sw}"${a(o)}/>`;
  const E = (x, y, rx, ry, fill = "none", sw = 4, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke-width="${sw}"${a(o)}/>`;
  // 只有线 / 只有色块
  const L = (d, w = 4, col = INK, o) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}"${a(o)}/>`;
  const F = (d, fill, o) => `<path d="${d}" fill="${fill}" stroke="none"${a(o)}/>`;
  const FR = (x, y, w, h, r, fill, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="none"${a(o)}/>`;
  const D = (x, y, r, fill = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="none"/>`;
  const T = (x, y, s, size = 24, col = INK, o) => `<text x="${x}" y="${y}" font-size="${size}" fill="${col}" ${size >= 22 && [C.red, C.coral, C.navy, C.orange, C.leaf].includes(col) ? 'stroke="#fffdf6" stroke-width="5" paint-order="stroke"' : 'stroke="none"'} text-anchor="middle" font-weight="700"${a(o)}>${s}</text>`;
  const G = (x, y, s, r, inner, cls = "") => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${cls ? `<g class="${cls}">${inner}</g>` : inner}</g>`;

  // 可以点的东西：点一下换下一个样子。frames 只有一个时，点了只会跳一下。
  const obj = (id, x, y, ...frames) => `<g class="o" data-o="${id}" data-f="0" transform="translate(${x} ${y})"><g class="hop">${frames.length > 1 ? frames.map((f, i) => `<g class="f" data-i="${i}">${f}</g>`).join("") : frames[0]}</g></g>`;

  // ---------- 家具和常见物件。原点多半在底部中间 ----------
  const K = {};
  // 从场景图描出来的道具。h = 画多高；map = 换颜色；w = 不按比例时指定宽度
  K.prop = (n, h, { map = {}, w, skip = [] } = {}) => {
    const q = window.PROPS[n], sy = h / q.h / 2, sx = w ? w / q.w / 2 : sy, extra = Math.max(0, 3 / (Math.min(sx, sy) * 2) - 8) * 2;
    const g = q.l.filter(([c]) => !skip.includes(c)).map(([c, d]) => `<path fill-rule="evenodd" fill="${c === "ink" ? INK : map[c] || c}" stroke="${c === "ink" && extra > 1 ? INK : "none"}" stroke-width="${extra.toFixed(0)}" d="${d}"/>`).join("");
    return `<g transform="scale(${sx.toFixed(4)} ${sy.toFixed(4)})">${g}${q.m ? `<g transform="scale(-1 1)">${g}</g>` : ""}</g>`;
  };
  K.cloud = (s = 1) => G(0, 0, s, 0, P("M-118,40 C-150,38 -150,4 -118,4 C-122,-20 -96,-32 -80,-20 C-76,-66 -8,-80 14,-40 C30,-58 64,-50 64,-22 C92,-34 114,-12 102,6 C136,4 140,40 108,42 C96,52 70,54 52,42 C30,56 -8,56 -26,42 C-48,54 -84,54 -96,42 C-102,46 -112,44 -118,40 Z", "#fff", 3.6 / s) + L("M-62,0 C-50,-14 -30,-12 -24,6 M-26,0 C-16,-6 -4,-2 -2,10", 3 / s));
  // 杂货铺的条纹雨棚：上窄下宽，下面一排半圆
  K.awning = (w, h, col = C.mint, n = 11, d = 30) => { let g = ""; const tw = w - d * 2, c = w / n, t = tw / n, b = h * .62; for (let i = 0; i < n; i++) { const f = i % 2 ? C.cream : col, x = -w / 2 + i * c, u = -tw / 2 + i * t; g += P(`M${u},0 H${u + t} L${x + c},${b} H${x} Z`, f, 3.4) + P(`M${x},${b} H${x + c} V${h - 14} Q${x + c * .5},${h + 16} ${x},${h - 14} Z`, f, 3.4); } return g; };
  K.grass = (x, y) => L(`M${x},${y} l-5,-10 M${x + 5},${y} v-13 M${x + 10},${y} l6,-10`, 2.6, INK, { opacity: .7 });
  // 房间 1200×800，地平线 y=560
  K.room = (wall, floor, o = {}) => {
    let s = FR(0, 0, 1200, 562, 0, wall);
    if (o.stripe) for (let x = 0; x < 1200; x += 80) s += FR(x, 0, 40, 562, 0, o.stripe);
    if (o.tileWall) { s += FR(0, 330, 1200, 232, 0, "#faf7ec") + FR(0, 330, 1200, 232, 0, o.tileWall, { opacity: .45 }); const tl = "#d5d1c2"; for (let x = 0; x <= 1200; x += 48) s += L(`M${x + (x % 7) - 3},332 V560`, 2, tl); for (let y = 376; y < 560; y += 46) s += L(`M0,${y} H1200`, 2, tl); s += L("M0,330 Q600,327 1200,331", 3); }
    if (o.panel) { s += FR(0, 390, 1200, 172, 0, o.panel); for (let x = 60; x < 1200; x += 120) s += L(`M${x},396 V558`, 2.4, INK, { opacity: .22 }) + rect(x + 16, 412, 88, 126, 3, "none", 2.2, { opacity: .16 }); s += R(-10, 380, 1220, 14, 2, C.white, 3); }
    s += FR(0, 560, 1200, 240, 0, floor);
    // 地砖按真正的透视排：越远越小，线都往同一个点收
    if (o.check) { const Y = (i) => 380 + 180 * 12.25 / (12.25 - i), X = (j, y) => 600 + j * 92 * (y - 380) / 180, ln = shade(o.check, .86); let q = ""; for (let i = 0; i < 7; i++) for (let j = -8; j < 8; j++) if ((i + j) & 1) { const y1 = Y(i), y2 = Y(i + 1) + .5; q += `M${X(j, y1).toFixed(0)},${y1.toFixed(0)}L${X(j + 1, y1).toFixed(0)},${y1.toFixed(0)}L${X(j + 1, y2).toFixed(0)},${y2.toFixed(0)}L${X(j, y2).toFixed(0)},${y2.toFixed(0)}Z`; } s += F(q, o.check); for (let i = 1; i < 7; i++) s += L(`M0,${Y(i).toFixed(0)} H1200`, 2, ln); for (let j = -8; j <= 8; j++) s += L(`M${X(j, 560).toFixed(0)},560 L${X(j, 800).toFixed(0)},800`, 2, ln); }
    if (o.plank) for (const [x, y, w] of [[60, 612, 70], [420, 590, 46], [838, 620, 60], [1052, 700, 64], [240, 724, 54], [640, 752, 70], [530, 660, 40], [1120, 600, 40]]) s += L(`M${x},${y} q${w / 2},-6 ${w},0`, 2.6, INK, { opacity: .3 });
    return s + R(-10, 548, 1220, 16, 2, o.skirt || C.white, 3);
  };
  K.window = (x, y, w, h, sky = C.sky, inner = "") => { const wd = C.wood; return G(x, y, 1, 0, R(-16, -16, w + 32, h + 32, 5, wd) + `<svg x="0" y="0" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` + FR(0, 0, w, h, 0, sky) + (inner || (G(w * .34, h * .34, .42, 0, K.cloud()) + P(`M-6,${h * .76} Q${w * .3},${h * .58} ${w * .62},${h * .74} T${w + 6},${h * .68} V${h + 6} H-6 Z`, "#a9d48f", 3) + K.grass(w * .2, h * .88) + K.grass(w * .72, h * .92))) + "</svg>" + rect(0, 0, w, h, 0, "none", 3.4) + L(`M${w / 2},0 V${h} M0,${h * .36} H${w}`, 11) + L(`M${w / 2},0 V${h} M0,${h * .36} H${w}`, 5, wd) + P(`M-26,${h + 12} H${w + 26} L${w + 34},${h + 28} H-34 Z`, C.tan)); };
  K.frame = (x, y, w, h, inner = "", col = C.wood, bg = C.white) => G(x, y, 1, 0, L(`M${-w * .22},${-h / 2 - 8} L0,${-h / 2 - 30} L${w * .22},${-h / 2 - 8}`, 2.6) + O(0, -h / 2 - 31, 4, C.steel, 2.6) + R(-w / 2 - 11, -h / 2 - 11, w + 22, h + 22, 4, col) + L(`M${-w / 2 - 9},${-h / 2 - 9} l9,9 M${w / 2 + 9},${-h / 2 - 9} l-9,9 M${-w / 2 - 9},${h / 2 + 9} l9,-9 M${w / 2 + 9},${h / 2 + 9} l-9,-9`, 2.2) + rect(-w / 2, -h / 2, w, h, 1, bg, 3) + inner);
  // 桌面看得到一点点上面，四条腿；东西放在 y = -h
  K.table = (w, h, col = C.tan) => { const lg = col === C.white ? C.wood : shade(col, .92), W2 = w / 2; return R(-W2 + 34, -h + 20, 12, h - 38, 2, shade(lg, .86), 3) + R(W2 - 46, -h + 20, 12, h - 38, 2, shade(lg, .86), 3) + R(-W2 + 12, -h + 22, 18, h - 22, 3, lg) + R(W2 - 30, -h + 22, 18, h - 22, 3, lg) + P(`M${-W2 + 8},${-h + 16} H${W2 - 8} V${-h + 36} H${-W2 + 8} Z`, lg, 3.4) + P(`M${-W2 + 22},${-h - 13} L${W2 - 22},${-h - 13} L${W2 + 2},${-h + 9} V${-h + 18} H${-W2 - 2} V${-h + 9} Z`, col) + L(`M${-W2 - 1},${-h + 9} H${W2 + 1}`, 3) + (col === C.white ? L(`M${-w * .28},${-h - 2} q14,-8 26,2 M${w * .16},${-h + 2} q16,-9 30,-2`, 2, "#d6cfc2") : ""); };
  K.round = (r, h, col = C.tan) => K.prop("rtable", h, { skip: ["#f2ead8", "#ccc2ad"] }) + P(`M${-r},${-h} V${-h + 14} A${r},${r * .22} 0 0 0 ${r},${-h + 14} V${-h} Z`, "#9b755e") + E(0, -h, r, r * .22, col === C.white ? "#f8f3e8" : col) + L(`M${-r * .6},${-h - 2} q14,-8 28,0 M${r * .2},${-h + 9} q18,-8 34,-2`, 2, shade(col, .84));
  K.stool = (h, col = C.coral) => K.prop("stool", h + 12, { map: { "#f7d264": col, "#dba94f": shade(col, .84), "#a67e36": shade(col, .66) } });
  K.chair = (col = C.wood) => L("M-28,-66 V-10 M28,-66 V-10", 12) + L("M-28,-66 V-10 M28,-66 V-10", 5, shade(col, .8)) + R(-36, -154, 11, 92, 4, col, 3.4) + R(25, -154, 11, 92, 4, col, 3.4) + P("M-38,-156 Q0,-168 38,-156 V-128 Q0,-138 -38,-128 Z", col) + R(-30, -112, 60, 14, 3, col, 3.4) + P("M-34,-86 H34 L44,-66 V-54 H-44 V-66 Z", col) + L("M-43,-66 H43", 3) + R(-42, -54, 13, 54, 3, col, 3.4) + R(29, -54, 13, 54, 3, col, 3.4) + L("M-29,-26 H29", 4);
  K.sofa = (w, col = C.blue) => { const W = w / 2, d = shade(col, .9); return R(-W + 8, -18, 14, 20, 3, C.dark) + R(W - 22, -18, 14, 20, 3, C.dark) + P(`M${-W + 6},-20 V-122 C${-W + 6},-152 ${-W + 26},-156 ${-W + 44},-156 H-16 Q0,-156 0,-146 Q0,-156 16,-156 H${W - 44} C${W - 26},-156 ${W - 6},-152 ${W - 6},-122 V-20 Z`, col) + L("M0,-146 C-6,-128 -5,-110 -4,-96", 3) + P(`M${-W + 20},-24 V-66 Q${-W + 20},-84 ${-W + 40},-84 H-10 Q0,-84 0,-74 Q0,-84 10,-84 H${W - 40} Q${W - 20},-84 ${W - 20},-66 V-24 Z`, col) + L("M0,-74 V-46", 3) + L(`M${-W + 22},-50 Q${-W / 2},-42 0,-46 Q${W / 2},-42 ${W - 22},-50`, 3) + L(`M${-W * .6},-70 q22,5 44,2 M${W * .3},-70 q22,5 44,2`, 2.4) + [-1, 1].map((s) => P(`M${s * (W + 18)},-14 V-78 C${s * (W + 20)},-108 ${s * (W - 24)},-108 ${s * (W - 24)},-78 V-14 Q${s * (W - 3)},-6 ${s * (W + 18)},-14 Z`, col) + L(`M${s * (W - 14)},-74 C${s * (W - 12)},-92 ${s * (W + 8)},-92 ${s * (W + 8)},-72`, 2.6)).join(""); };
  K.bed = (w, col = C.blue) => R(-w / 2 - 10, -156, 24, 156, 8, C.wood) + R(w / 2 - 12, -96, 20, 96, 6, C.wood) + R(-w / 2 + 6, -46, w - 14, 28, 5, C.wood) + R(-w / 2 + 10, -74, w - 22, 36, 10, C.white) + P(`M${-w / 2 + 18},-72 C${-w / 2 + 10},-104 ${-w / 2 + 26},-108 ${-w / 2 + 60},-106 C${-w / 2 + 104},-108 ${-w / 2 + 116},-102 ${-w / 2 + 108},-72 Z`, C.white) + P(`M${-w / 2 + 116},-80 Q${-w / 2 + 126},-88 ${w / 2 - 40},-86 Q${w / 2 - 12},-86 ${w / 2 - 12},-66 V-30 Q${w / 4},-22 0,-28 T${-w / 2 + 116},-30 Q${-w / 2 + 108},-56 ${-w / 2 + 116},-80 Z`, col) + L(`M${-w / 2 + 142},-86 Q${-w / 2 + 134},-58 ${-w / 2 + 142},-30 M20,-70 q24,8 46,2 M50,-48 q18,5 34,1`, 2.6);
  K.shelf = (w, h, rows, seed = 1, col = C.wood) => { let s = R(-w / 2, -h, w, h, 4, col), rh = h / rows, cs = [C.coral, C.mint, C.yellow, C.navy, C.lilac, C.cream, C.sage, C.orange]; for (let r = 0; r < rows; r++) { const y = -h + r * rh; s += FR(-w / 2 + 9, y + 8, w - 18, rh - 14, 2, "#b98a62"); let x = -w / 2 + 14, i = seed * 3 + r * 5; while (x < w / 2 - 34) { const bw = 13 + (i * 7) % 12, bh = rh * (.58 + ((i * 13) % 5) * .05); if (i % 6) s += R(x, y + rh - 6 - bh, bw, bh, 2, cs[i % 8], 2.6); x += bw + (i % 6 ? 1 : 8); i++; } } return s; };
  // 杂货铺的架子：饼干桶、玻璃罐、纸盒
  K.goods = (w, h) => { let s = R(-w / 2, -h, w, h, 4, C.tan), rh = h / 3; const put = [["tin1", "tin2", "tin3"], ["jar1", "jar2", "jar3", "jar4"], ["tin4", "tin2", "tin1"]]; for (let r = 0; r < 3; r++) { const y = -h + (r + 1) * rh - 12; s += rect(-w / 2 + 12, -h + r * rh + 10, w - 24, rh - 16, 2, "#c99c72", 3) + L(`M${-w / 2 + 12},${y} H${w / 2 - 12}`, 3); const it = put[r], cell = (w - 30) / it.length; it.forEach((n, i) => (s += G(-w / 2 + 15 + cell * (i + .5), y, 1, 0, K.prop(n, Math.min(rh - 26, cell * 1.12))))); } return s; };
  K.lamp = (h, col = C.yellow) => L(`M0,-6 V${-h + 40}`, 9) + L(`M0,-8 V${-h + 40}`, 3.4, C.tan) + E(0, -6, 30, 8, C.wood) + O(0, -h + 52, 11, "#fff6c9", 3) + P(`M-20,${-h} Q0,${-h - 8} 20,${-h} Q26,${-h + 26} 42,${-h + 46} Q0,${-h + 60} -42,${-h + 46} Q-26,${-h + 26} -20,${-h} Z`, col);
  K.hang = (len, col = C.yellow) => L(`M0,0 V${len}`, 3) + P(`M-14,${len + 34} a14,14 0 0 0 28,0 Z`, "#fff6c9", 3) + R(-8, len - 4, 16, 12, 3, C.dark, 3) + P(`M-11,${len + 8} Q0,${len + 2} 11,${len + 8} Q16,${len + 26} 44,${len + 38} Q0,${len + 48} -44,${len + 38} Q-16,${len + 26} -11,${len + 8} Z`, col);
  K.plant = (s = 1, pot = C.coral) => K.prop("pot", 148 * s, { map: { "#d4a27d": pot, "#f1ead5": "#a8c97e" } });
  K.door = (h = 330, col = C.wood, w = 170) => R(-w / 2 - 14, -h - 14, w + 28, h + 14, 4, C.white) + K.prop("sdoor", h, { w, map: { "#d4a37d": col } });
  K.clock = (r = 40, hh = 200, mm = 60) => O(0, 0, r, C.white) + [0, 90, 180, 270].map((t) => G(0, 0, 1, t, L(`M0,${-r + 8} v6`, 3))).join("") + G(0, 0, 1, hh, L(`M0,0 V${-r * .45}`, 5)) + G(0, 0, 1, mm, L(`M0,0 V${-r * .68}`, 3.4));
  K.cup = (col = C.white) => col === C.white ? K.prop("catmug", 48) : P("M20,-36 q23,0 20,16 q-3,13 -21,11 M22,-28 q10,0 9,8 q-2,6 -10,5", col, 3.4) + P("M-23,-42 C-24,-24 -22,-8 -16,-2 Q0,3 16,-2 C22,-8 24,-24 23,-42 Z", col) + E(0, -42, 23, 7, col) + E(0, -40.5, 17, 4, "#a37953", 0, { stroke: "none" });
  K.steam = () => `<g class="steam">${L("M-10,0 q-8,-14 0,-26 t0,-26 M12,-4 q-8,-14 0,-26 t0,-26", 3.4, INK, { opacity: .45 })}</g>`;
  K.tv = (w, h, inner = "", on = C.pale) => R(-w / 2, -h, w, h, 10, C.black) + R(-w / 2 + 10, -h + 10, w - 20, h - 20, 4, on, 3) + inner + L(`M-24,0 L-34,14 M24,0 L34,14`, 6);
  K.phone = (inner = "", on = C.cream) => R(-24, -90, 48, 90, 9, C.black) + R(-19, -81, 38, 70, 3, on, 2.4) + inner;
  K.paper = (w, h, lines = 4, col = C.white) => R(-w / 2, -h, w, h, 3, col, 3.4) + Array.from({ length: lines }, (_, i) => L(`M${-w / 2 + 10},${-h + 18 + i * ((h - 24) / lines)} h${(w - 20) * (i % 3 === 2 ? .6 : 1)}`, 2.6, INK, { opacity: .5 })).join("");
  K.bubble = (w, h, inner = "", tail = -1, col = C.white) => P(`M${-w / 2 + 14},${-h} H${w / 2 - 14} Q${w / 2},${-h} ${w / 2},${-h + 14} V-14 Q${w / 2},0 ${w / 2 - 14},0 H${tail < 0 ? -w / 4 + 26 : w / 4 + 12} L${tail < 0 ? -w / 4 : w / 4 + 12},22 L${tail < 0 ? -w / 4 : w / 4 - 14},0 H${-w / 2 + 14} Q${-w / 2},0 ${-w / 2},-14 V${-h + 14} Q${-w / 2},${-h} ${-w / 2 + 14},${-h} Z`, col, 3.6) + inner;
  K.think = (w, h, inner = "", side = -1) => E(0, -h / 2, w / 2, h / 2, C.white, 3.6) + O(side * w * .34, 6, 9, C.white, 3) + O(side * w * .46, 24, 5, C.white, 3) + G(0, -h / 2, 1, 0, inner);
  K.rug = (x, y, w, h, col = C.mint, c2 = C.white) => G(x, y + h / 2, 1, 0, K.prop("rug", h, { w, map: { "#fdebc9": col, "#d4b591": shade(col, .84), "#bb9573": shade(col, .72) } }));
  K.bell = (col = C.yellow) => P("M-26,-8 C-20,-22 -24,-52 0,-54 C24,-52 20,-22 26,-8 Z", col) + O(0, -58, 5, col, 3) + P("M-7,-8 a7,7 0 0 0 14,0", col, 3);
  K.heart = (s = 1, col = C.coral) => G(0, 0, s, 0, P("M0,18 C-34,-4 -22,-30 0,-14 C22,-30 34,-4 0,18 Z", col, 3.6 / s));
  K.box = (w, h, col = C.tan) => R(-w / 2, -h, w, h, 3, col) + L(`M${-w / 2},${-h + 14} H${w / 2} M0,${-h} V${-h + 28}`, 3);
  K.sign = (w, h, t, col = C.white, size = 24, ink = INK) => rect(-w / 2, -h, w, h, 8, col) + String(t).split("|").map((s, i, all) => T(0, -h / 2 + size * .36 + (i - (all.length - 1) / 2) * size * 1.2, s, size, ink)).join("");
  K.star = (s = 1, col = C.yellow) => G(0, 0, s, 0, P("M0,-20 L6,-6 L21,-5 L10,5 L13,20 L0,12 L-13,20 L-10,5 L-21,-5 L-6,-6 Z", col, 3.4));
  K.bulb = (on) => P("M-9,0 V-12 C-26,-24 -24,-56 0,-58 C24,-56 26,-24 9,-12 V0 Z", on ? C.yellow : C.white) + R(-9, -2, 18, 14, 3, C.steel, 3) + (on ? L("M0,-72 v-14 M-34,-54 l-11,-8 M34,-54 l11,-8 M-36,-28 h-13 M36,-28 h13", 4, C.orange) : "");
  K.brain = (s = 1, col = "#f3b8b4") => G(0, 0, s, 0, P("M-52,10 C-72,0 -70,-34 -48,-38 C-44,-62 -12,-70 2,-56 C20,-70 52,-58 54,-34 C74,-26 70,4 50,8 C44,22 22,24 14,14 C0,24 -18,24 -24,14 C-34,22 -48,20 -52,10 Z", col) + L("M2,-54 C-6,-40 10,-30 0,-14 M-46,-36 c10,-2 18,4 18,14 M-24,12 c-4,-12 4,-20 14,-18 M52,-32 c-12,-2 -20,6 -16,16 M20,12 c-2,-10 6,-18 16,-14", 3));
  K.car = (col = C.sky, s = 1) => G(0, 0, s, 0, K.prop("car", 92, { map: { "#acd7e6": col, "#83adc0": shade(col, .78) } }));

  // ---------- 骑楼：照 street-shophouse 的瓦顶、山墙柱、拱形窗眉、百叶窗 ----------
  // 瓦顶。x,y = 屋檐左端；w = 屋檐宽；h = 屋顶高
  K.roof = (x, y, w, h, wall) => {
    const inset = Math.min(70, h * .8), tile = "#d99b78"; let s = P(`M${x + inset},${y - h} H${x + w - inset} L${x + w},${y - 10} H${x} Z`, tile) + R(x + inset - 4, y - h - 10, w - inset * 2 + 8, 14, 3, "#e0ab8b", 3.4);
    const n = Math.round(w / 40); for (let i = 1; i < n; i++) { const a0 = x + inset + (w - inset * 2) * i / n, b0 = x + w * i / n; s += L(`M${(a0 + (b0 - a0) * .16).toFixed(1)},${(y - h + 14).toFixed(1)} L${(a0 + (b0 - a0) * .84).toFixed(1)},${y - 22}`, 3); }
    const m = Math.round(w / 28), c = w / m; let e = `M${x},${y - 14}`; for (let i = 0; i < m; i++) e += ` q${c / 2},-12 ${c},0`; s += P(e + ` V${y - 4} H${x} Z`, "#c98a68", 3) + R(x, y - 6, w, 14, 1, C.blue, 3);
    // 两边的山墙，从屋脊斜下来
    for (const d of [-1, 1]) { const ex = d < 0 ? x : x + w, rx = d < 0 ? x + inset : x + w - inset; s += P(`M${rx - 16 * d},${y - h - 22} Q${rx},${y - h - 28} ${rx + 14 * d},${y - h - 18} L${ex + 26 * d},${y - 26} V${y + 12} H${ex - 6 * d} V${y - 22} Z`, wall) + L(`M${rx + 2 * d},${y - h - 14} L${ex + 10 * d},${y - 24}`, 2.6) + L(`M${ex - 6 * d},${y - 20} H${ex + 26 * d}`, 3); }
    return s;
  };
  // 柱子：上下有柱头柱脚。x = 中线
  K.pillar = (x, y0, y1, wall, w = 30) => R(x - w / 2, y0, w, y1 - y0, 2, wall, 3.6) + [[y0 + 4, 14], [y1 - 34, 34]].map(([y, h]) => R(x - w / 2 - 6, y, w + 12, h, 3, wall, 3.4)).join("");
  // 芭蕉：参考图里顶上被裁掉一块，补三片叶子
  K.banana = (h) => { const k = h / 413, leaf = (a, l) => G(0, 0, 1, a, P(`M0,0 C-30,${-l * .3} -27,${-l * .8} 0,${-l} C27,${-l * .8} 30,${-l * .3} 0,0 Z`, "#98ce6b", 3.4) + L(`M0,0 V${-l * .9} M0,${-l * .35} l-14,-10 M0,${-l * .55} l-14,-10 M0,${-l * .4} l14,-10 M0,${-l * .62} l13,-10`, 2.4)); return G(0, 0, 1, 0, K.prop("banana", h)) + G(0, -262 * k, k, 0, leaf(-27, 150) + leaf(27, 150) + leaf(0, 168)); };
  // 百叶窗（关着的一扇拱窗）。x = 中线，y = 底
  K.shutter = (x, y, h, col = "#9ec8e1") => G(x, y, 1, 0, L(`M${-h * .29},${-h * .8} C${-h * .29},${-h * 1.12} ${h * .29},${-h * 1.12} ${h * .29},${-h * .8}`, 3) + K.prop("shutter", h, { map: { "#9ec8e1": col } }));
  K.shophouse = (x, w, y0, y1, wall, col, n = 2) => {
    const mid = y0 + (y1 - y0) * .5; let s = R(x, y0, w, y1 - y0, 0, wall) + K.roof(x, y0, w, Math.min(70, y0 * .5), wall);
    for (let i = 0; i < n; i++) s += K.shutter(x + w * (i + .5) / n, mid - 14, mid - y0 - 46, col);
    s += L(`M${x},${mid} H${x + w} M${x},${mid + 9} H${x + w}`, 3) + L(`M${x + 18},${y1} V${mid + 70} C${x + 24},${mid + 14} ${x + w - 24},${mid + 14} ${x + w - 18},${mid + 70} V${y1}`, 3);
    const dh = y1 - mid - 44; return s + G(x + w * .5, y1, 1, 0, K.prop("sdoor", dh)) + (w > 260 ? G(x + w * .19, y1 - dh * .3, 1, 0, K.prop("bars", dh * .55)) + G(x + w * .81, y1 - dh * .3, 1, 0, K.prop("bars", dh * .55)) : "") + K.pillar(x, y0 + 8, y1, wall, 24) + K.pillar(x + w, y0 + 8, y1, wall, 24);
  };

  // ---------- 动物 ----------
  // 三花猫，和骑楼下睡觉的那只是同一只
  const catFace = (o = {}) => P("M-31,10 C-37,-6 -36,-24 -32,-36 C-31,-44 -29,-50 -25,-50 C-20,-48 -15,-42 -12,-38 C-4,-40 5,-40 12,-38 C15,-42 20,-48 25,-50 C29,-50 31,-44 32,-36 C36,-24 37,-6 31,10 C22,24 -22,24 -31,10 Z", "#fefefb") + F("M-33,-22 C-34,-36 -29,-50 -25,-49 C-20,-47 -16,-42 -12,-38 C-10,-30 -20,-18 -33,-22 Z", "#6d615c") + F("M4,-39 C10,-39 14,-41 18,-45 C23,-50 29,-50 31,-40 C34,-30 35,-22 34,-16 C22,-14 6,-22 4,-39 Z", "#ebb579") + P("M-31,10 C-37,-6 -36,-24 -32,-36 C-31,-44 -29,-50 -25,-50 C-20,-48 -15,-42 -12,-38 C-4,-40 5,-40 12,-38 C15,-42 20,-48 25,-50 C29,-50 31,-44 32,-36 C36,-24 37,-6 31,10 C22,24 -22,24 -31,10 Z", "none") + (o.sleep ? L("M-20,-4 q6,6 12,0 M8,-4 q6,6 12,0", 3) : E(-14, -6, 3.6, 4.6, INK, 0) + E(14, -6, 3.6, 4.6, INK, 0)) + L("M-7,4 q3.5,6 7,0 q3.5,6 7,0", 3) + L("M-40,-4 l-11,-3 M-40,4 l-11,2 M40,-4 l11,-3 M40,4 l11,2", 2.4) + (o.drool ? P("M12,10 q-5,10 0,14 q6,-4 0,-14 Z", C.sky, 2.4) : "") + (o.open ? E(0, 11, 5, 6, "#eb9691", 2.6) : "");
  // 猫坐着大约到 Tato 的三分之一高；要放大给 s
  K.catSit = (o = {}) => `<g transform="scale(${o.s || .68})">` + `<g class="tail">${L("M20,-8 C54,-2 58,-34 42,-48", 17)}${L("M20,-8 C54,-2 58,-34 42,-48", 10, "#ebb579")}</g>` + P("M-26,-2 C-34,-34 -24,-62 -14,-74 H14 C26,-62 36,-34 28,-2 Q14,4 0,1 Q-14,4 -26,-2 Z", "#fefefb") + F("M12,-64 C26,-54 31,-34 30,-20 C18,-22 8,-38 12,-64 Z", "#ebb579") + F("M-25,-40 C-20,-34 -20,-20 -28,-14 Z", "#6d615c") + L("M-8,0 V-20 M8,0 V-20", 3) + G(0, -92, 1, 0, catFace(o)) + "</g>";
  K.catLie = (h = 52) => K.prop("catnap", h);
  K.dog = (o = {}) => { const c = "#e6bd8c", d = "#b98256"; return `<g class="tail">${L("M44,-40 C58,-42 66,-54 60,-66", 14)}${L("M44,-40 C58,-42 66,-54 60,-66", 7, c)}</g>` + R(20, -26, 15, 27, 5, shade(c, .9), 3.6) + R(-22, -26, 15, 27, 5, shade(c, .9), 3.6) + P("M-36,-20 C-40,-52 -20,-60 6,-58 C36,-60 54,-50 50,-26 C48,-12 34,-10 6,-10 C-20,-10 -34,-8 -36,-20 Z", c) + R(32, -24, 16, 25, 6, c, 3.6) + R(-34, -24, 16, 25, 6, c, 3.6) + F("M8,-55 C24,-56 38,-52 42,-44 C30,-36 12,-40 8,-55 Z", d) + G(-34, -70, 1, 0, P("M-38,4 C-42,-24 -26,-42 0,-42 C26,-42 42,-24 38,4 C32,24 -32,24 -38,4 Z", c) + P("M-26,-37 C-44,-42 -52,-20 -46,0 C-36,2 -26,-14 -26,-37 Z M26,-37 C44,-42 52,-20 46,0 C36,2 26,-14 26,-37 Z", d) + E(-13, -8, 3.6, 4.6, INK, 0) + E(13, -8, 3.6, 4.6, INK, 0) + E(0, 1, 5.4, 3.8, INK, 0) + (o.bark ? P("M-10,8 Q0,4 10,8 Q8,20 0,20 Q-8,20 -10,8 Z", "#eb9691", 3) + L("M-56,-8 l-16,-6 M-56,4 h-18 M-54,16 l-15,7", 4) : L("M0,5 q-4,7 -10,3 M0,5 q4,7 10,3", 3))); };
  // 趴着的狗
  K.dogLie = () => { const c = "#e6bd8c", d = "#b98256"; return L("M66,-14 C84,-10 92,-18 88,-30", 14) + L("M66,-14 C84,-10 92,-18 88,-30", 7, c) + P("M-34,-4 C-34,-40 0,-50 34,-46 C70,-42 78,-22 72,-4 Q70,1 60,1 H-26 Q-34,1 -34,-4 Z", c) + F("M22,-44 C40,-48 58,-42 64,-32 C52,-24 30,-28 22,-44 Z", d) + L("M36,0 C32,-16 48,-26 60,-18", 3) + R(-66, -11, 42, 12, 6, c, 3.4) + G(-40, -26, .94, 0, P("M-38,4 C-42,-24 -26,-42 0,-42 C26,-42 42,-24 38,4 C32,24 -32,24 -38,4 Z", c) + P("M-26,-37 C-44,-42 -52,-20 -46,0 C-36,2 -26,-14 -26,-37 Z M26,-37 C44,-42 52,-20 46,0 C36,2 26,-14 26,-37 Z", d) + L("M-19,-5 q6,5 12,0 M7,-5 q6,5 12,0", 3) + E(0, 2, 5.4, 3.8, INK, 0) + L("M-6,13 q6,-5 12,0", 3)); };
  K.bird = (col = C.sky) => P("M-22,-12 C-22,-32 8,-36 16,-20 L28,-16 L15,-11 C8,2 -14,4 -22,-12 Z", col, 3.4) + P("M-22,-14 L-38,-20 L-32,-6 Z", col, 3.4) + D(7, -20, 2.8) + L("M-6,0 v8 M2,0 v8", 3);
  K.mouse = (col = C.white) => L("M22,-8 q24,4 30,-12", 4) + P("M-30,-4 C-24,-30 24,-36 26,0 H-26 Q-32,0 -30,-4 Z", col, 3.6) + O(-6, -26, 8, C.pink, 3) + D(-18, -11, 2.8) + D(-30, -4, 3, C.coral);

  window.KIT = { INK, C, shade, rect, P, R, O, E, L, F, FR, D, T, G, obj, K };
})();
