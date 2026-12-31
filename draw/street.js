// 整条街：七栋楼 + 路灯、树、行人、小猫、面包摩托车。返回画和每扇窗的位置，动和点交给 app.js。
// 坐标：高 1000，人行道从 y=840 开始，马路从 y=905 开始。
(function () {
  const { INK, C, P, R, O, E, L, F, FR, D, T, G, K } = KIT, w = WHO, RW = 240, RH = 160, GAP = 78, FH = 202, BASE = 140, Y0 = 846;
  // 要加一栋楼：这里加一行，data/a.js 的 FLOORS 里用同一个 id
  const B = [
    { id: "book", name: "图书馆", en: "All notes", wall: "#fbe3b4", trim: "#fff3d6", leaf: "#9ec8e1", roof: "column" },
    { id: "info", name: "问讯处", en: "Introduction", wall: "#fbe9c4", trim: "#fff6df", leaf: "#f0a08a", roof: "ask" },
    { id: "cog", name: "认知楼", en: "Cognitive", wall: "#b5e2cc", trim: "#d7f0e3", leaf: "#9ec8e1", roof: "brain" },
    { id: "learn", name: "学习楼", en: "Learning", wall: "#f8cdbb", trim: "#fde4d9", leaf: "#a9d8c0", roof: "bell" },
    { id: "person", name: "人格与动机楼", en: "Personality", wall: "#d9cff0", trim: "#ebe5f9", leaf: "#f4d98a", roof: "mask" },
    { id: "sense", name: "感觉楼", en: "Perception", wall: "#bfe0f3", trim: "#dff0f9", leaf: "#f3b08c", roof: "eye" },
    { id: "bio", name: "生物心理楼", en: "Biopsychology", wall: "#f7d0d6", trim: "#fce6e9", leaf: "#a9d8c0", roof: "neuron" },
  ];
  const GREEN = "#98cf7a", bush = (x, k = 1, c = GREEN) => G(x, Y0, k, 0, P("M-92,0 C-116,-22 -98,-60 -66,-56 C-66,-92 -14,-104 4,-76 C28,-98 76,-82 72,-50 C104,-50 112,-16 92,0 Z", c) + L("M-40,-52 q10,-14 26,-8 M22,-60 q14,-10 26,2 M-66,-26 q8,-8 16,-4", 3));
  const lampPost = (x, i) => `<g class="life" data-k="lamp" data-n="${i}" tabindex="0" role="button" aria-label="路灯：开灯或关灯" transform="translate(${x} ${Y0 + 8})"><g class="night">${F("M-14,-300 H14 L92,0 H-92 Z", "#f4d35e", { opacity: .42 })}</g><g class="hop">${E(0, 0, 22, 7, C.black) + R(-9, -26, 18, 26, 4, "#6d625e", 3.4) + R(-4.5, -290, 9, 268, 3, "#6d625e", 3.2) + P("M-26,-292 H26 L16,-338 H-16 Z", "#fff6c9") + `<g class="night">${P("M-26,-292 H26 L16,-338 H-16 Z", C.yellow)}</g>` + P("M-22,-338 Q0,-362 22,-338 Z", C.black)}</g></g>`;
  // 每栋楼屋顶上的标志，坐在瓦面前面
  const roofs = {
    ask: () => O(0, -50, 44, C.navy) + T(0, -30, "?", 62, "#fff").replace(/stroke="#fffdf6"[^>]*?paint-order="stroke"/, 'stroke="none"'),
    brain: (W) => G(0, -44, 1.15, 0, K.brain(), "beat slow") + G(120, 0, 1, 0, L("M0,0 V-76", 6) + G(0, -76, 1, 0, L("M-30,-10 Q0,20 30,-10", 6) + O(0, -12, 6, C.coral, 3))),
    bell: () => R(-52, -8, 104, 14, 3, C.white) + L("M-40,-8 V-92 M40,-8 V-92", 8) + P("M-58,-88 L0,-128 L58,-88 Z", C.red) + G(0, -16, .95, 0, K.bell(), "pendulum"),
    mask: (W) => [[-62, "happy", C.yellow], [62, "sad", C.sky]].map(([x, m, c]) => G(x, -26, 1, x / 10, P("M-46,-84 Q0,-100 46,-84 Q50,-24 0,0 Q-50,-24 -46,-84 Z", c) + L(m === "happy" ? "M-26,-58 q9,-12 18,0 M8,-58 q9,-12 18,0 M-20,-34 q20,22 40,0" : "M-26,-62 q9,10 18,0 M8,-62 q9,10 18,0 M-18,-22 q18,-18 36,0", 5))).join(""),
    eye: (W) => P("M-120,-78 Q0,-168 120,-78 Q0,12 -120,-78 Z", C.white) + O(0, -78, 40, C.navy) + `<g class="look">${O(0, -78, 18, INK) + D(8, -88, 7, "#fff")}</g>` + G(180, 0, 1, 0, L("M0,0 V-34", 6) + P("M-20,-40 C-30,-90 34,-96 32,-52 C30,-28 6,-30 4,-10 C-6,-4 -14,-14 -10,-24", C.pink)),
    neuron: (W) => G(-70, -56, 1, 0, L("M0,0 L-52,-34 M0,0 L-60,8 M0,0 L-30,-54 M-52,-34 l-20,-4 M-52,-34 l-6,-18 M24,0 H190 M190,0 l24,-20 M190,0 l26,4 M190,0 l18,24", 9) + O(0, 0, 32, C.yellow) + O(0, 0, 12, C.coral, 3) + [58, 104, 150].map((x) => R(x - 18, -10, 36, 20, 9, C.white, 3)).join("") + G(40, 0, 1, 0, D(0, 0, 7, C.red), "zip")),
    column: () => G(0, -20, 1, 0, P("M0,-6 Q-26,-24 -52,-10 V-48 Q-26,-60 0,-42 Q26,-60 52,-48 V-10 Q26,-24 0,-6 Z", C.white) + L("M0,-42 V-8", 3)),
  };
  const night = (d) => `<g class="night"><path d="${d}" fill="#2c3560" fill-opacity=".42" stroke="none"/></g>`;
  // 打开的百叶窗扇
  const leaf = (x, y, c) => R(x, y, 28, RH, 2, c, 3) + [0, 1].map((k) => R(x + 6, y + 8 + k * 78, 16, 66, 1, "none", 2.2) + L(`M${x + 8},${y + 19 + k * 78} h12 m-12,11 h12 m-12,11 h12 m-12,11 h12`, 2.2)).join("");
  function building(b, x, floors) {
    const book = b.id === "book", cols = Math.max(...floors.map((f) => f.rooms.length), 0) || 2, W = cols * (RW + GAP) + 44, H = BASE + floors.length * FH + (book ? 250 : 0), top = Y0 - H, wins = [], tags = [], cx = x + W / 2; let s = "", win = "";
    s += R(x, top, W, H, 0, b.wall) + K.roof(x - 4, top + 4, W + 8, 74, b.trim) + night(`M${x - 6},${top + 4} L${x + 50},${top - 72} H${x + W - 50} L${x + W + 6},${top + 4} V${Y0} H${x - 6} Z`);
    s += G(cx, top - 22, .86, 0, roofs[b.roof](W));
    [...floors].reverse().forEach((f, i) => {
      const y = top + i * FH + 32, x0 = x + 22 + GAP / 2; tags.push({ floor: f, x: cx, y: y - 4 });
      s += R(x + 8, y + RH + 9, W - 16, 9, 1, b.trim, 3);
      for (let k = 0; k < cols; k++) {
        const r = f.rooms[k], wx = x0 + k * (RW + GAP), mx = wx + RW / 2;
        if (!r) { s += [-1, 1].map((d) => K.shutter(mx + d * 58, y + RH, RH + 6, b.leaf)).join("") + G(mx, y + RH + 8, .62, 0, K.prop("pot", 130)); continue; }
        s += P(`M${wx - 9},${y} C${wx + 20},${y - 27} ${wx + RW - 20},${y - 27} ${wx + RW + 9},${y} Z`, b.trim, 3) + L(`M${mx - 60},${y - 16} V${y - 4} M${mx},${y - 20} V${y - 4} M${mx + 60},${y - 16} V${y - 4}`, 2.6) + leaf(wx - 36, y, b.leaf) + leaf(wx + RW + 8, y, b.leaf) + R(wx - 7, y - 7, RW + 14, RH + 14, 3, "#e0b98d", 3.2);
        s += `<image href="${thumb(r)}" x="${wx}" y="${y}" width="${RW}" height="${RH}" preserveAspectRatio="xMidYMid slice"/>` + `<rect class="shade" data-room="${r.floor}/${r.id}" x="${wx}" y="${y}" width="${RW}" height="${RH}" stroke="none"/>` + FR(wx, y, RW, RH, 0, "none", { stroke: INK, "stroke-width": 3 }); wins.push({ room: r, x: wx, y, w: RW, h: RH });
      }
    });
    const by = Y0 - BASE, sx = x + 34, arch = (a, z, h) => L(`M${a},${Y0} V${Y0 - h + 46} C${a + 4},${Y0 - h + 6} ${a + 40},${Y0 - h} ${a + 80},${Y0 - h} H${z - 80} C${z - 40},${Y0 - h} ${z - 4},${Y0 - h + 6} ${z},${Y0 - h + 46} V${Y0}`, 3);
    const grille = (gx) => G(gx, Y0 - 22, 1, 0, K.prop("bars", 62)) + G(gx, Y0 - 90, 1, 0, K.prop("vent", 20));
    let door;
    if (book) {
      const n = 4, g = (W - 60) / n; s += [0, 1, 2, 3].map((i) => K.shutter(x + 30 + g * (i + .5), by - 30, 196, b.leaf)).join("") + R(x + 8, by - 14, W - 16, 10, 1, b.trim, 3) + arch(x + 26, x + W - 26, 122);
      s += [cx - 220, cx - 130, cx + 130, cx + 220].map(grille).join("") + G(cx, Y0, 1, 0, K.prop("sdoor", 116)) + R(cx - 110, by - 34, 220, 48, 6, C.white) + T(cx, by, b.name, 32); door = { x: cx - 40, y: Y0 - 118, w: 80, h: 118 };
    } else {
      const sw = b.name.length * 32 + 48, q = sx + 98; s += R(x + 8, by, W - 16, 10, 1, b.trim, 3) + arch(x + 26, x + W - 26, 124) + G(sx + 42, Y0, 1, 0, K.prop("sdoor", 106)) + R(q, Y0 - 104, sw, 48, 6, C.white) + T(q + sw / 2, Y0 - 69, b.name, 30) + T(q + sw / 2, Y0 - 30, b.en, 18);
      for (let gx = q + sw + 62; gx < x + W - 62; gx += 92) s += grille(gx);
      door = { x: sx + 6, y: Y0 - 108, w: 72, h: 108 };
    }
    // 两边的山墙柱，每层一道柱头
    s += [x, x + W].map((px) => R(px - 15, top + 8, 30, H - 8, 1, b.trim, 3.4) + [...floors.map((_, i) => top + (i + 1) * FH + 2), ...(book ? [by - 16] : [])].map((y) => R(px - 21, y, 42, 14, 2, b.trim, 3.2)).join("") + R(px - 21, top + 8, 42, 14, 2, b.trim, 3.2) + R(px - 21, Y0 - 34, 42, 34, 2, b.trim, 3.2)).join("");
    return { s, W, top, wins, tags, door };
  }
  const thumb = (r) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="504" height="336" viewBox="0 0 1200 800" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round" font-family="PingFang SC, sans-serif"><style>.f:not([data-i="0"]){display:none}</style>${ART[r.floor + "/" + r.id]()}</svg>`);
  // 零食摩托车（朝右画）：Human101 街上那台伟士牌，后座绑一箱零食
  const bike = () => G(0, 0, 1, 0, K.prop("vespa", 168)) + w("npc", -34, -96, 158, { pose: "sit", look: .7, r: 64, mood: "happy", hat: w.cap(C.yellow) }) + R(-172, -118, 82, 62, 5, C.tan) + L("M-172,-92 H-90", 3) + L("M-166,-118 V-196 M-96,-118 V-196", 6) + L("M-176,-196 H-86", 6) + [[-150, "snack2"], [-112, "snack3"]].map(([x, n]) => G(x, -124, 1, 0, K.prop(n, 68))).join("") + G(-150, -58, 1, 0, K.prop("tin2", 40)) + G(-112, -58, 1, 0, K.prop("tin3", 40));
  const two = (f) => `<g class="d r">${f(1)}</g><g class="d l">${f(-1)}</g>`;

  window.STREET = function (floorsOf) {
    const out = { H: 1000, wins: [], tags: [], buildings: [], doors: [] }; let x = 560, s = "", front = "";
    s += `<rect class="walk-way" x="-20" y="${Y0}" width="20000" height="62" stroke="none"/>` + L(`M-20,${Y0} H20000`, 3.4);
    const lamps = [452], gap = 270; s += bush(20, 1.25) + bush(330, .8, "#aedb8c") + G(180, Y0 + 4, 1, 0, K.prop("cottage", 236)) + G(384, Y0 + 24, 1, 0, K.prop("mailbox", 112));
    for (const b of B) {
      const r = building(b, x, floorsOf(b.id)); s += r.s; out.wins.push(...r.wins); out.tags.push(...r.tags); out.doors.push({ b, ...r.door }); out.buildings.push({ ...b, x, w: r.W, top: r.top });
      const gx = x + r.W + gap / 2; if (b !== B.at(-1)) { const n = out.buildings.length; lamps.push(gx + 74); s = bush(gx - 20, 1.25 + (n % 3) * .12, n % 2 ? GREEN : "#aedb8c") + s + G(gx - 34, Y0 + 14, 1, 0, n % 2 ? K.banana(250) : K.banana(210) + G(64, 0, 1, 0, K.prop("pots", 58))); } x += r.W + gap;
    }
    out.home = { x: 38, y: Y0 - 232, w: 284, h: 236 }; // 小屋 = 回个人网站的门
    const W = (out.W = x + 160), ids = ["info", "cog", "learn", "person", "sense", "bio", "book"], at = (i) => out.buildings.find((b) => b.id === ids[i]); // 按名字找，中间加楼也不会乱
    s += `<rect class="road" x="-20" y="908" width="20000" height="100" stroke="none"/>` + L("M-20,906 H20000 M-20,917 H20000", 3) + Array.from({ length: Math.ceil(W / 210) }, (_, i) => L(`M${60 + i * 210},${Y0 + 4} l-22,56`, 2.4, INK, { opacity: .28 }) + FR(30 + i * 210, 960, 84, 7, 3, "#fffdf6")).join("");
    // 店门口摆的东西
    const put = (i, dx, y, n, q) => { s += G(at(i).x + (dx < 0 ? at(i).w + dx : dx), y, 1, 0, K.prop(n, q)); };
    put(0, -130, 866, "aboard", 96); put(1, 470, 862, "pot", 70); put(1, -110, 866, "vespa", 104); put(2, 420, 864, "gum", 186); put(2, 520, 868, "crate", 62); put(3, 560, 864, "pots", 58); put(3, -120, 866, "aboard", 96); put(4, 420, 864, "pot", 74); put(5, 470, 864, "crate", 62); put(6, 90, 862, "pot", 76); put(6, -200, 862, "pot", 76);
    const life = (k, lx, y, label, inner) => `<g class="life" data-k="${k}" tabindex="0" role="button" aria-label="${label}" transform="translate(${lx} ${y})"><g class="hop">${inner}</g></g>`;
    const swap = (...f) => f.map((q, i) => `<g class="f" data-i="${i}">${q}</g>`).join("");
    front += lamps.map(lampPost).join("");
    front += life("tato", 296, 896, "Tato", swap(w("tato", 0, 0, 170, { mood: "happy", r: 140, look: .4 }), w("tato", 0, 0, 170, { mood: "happy", l: 140, r: 140 })));
    front += life("cat", at(0).x + at(0).w - 40, 890, "小猫", swap(K.catSit({ s: .54 }), K.catLie(42), K.catSit({ s: .54, open: 1 })));
    front += life("bench", at(1).x + 640, 888, "长椅上的 Tofu", R(-98, -106, 14, 60, 3, C.wood) + R(84, -106, 14, 60, 3, C.wood) + R(-124, -108, 248, 18, 4, C.tan) + R(-124, -80, 248, 16, 4, C.tan) + K.table(256, 50) + swap(w("tofu", 30, -50, 150, { pose: "sit", mood: "chew", l: 40, r: 40 }), w("tofu", 30, -50, 150, { pose: "sit", mood: "happy", l: 40, r: 130 })) + G(-60, -52, .8, 0, K.cup(C.coral)));
    front += life("post", at(2).x + 760, 890, "邮筒", R(-32, -10, 64, 10, 3, C.dark) + R(-26, -108, 52, 100, 5, C.red) + P("M-32,-106 Q-30,-136 0,-136 Q30,-136 32,-106 Z", C.red) + R(-17, -90, 34, 8, 3, INK, 2) + R(-15, -66, 30, 26, 3, C.white, 3) + swap("", G(0, -88, 1, 0, R(-20, -16, 40, 26, 2, C.white, 3) + L("M-18,-14 L0,2 L18,-14", 3))));
    front += life("moss", at(3).x + 760, 892, "Moss", swap(w("moss", 0, 0, 96, { mood: "ok", look: -1 }), w("moss", 0, 0, 96, { mood: "happy", l: 130, r: 130 }), w("moss", 0, 0, 96, { mood: "angry" })));
    front += life("bus", at(4).x + 800, 890, "公车站", R(-4.5, -210, 9, 210, 2, "#6d625e", 3) + E(0, 0, 24, 7, "#6d625e", 3) + R(-44, -250, 88, 56, 8, C.navy) + T(0, -213, "BUS", 28, "#fff") + R(-30, -176, 60, 74, 4, C.white, 3) + L("M-20,-156 h40 M-20,-140 h30 M-20,-124 h36", 3) + swap("", G(4, -262, 1, 0, K.bubble(150, 46, T(0, -14, "还有 3 分钟", 22)))));
    front += life("cat2", at(5).x + 560, 890, "另一只小猫", swap(K.catLie(42), K.catSit({ s: .54 })));
    front += life("book", at(6).x + at(6).w - 30, 892, "看书的人", swap(w("npc", 0, 0, 160, { mood: "ok", l: 70, r: 70, hat: w.bun(C.dark) }) + G(0, -44, .9, 0, P("M0,0 Q-18,-10 -36,-2 V-32 Q-18,-40 0,-28 Q18,-40 36,-32 V-2 Q18,-10 0,0 Z", C.coral)), w("npc", 0, 0, 160, { mood: "happy", l: 70, r: 130, hat: w.bun(C.dark) })));
    // 走来走去的人：位置由 app.js 每一帧更新
    const walkers = [
      ["granny", 1300, 898, 34, "散步的婆婆和狗", (d) => w("npc", 0, 0, 150, { pose: "walk", look: d, hat: w.bun(), wear: w.scarf(C.lilac), r: d > 0 ? 70 : 10, l: d < 0 ? 70 : 10 }) + G(d * 108, 0, .62, 0, `<g transform="scale(${-d} 1)">${K.dog()}</g>`) + L(`M${d * 44},-46 Q${d * 76},-22 ${d * 112},-32`, 3)],
      ["office", 2080, 886, 78, "赶时间的人", (d) => w("npc", 0, 0, 160, { pose: "walk", look: d, wear: w.tie(C.coral), hat: w.hair(C.dark) }) + G(d * 44, -8, 1, 0, R(-20, -30, 40, 30, 4, C.dark))],
      ["kid", 3700, 900, 60, "拿气球的小孩", (d) => w("npc", 0, 0, 112, { pose: "walk", look: d, mood: "happy", r: 130, hat: w.cap(C.sky) }) + L("M44,-66 Q56,-120 48,-164", 3) + G(48, -196, 1, 0, E(0, 0, 26, 32, C.coral), "float")],
      ["stroll", 5000, 896, 46, "逛街的人", (d) => w("npc", 0, 0, 152, { pose: "walk", look: d, mood: "happy", hat: w.hair("#c9824f") }) + G(d * 44, -14, 1, 0, R(-15, -28, 30, 32, 3, C.yellow, 3) + L("M-7,-28 q7,-14 14,0", 3))],
      ["npc", 5900, 888, 52, "喝奶茶的人", (d) => w("npc", 0, 0, 156, { pose: "walk", look: d, l: 80, wear: w.scarf(C.mint) }) + G(-52, -56, .7, 0, K.cup(C.tan))],
    ];
    front += walkers.map(([k, wx, y, v, label, f]) => `<g class="life walker" data-k="${k}" data-x="${wx}" data-y="${y}" data-v="${v}" tabindex="0" role="button" aria-label="${label}" transform="translate(${wx} ${y})"><g class="hop">${two(f)}</g></g>`).join("");
    front += `<g class="life" id="bike" data-k="bike" tabindex="-1" role="button" aria-label="零食摩托车" transform="translate(-900 984)"><g class="hop"><g class="flipper">${bike()}</g></g></g>`;
    const bird = (bx, by) => `<g class="life bird" data-k="bird" tabindex="0" role="button" aria-label="小鸟" transform="translate(${bx} ${by})"><g class="hop">${K.bird()}</g></g>`;
    s += L(`M${at(0).x + at(0).w - 60},${at(0).top + 20} Q${at(1).x - 130},${at(0).top + 110} ${at(1).x},${at(0).top + 40}`, 3); front += bird(at(1).x - 130, at(0).top + 78) + bird(at(2).x + 150, at(2).top - 76) + bird(at(4).x + 150, at(4).top - 76);
    out.svg = `<svg class="ground" viewBox="0 0 ${W} 1000" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round" font-family="PingFang SC, sans-serif">${s}${front}</svg>`;
    // 远处：大朵的云和一排矮山，走得比较慢
    const far = Math.ceil(W * .45 + 2600); let c = "", m = "";
    for (let q = 60, i = 0; q < far; q += 520 + (i * 137) % 260, i++) c += G(q, 640 - (i * 83) % 190, 1, 0, K.cloud(3 + (i % 3) * .7));
    for (let q = -60, i = 0; q < far; q += 430, i++) m += P(`M${q - 60},860 Q${q + 180},${640 + (i * 61) % 90} ${q + 560},860 Z`, i % 2 ? "#b9dfa0" : "#a6d58c", 3.4);
    out.far = `<svg viewBox="0 0 ${far} 1000" style="aspect-ratio:${far}/1000" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round"><g class="far-cloud">${c}</g><g class="far-hill">${m}</g></svg>`;
    out.cloud = `<svg viewBox="-155 -80 310 145" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${K.cloud()}</svg>`;
    out.sun = `<svg viewBox="-160 -80 290 190" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round"><circle class="disc" cx="30" cy="0" r="38" stroke-width="3.4"/>${`<g class="ray">${[-90, -55, -20, 15, 50, -125, -160].map((a) => G(30, 0, 1, a, L("M52,0 H64", 3.4))).join("")}</g>`}<g class="puff">${G(-14, 46, .9, 0, K.cloud())}</g></svg>`;
    return out;
  };
})();
