// 卡片里的小玩意。每个都是 name(box, k)：往 box 里放东西；k 给定时器（关掉卡片自动停）、换画面、音效。
// 规则：小玩意里不可以出现学名（学名要点「这叫什么」才看到）。
(function () {
  const { C, INK, P, R, O, E, L, F, FR, D, T, G, K } = KIT, w = WHO;
  const h = (tag, props, ...kids) => { const e = document.createElement(tag); for (const [a, v] of Object.entries(props || {})) a.startsWith("on") ? e.addEventListener(a.slice(2), v) : a === "html" ? (e.innerHTML = v) : a === "class" ? (e.className = v) : v === false || v == null ? 0 : e.setAttribute(a, v === true ? "" : v); e.append(...kids.flat().filter((x) => x != null)); return e; };
  const btn = (t, on, cls = "") => h("button", { type: "button", class: "chip " + cls, onclick: on }, t);
  const row = (...k) => h("div", { class: "row" }, ...k);
  const say = (t = "") => h("p", { class: "status", "aria-live": "polite" }, t);
  const pic = (vb, inner = "", cls = "") => { const d = h("div", { class: "pic " + cls }); d.set = (s) => (d.innerHTML = `<svg viewBox="${vb}" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round" font-family="PingFang SC, sans-serif">${s}</svg>`); d.set(inner); return d; };
  const slide = (label, min, max, val, on, step = 1) => { const i = h("input", { type: "range", min, max, step, value: val, "aria-label": label, oninput: () => on(+i.value) }); const l = h("label", { class: "slide" }, h("span", {}, label), i); l.input = i; return l; };
  const pickOne = (names, on, first = 0) => { const bs = names.map((n, i) => btn(n, () => { bs.forEach((b, j) => b.setAttribute("aria-pressed", i === j)); on(i); })); bs.forEach((b, j) => b.setAttribute("aria-pressed", first === j)); return row(...bs); };
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rnd = (n) => Math.random() * n | 0, tone = (f, d, o) => SOUND.tone(f, d, o);

  window.PLAY = {
  melody(box, k) {
    const N = [262, 262, 392, 392, 440, 440, 392], dots = (on) => pc.set(L("M10,60 H310", 3, C.grey) + N.map((f, i) => O(28 + i * 44, 110 - (f - 262) * .4, 13, on === i || on === "all" ? C.coral : C.white)).join("")), pc = pic("0 0 320 130"), s = say();
    const run = (order, gap, end) => { k.stop(); order.forEach((n, i) => k.later(() => { dots(n); tone(N[n], gap > 500 ? .5 : .34, { vol: .09, type: "triangle" }); }, i * gap)); k.later(() => { dots(gap > 500 ? -1 : "all"); s.textContent = end; }, order.length * gap); };
    dots(-1); box.append(pc, row(btn("一个一个听", () => run([4, 0, 6, 2, 1, 5, 3], 850, "七个音。听不出是什么。")), btn("连起来听", () => run([0, 1, 2, 3, 4, 5, 6], 330, "同样七个音。现在是一首歌。"))), s);
  },
  flash(box, k) {
    const s = say("三行字母，只闪一下。"), pc = pic("0 0 320 150"), inp = h("input", { type: "text", maxlength: 12, autocomplete: "off", autocapitalize: "characters", "aria-label": "写下你看到的字母", placeholder: "写下来", hidden: true }), ok = btn("写好了", () => check(), "main"); ok.hidden = true; let g = [], one = -1;
    const draw = (show, arrow) => pc.set(FR(0, 0, 320, 150, 12, "#4f7060") + (show ? g.map((c, i) => T(65 + (i % 4) * 62, 46 + (i / 4 | 0) * 44, c, 32, "#fff")).join("") : "") + (arrow >= 0 ? G(24, 35 + arrow * 44, 1, 0, P("M-10,-10 L10,0 L-10,10 Z", C.yellow, 0)) : ""));
    const go = (part) => { k.stop(); g = shuffle([..."BCDFGHJKLMNPRSTVXZ"]).slice(0, 12); one = part ? rnd(3) : -1; draw(false); s.textContent = "看好……"; inp.hidden = ok.hidden = true; k.later(() => draw(true), 900); k.later(() => { draw(false, one); s.textContent = part ? "只写箭头指的那一行（4 个）。" : "全部写下来（12 个）。"; inp.value = ""; inp.hidden = ok.hidden = false; inp.focus({ preventScroll: true }); }, 1150); };
    const check = () => { const want = one < 0 ? g : g.slice(one * 4, one * 4 + 4), n = new Set([...inp.value.toUpperCase()].filter((c) => want.includes(c))).size; draw(true, one); inp.hidden = ok.hidden = true; s.textContent = one < 0 ? `12 个里对了 ${n} 个。多数人是 4 个左右。` : `4 个里对了 ${n} 个。你事先不知道会叫哪一行，所以整张其实都看到了，只是走得很快。`; };
    draw(false); box.append(pc, row(btn("闪一下，全部写", () => go(0)), btn("闪一下，只写一行", () => go(1))), row(inp, ok), s);
  },
  digits(box, k) {
    let n = 4, seq = [], got = []; const big = h("div", { class: "big" }, "—"), s = say("数字一个一个出现，完了照样点出来。"), pad = row(...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => btn(d, () => hit(d), "num"))); pad.hidden = true;
    const go = () => { k.stop(); start.hidden = true; pad.hidden = true; seq = Array.from({ length: n }, () => 1 + rnd(9)); got = []; s.textContent = `${n} 个数字`; seq.forEach((d, i) => { k.later(() => { big.textContent = d; tone(500 + d * 20, .12); }, 500 + i * 800); k.later(() => (big.textContent = " "), 1150 + i * 800); }); k.later(() => { pad.hidden = false; big.textContent = "?"; }, 600 + n * 800); };
    const hit = (d) => { got.push(d); big.textContent = got.join(" "); if (got.length < n) return; pad.hidden = true; start.hidden = false; const ok = got.join() === seq.join(); SOUND.play(ok ? "find" : "no"); if (ok) { n++; s.textContent = `对了。再来 ${n} 个。`; start.textContent = `来 ${n} 个`; } else { s.textContent = `正确是 ${seq.join(" ")}。你稳稳记得 ${n - 1} 个。多数人停在 5 到 9 个。`; n = 4; start.textContent = "重来"; } };
    const start = btn("开始", go, "main"); box.append(big, row(start), pad, s);
  },
  curve(box) {
    const A = [["刚背完", 100], ["20 分钟", 58], ["1 小时", 44], ["9 小时", 36], ["1 天", 34], ["2 天", 28], ["6 天", 25], ["31 天", 21]], X = (i) => 30 + i * 38, Y = (v) => 130 - v * 1.1, pc = pic("0 0 320 150"), s = say();
    const go = (i) => { pc.set(L("M20,10 V132 H310", 3) + L("M" + A.map((a, j) => `${X(j)},${Y(a[1])}`).join(" L"), 4, C.grey) + L("M" + A.slice(0, i + 1).map((a, j) => `${X(j)},${Y(a[1])}`).join(" L"), 5, C.coral) + O(X(i), Y(A[i][1]), 8, C.yellow)); s.textContent = `${A[i][0]}：还剩 ${A[i][1]}%`; };
    go(0); box.append(pc, slide("时间过去", 0, 7, 0, go), s);
  },
  serial(box, k) {
    const ALL = ["鸡蛋", "面包", "酱油", "电池", "苹果", "牙膏", "白糖", "纸巾", "牛奶", "辣椒", "饼干", "洋葱", "蜡烛", "茶叶", "豆腐", "肥皂"], big = h("div", { class: "big" }, "—"), s = say("十样东西，一样一样念。念完再点你记得的。"), pad = row(), pc = pic("0 0 320 80"); pad.hidden = pc.hidden = true; let list, got;
    const go = () => { k.stop(); pad.hidden = pc.hidden = start.hidden = true; list = shuffle(ALL).slice(0, 10); got = new Set(); list.forEach((t, i) => { k.later(() => (big.textContent = t), 400 + i * 1000); k.later(() => (big.textContent = " "), 1250 + i * 1000); }); k.later(() => { big.textContent = "买了什么？"; pad.replaceChildren(...shuffle(ALL).map((t) => { const b = btn(t, () => { got.has(t) ? got.delete(t) : got.add(t); b.setAttribute("aria-pressed", got.has(t)); }); return b; }), btn("就这些", end, "main")); pad.hidden = false; }, 10600); };
    const end = () => { pad.hidden = true; pc.hidden = start.hidden = false; start.textContent = "再来一次"; big.textContent = `记得 ${list.filter((t) => got.has(t)).length} 样`; pc.set(list.map((t, i) => R(8 + i * 31, 6, 26, 44, 5, got.has(t) ? C.mint : C.white, 3) + T(21 + i * 31, 70, i + 1, 14)).join("")); s.textContent = "绿色是记得的。看看空的是不是都在中间。"; };
    const start = btn("开始念", go, "main"); box.append(big, pc, row(start), pad, s);
  },
  keys(box) {
    let good, n; const pc = pic("0 0 320 90"), s = say(), bs = h("div", { class: "row" });
    const go = () => { good = rnd(8); n = 0; s.textContent = "点一把试试。"; pc.set(R(120, 4, 80, 84, 5, C.wood) + O(180, 48, 6, C.yellow)); bs.replaceChildren(...Array.from({ length: 8 }, (_, i) => { const b = h("button", { type: "button", class: "chip key", "aria-label": `第 ${i + 1} 把钥匙`, html: `<svg viewBox="0 0 30 60" width="26" height="52" stroke="${INK}">${L("M15,20 V54 M15,40 h9 M15,52 h9", 5, [C.coral, C.yellow, C.mint, C.navy, C.lilac, C.orange, C.leaf, C.steel][i])}${O(15, 12, 9, [C.coral, C.yellow, C.mint, C.navy, C.lilac, C.orange, C.leaf, C.steel][i], 3)}</svg>`, onclick: () => { n++; if (i === good) { SOUND.play("find"); pc.set(FR(120, 4, 80, 84, 5, C.yellow) + R(120, 4, 80, 84, 5) + P("M120,4 L150,16 V88 L120,88 Z", C.wood)); s.textContent = `开了。试了 ${n} 把。不用想，只要一直试。`; bs.replaceChildren(btn("换一扇门", go)); } else { SOUND.play("no"); b.disabled = true; s.textContent = "不是这把。"; } } }); return b; })); };
    go(); box.append(pc, bs, s);
  },
  ninedots(box, k) {
    const X = (i) => 30 + i * 60, all = [1, 2, 3].flatMap((y) => [1, 2, 3].map((x) => [x, y])); let pts = []; const s = say("点一个点开始，再点下一个点，会连成线。最多四条。"), pc = pic("0 0 300 300", "", "square");
    const hit = (p) => pts.some((a, i) => { if (!i) return false; const b = pts[i - 1], d = [a[0] - b[0], a[1] - b[1]], q = [p[0] - b[0], p[1] - b[1]], len = d[0] ** 2 + d[1] ** 2; if (!len) return false; const t = (q[0] * d[0] + q[1] * d[1]) / len; return t >= 0 && t <= 1 && Math.abs(q[0] * d[1] - q[1] * d[0]) < .01; });
    const draw = () => { pc.set(FR(0, 0, 300, 300, 12, C.white) + (pts.length > 1 ? L("M" + pts.map((p) => X(p[0]) + "," + X(p[1])).join(" L"), 6, C.coral) : "") + Array.from({ length: 25 }, (_, i) => [i % 5, i / 5 | 0]).map(([x, y]) => { const dot = x > 0 && x < 4 && y > 0 && y < 4; return `<g data-p="${x},${y}">${FR(X(x) - 28, X(y) - 28, 56, 56, 0, "transparent")}${dot ? D(X(x), X(y), 11, hit([x, y]) ? C.coral : INK) : D(X(x), X(y), 3, C.grey)}</g>`; }).join("") + (pts.length ? O(X(pts.at(-1)[0]), X(pts.at(-1)[1]), 17, "none", 3, { stroke: C.coral }) : "")); };
    const add = (p) => { if (pts.length > 4) return; pts.push(p); SOUND.play("tap"); draw(); const left = all.filter((q) => !hit(q)).length, used = pts.length - 1; s.textContent = used && !left ? `连完了，用了 ${used} 条线。` : used === 4 ? `四条用完，还差 ${left} 个。外面那些浅色小点也可以用。` : `还有 ${4 - used} 条线。`; if (used && !left) SOUND.play("done"); };
    pc.addEventListener("click", (e) => { const g = e.target.closest("[data-p]"); if (g) add(g.dataset.p.split(",").map(Number)); });
    draw(); box.append(pc, row(btn("重来", () => { k.stop(); pts = []; draw(); s.textContent = "再试一次。"; }), btn("看答案", () => { k.stop(); pts = []; draw(); [[1, 1], [4, 1], [1, 4], [1, 1], [3, 3]].forEach((p, i) => k.later(() => add(p), i * 600)); })), s);
  },
  brick(box, k) {
    let left = 0; const list = [], s = say("三十秒，写越多越好。怪的也算。"), out = row(), inp = h("input", { type: "text", maxlength: 20, placeholder: "一块砖可以……", "aria-label": "一块砖可以拿来做什么" });
    const add = () => { const t = inp.value.trim(); if (!t || list.includes(t)) return; if (!left && !list.length) { left = 30; k.every(() => { if (left <= 0) return; left--; s.textContent = left ? `还有 ${left} 秒，${list.length} 个` : `时间到，${list.length} 个。盖东西的不多算，不像砖的才难想到。`; }, 1000); } list.push(t); SOUND.play("pop"); out.append(h("span", { class: "tagx" }, t)); inp.value = ""; };
    box.append(h("form", { class: "row", onsubmit: (e) => { e.preventDefault(); add(); } }, inp, h("button", { class: "chip main" }, "加")), out, s);
  },
  rotate(box) {
    const S = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [3, 2]], shape = (x, a, m, c) => G(x, 75, 1, a, G(0, 0, 1, 0, S.map(([p, q]) => R((m ? -1 : 1) * (p - 1.5) * 24 - 12, (q - 1) * 24 - 12, 24, 24, 2, c, 3)).join(""))); let a, m, t0, log = []; const pc = pic("0 0 320 150"), s = say(), pl = pic("0 0 320 90"); pl.hidden = true;
    const next = () => { a = [0, 40, 80, 120, 160][rnd(5)] * (rnd(2) ? 1 : -1); m = rnd(2); pc.set(shape(80, 0, 0, C.sky) + shape(240, a, m, C.yellow)); t0 = performance.now(); };
    const ans = (same) => { const ms = performance.now() - t0, ok = same !== !!m; SOUND.play(ok ? "tap" : "no"); if (ok) log.push([Math.abs(a), ms]); s.textContent = `${ok ? "对" : "不对"}。${(ms / 1000).toFixed(1)} 秒，要转 ${Math.abs(a)} 度。`; if (log.length > 2) { const top = Math.max(...log.map((x) => x[1])); pl.hidden = false; pl.set(L("M24,6 V70 H310", 3) + log.map(([d, t]) => D(34 + d * 1.6, 66 - t / top * 54, 5, C.coral)).join("") + T(166, 87, "转得越多 → 想得越久？", 13)); } next(); };
    next(); box.append(pc, row(btn("同一个", () => ans(true)), btn("是镜子里的", () => ans(false))), s, pl);
  },
  phoneme(box) {
    const W = { b: ["bat", "蝙蝠"], p: ["pat", "轻轻拍"], c: ["cat", "猫"], h: ["hat", "帽子"], m: ["mat", "垫子"], r: ["rat", "老鼠"] }, big = h("div", { class: "big" }), s = say();
    const go = (i) => { const [x, t] = W[Object.keys(W)[i]]; big.innerHTML = `<b>${x[0]}</b>at`; s.textContent = `${x}：${t}`; if (SOUND.fx && window.speechSynthesis) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(x); u.lang = "en-US"; u.rate = .8; speechSynthesis.speak(u); } };
    big.innerHTML = "<b>b</b>at"; s.textContent = "换掉第一个音。"; box.append(big, pickOne(Object.keys(W), go), s);
  },
  scale(box) {
    let m = 0, hits = []; const pc = pic("0 0 320 140"), s = say("真实体重是 60 公斤。多称几次。"), draw = () => pc.set([56, 38, 20].map((r, i) => O(80, 70, r, [C.white, C.pink, C.coral][i])).join("") + hits.map(([x, y]) => D(80 + x, 70 + y, 5)).join("") + R(170, 44, 130, 56, 10, C.white) + T(235, 82, hits.length ? hits.at(-1)[2].toFixed(1) : "—", 30));
    const go = () => { const j = () => (Math.random() - .5), [x, y, v] = m === 0 ? [34 + j() * 8, -30 + j() * 8, 65 + j() * .2] : m === 1 ? [j() * 100, j() * 100, 60 + j() * 14] : [j() * 9, j() * 9, 60 + j() * .2]; hits = [...hits, [x, y, v]].slice(-14); SOUND.play("tap"); draw(); s.textContent = ["每次都差不多，可是都多了五公斤。", "每次都不一样，不知道该信哪个。", "每次一样，而且是对的。"][m]; };
    draw(); box.append(pc, pickOne(["这台秤", "坏掉的秤", "好的秤"], (i) => { m = i; hits = []; draw(); s.textContent = "称几次看看。"; }), row(btn("站上去", go, "main")), s);
  },
  iq(box) {
    let a = 10, b = 12; const big = h("div", { class: "big" }), s = say(), go = () => { const v = Math.round(b / a * 100); big.textContent = `${b} ÷ ${a} × 100 = ${v}`; s.textContent = v === 100 ? "答得和同龄的孩子一样，就是 100。" : v > 100 ? "答得像比较大的孩子。" : "答得像比较小的孩子。"; };
    go(); box.append(big, slide("孩子几岁", 5, 16, 10, (v) => { a = v; go(); }), slide("答题像几岁", 5, 16, 12, (v) => { b = v; go(); }), s);
  },
  raven(box) {
    const A = { 狗: "狗和人一起干活，别的不会。有的地方是这样分的。", 车: "只有车不是动物。这是出题的人想要的答案。", 猫: "猫不听话，别的都听。也说得通。", 鸟: "只有鸟会飞。也说得通。", 鱼: "只有鱼住在水里。也说得通。" }, s = say("你选哪个？"), seen = new Set();
    box.append(row(...Object.keys(A).map((t) => btn(t, (e) => { seen.add(t); e.currentTarget.setAttribute("aria-pressed", true); s.textContent = A[t] + (seen.size === 5 ? " 五个都有理由，可是只有一个算分。" : ""); }))), s);
  },
  pavlov(box, k) {
    let v = 0, rang = 0; const s = say("先摇铃，再给饭。多做几次，然后只摇铃。"), pc = pic("0 0 320 130"), draw = (drool, food, ring) => pc.set(L("M0,118 H320", 3) + G(170, 118, .95, 0, K.catSit({ s: 1, drool: drool, open: food })) + G(60, 100, 1, ring ? 14 : 0, K.bell()) + (food ? G(250, 118, 1, 0, P("M-30,-18 H30 L22,0 H-22 Z", C.coral) + P("M-22,-18 Q0,-42 22,-18 Z", C.yellow)) : "") + R(270, 10, 14, 80, 5, C.white, 3) + FR(272, 88 - v * 76, 10, v * 76, 3, C.sky));
    draw(); box.append(pc, row(btn("摇铃", () => { k.stop(); SOUND.play("ding"); rang = Date.now(); draw(v > .45, 0, 1); s.textContent = v > .45 ? "没有饭，它也流口水了。" : v > .2 ? "它抬头看了一下。" : "它听到了。没什么反应。"; k.later(() => { v = Math.max(0, v - .12); draw(); if (v < .4 && rang) s.textContent += " 一直没有饭，它就慢慢不理铃声。"; }, 2600); }), btn("给饭", () => { k.stop(); const pair = Date.now() - rang < 2600; rang = 0; if (pair) v = Math.min(1, v + .22); draw(1, 1); s.textContent = pair ? "铃响，然后有饭。它在记。" : "看到饭，流口水。这个不用学。"; k.later(() => draw(), 1500); })), s);
  },
  slot(box) {
    let m = 0, n = 0, got = 0, dry = 0; const s = say("转一次一块钱。"), pc = pic("0 0 320 120"), draw = (win) => pc.set(R(110, 6, 100, 108, 10, C.coral) + R(120, 14, 80, 46, 6, C.pale, 3) + [C.yellow, C.mint, C.lilac, C.sky].map((c, i) => O(134 + i * 17, 48, 9, c, 3)).join("") + O(160, 80, 12, C.white, 3) + R(144, 97, 32, 14, 3, C.black, 3) + (win ? G(240, 90, 1, 0, O(0, 0, 18, C.yellow) + K.star(.6, C.white)) : ""));
    const go = () => { n++; dry++; const win = m ? n % 5 === 0 : Math.random() < .2; draw(win); if (win) { got++; SOUND.play("find"); s.textContent = `出了！${m ? "刚好第五次。拿到以后你会想休息一下。" : `隔了 ${dry} 次。下一次也许马上又有？`}`; dry = 0; } else { SOUND.play("tap"); s.textContent = m ? `没有。再 ${5 - n % 5} 次就有。` : dry > 6 ? `${dry} 次没有了。下一次总该有了吧？（其实机会一样）` : "没有。"; } c.textContent = `花了 ${n} 块，拿到 ${got} 个`; }, c = h("p", { class: "soft" }, "　");
    draw(); box.append(pc, pickOne(["不知道第几次会出", "每五次出一个"], (i) => { m = i; n = got = dry = 0; c.textContent = "　"; s.textContent = "转转看，和另一台比。"; }), row(btn("转", go, "main")), s, c);
  },
  quad(box) {
    let a = 1, b = 1; const E2 = [["给你喜欢的：扫地，给一颗糖。", "以后更常扫。"], ["给你讨厌的：乱丢东西，罚抄。", "以后比较少丢。"], ["拿走喜欢的：打架，没收手机。", "以后比较少打。"], ["拿走讨厌的：系上安全带，哔哔声停了。", "以后更常系。"]], s = say(), big = h("div", { class: "big small" });
    const go = () => { const [x, y] = E2[a * 2 + b]; big.textContent = x; s.textContent = "结果：" + y; }; go();
    box.append(pickOne(["给你", "拿走"], (i) => { a = i; go(); }, 1), pickOne(["喜欢的东西", "讨厌的东西"], (i) => { b = i; go(); }, 1), big, s);
  },
  party(box) {
    let p = 0, q = 0; const pc = pic("0 0 320 150"), s = say(), A = [["讲笑话，声音最大。", "安静站着。没有人讲笑话。", "忍着，偶尔小声说一句。"], ["坐在角落，和一个人聊。", "安静站着。和别人看起来一样。", "很自在。和平时一样。"]];
    const go = () => { pc.set(FR(0, 0, 320, 150, 10, [C.pink, C.grey, "#e8d8bf"][q]) + L("M0,140 H320", 3) + w("npc", 80, 140, 80, { mood: q === 1 ? "sad" : "ok" }) + w("npc", 240, 140, 80, { mood: q === 1 ? "sad" : "ok", look: -1 }) + (p ? w("tofu", 160, 140, 110, { mood: q === 1 ? "sad" : q === 2 ? "happy" : "ok" }) : w("tato", 160, 140, 110, { mood: q === 1 ? "sad" : q ? "ok" : "happy", l: q ? 0 : 140, r: q ? 0 : 140 }))); s.textContent = A[p][q]; }; go();
    box.append(pc, pickOne(["爱热闹的 Tato", "安静的 Tofu"], (i) => { p = i; go(); }), pickOne(["派对", "葬礼", "图书馆"], (i) => { q = i; go(); }), s);
  },
  ink(box) {
    const pc = pic("0 0 320 190"), s = say("你看到什么？"), go = () => { let d = ""; for (let b = 0; b < 4; b++) { const cx = 14 + Math.random() * 60, cy = 45 + Math.random() * 100, r = 16 + Math.random() * 26, n = 9; const pts = Array.from({ length: n }, (_, i) => { const t = i / n * 6.283, q = r * (.65 + Math.random() * .8); return [Math.max(-2, cx + Math.cos(t) * q), cy + Math.sin(t) * q]; }); const mid = (a, c) => [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]; let st = mid(pts[n - 1], pts[0]); d += `M${st}` + pts.map((p, i) => ` Q${p} ${mid(p, pts[(i + 1) % n])}`).join("") + "Z "; } pc.set(FR(0, 0, 320, 190, 10, C.white) + G(160, 0, 1, 0, F(d, INK) + `<g transform="scale(-1 1)">${F(d, INK)}</g>`)); };
    go(); box.append(pc, row(...["蝴蝶", "怪物", "两个人", "骨头", "没什么"].map((t) => btn(t, () => (s.textContent = `${t}。纸上只有墨水，${t === "没什么" ? "你也看到了墨水。" : "这是你放进去的。"}`))), btn("换一张", () => { go(); s.textContent = "这张呢？"; }, "main")), s);
  },
  arousal(box) {
    let v = 50, log = []; const pc = pic("0 0 320 140"), s = say("调好紧张程度，再夹。"), p = (x) => Math.exp(-((x - 50) ** 2) / 700), face = () => (v < 25 ? "sleep" : v > 75 ? "shock" : "happy");
    const draw = () => pc.set(L("M20,8 V120 H300", 3) + log.map(([x, y]) => O(24 + x * 2.7, 118 - y * 10, 6, C.yellow, 3)).join("") + G(24 + v * 2.7, 132, 1, 0, P("M0,-10 l7,12 h-14 Z", C.coral, 2)) + w("tato", 270, 62, 58, { mood: face() }));
    draw(); box.append(pc, slide("无所谓 → 很紧张", 0, 100, 50, (x) => { v = x; draw(); }), row(btn("夹十次", () => { const n = Array.from({ length: 10 }).filter(() => Math.random() < p(v) * .92).length; log.push([v, n]); SOUND.play(n > 5 ? "find" : "no"); draw(); s.textContent = `夹到 ${n} 个。${v < 25 ? "没在看。" : v > 75 ? "手在抖。" : "刚刚好。"}${log.length > 2 ? "点连起来像一座山。" : "换个程度再夹。"}`; }, "main")), s);
  },
  hunger(box) {
    let a = 0, b = 0; const pc = pic("0 0 320 140"), s = say(), go = () => { const r = a ? 2 : b ? 1 : 0; pc.set(L("M0,130 H320", 3) + `<g transform="translate(110 130) scale(${[1, 1.35, .8][r]} 1)">${w("tofu", 0, 0, 115, { mood: ["ok", "chew", "sad"][r] })}</g>` + G(230, 130, 1, 0, Array.from({ length: [1, 6, 1][r] }, (_, i) => G((i % 2) * 34, -(i / 2 | 0) * 22, 1, 0, E(0, -5, 30, 7, C.white, 3) + (r === 1 ? "" : P("M-18,-8 Q0,-34 18,-8 Z", C.orange, 3)))).join(""))); s.textContent = a && b ? "两个都坏了：连开始都不会，所以还是不吃。" : ["饿了就吃，饱了就停。", "停不下来，越来越重。", "食物在面前，也不吃。"][r]; }; go();
    box.append(pc, pickOne(["「开始吃」正常", "「开始吃」坏了"], (i) => { a = i; go(); }), pickOne(["「停」正常", "「停」坏了"], (i) => { b = i; go(); }), s);
  },
  emotion(box, k) {
    const A = [["狗", "怕", "抖"], ["狗", "抖", "怕"], ["狗", "抖 + 怕"], ["狗", "抖", "看看四周", "怕"], ["狗", "脸先皱起来", "怕", "更怕"], ["狗", "想：没有围栏", "怕", "抖"]], B = ["我怕，所以我发抖。", "我在发抖，所以我怕。", "发抖和怕，一起来。", "心跳快，旁边有狗，那这是怕。", "脸做出害怕的样子，心里更怕。", "先判断危不危险，才会怕。"], f = h("div", { class: "flow" }), s = say();
    const go = (i) => { k.stop(); f.replaceChildren(...A[i].map((t) => h("span", {}, t))); [...f.children].forEach((e, j) => k.later(() => { e.classList.add("on"); tone(400 + j * 90, .15); }, 150 + j * 550)); s.textContent = B[i]; };
    box.append(pickOne(["说法 1", "2", "3", "4", "5", "6"], go), f, s); go(0);
  },
  tick(box, k) {
    let v = .1, n = 0; const s = say("把四周弄安静。一次比一次小声。"), bar = pic("0 0 320 30"), draw = () => bar.set(R(4, 6, 312, 18, 8, C.white, 3) + FR(7, 9, Math.max(2, 306 * Math.pow(v / .1, .3)), 12, 5, C.coral)), go = () => { [0, .35, .7].forEach((t) => tone(1900, .05, { vol: v, at: t, type: "square" })); };
    draw(); box.append(bar, row(btn("放", go, "main"), btn("听到", () => { n++; v *= .5; draw(); go(); s.textContent = `更小声了（第 ${n} 次）。`; }), btn("听不到", () => { s.textContent = n ? `你的界线大概在这里。同一个音量多放几次，有时听得到，有时听不到。` : "把手机或电脑的音量调大一点再试。"; v = Math.min(.1, v * 1.5); draw(); })), s);
  },
  jnd(box) {
    let a = 10, b = 100; const pc = pic("0 0 320 130"), s = say("左边 10 颗，右边 100 颗。各加一颗，看得出来吗？"), bag = (x, n, col) => R(x - 60, 4, 120, 108, 12, C.white) + Array.from({ length: n }, (_, i) => D(x - 50 + (i % 11) * 10, 104 - (i / 11 | 0) * 9.4, 3.6, col)).join(""), draw = () => pc.set(bag(80, a, C.coral) + bag(240, b, C.navy));
    const add = (n) => { a = Math.min(120, a + n); b = Math.min(120, b + n); draw(); SOUND.play("pop"); s.textContent = n === 1 ? "左边看得出多了一颗。右边看不出，可是真的多了。" : "加十颗，右边才有一点感觉。"; };
    draw(); box.append(pc, row(btn("各加 1 颗", () => add(1)), btn("各加 10 颗", () => add(10)), btn("重来", () => { a = 10; b = 100; draw(); s.textContent = "再看一次。"; })), s);
  },
  rub(box, k) {
    let p = 0, on = false; const pc = pic("0 0 320 110"), s = say(), draw = () => pc.set(w("tofu", 60, 104, 98, { mood: p > 55 ? "cry" : p > 18 ? "sad" : "ok" }) + T(210, 34, "痛", 20) + R(124, 46, 176, 26, 10, C.white) + FR(128, 50, 168 * p / 100, 18, 7, C.coral)), go = (v) => { on = v; if (v && p > 0) s.textContent = "揉的感觉走得比较快，先到。痛被挡在门外。"; };
    const b = btn("按住，揉一揉", () => {}, ""); b.addEventListener("pointerdown", () => go(true)); ["pointerup", "pointerleave", "pointercancel"].forEach((e) => b.addEventListener(e, () => { if (on && p > 10) s.textContent = "手一停，痛又回来一点。"; if (on) p = Math.min(100, p * 1.35); go(false); })); b.addEventListener("keydown", (e) => (e.key === " " || e.key === "Enter") && !e.repeat && go(true)); b.addEventListener("keyup", () => go(false));
    k.every(() => { p = Math.max(0, p - (on ? 2.6 : .35)); draw(); }, 80); draw(); box.append(pc, row(btn("撞一下桌角", () => { p = 95; SOUND.play("no"); s.textContent = "痛！"; }), b), s);
  },
  tone(box) {
    let f = 300, v = .5, t = 0; const TY = ["sine", "triangle", "sawtooth"], pc = pic("0 0 320 90"), wave = (x) => [Math.sin(x), Math.asin(Math.sin(x)) * .64, 2 * (x / 6.283 - Math.floor(.5 + x / 6.283))][t], draw = () => pc.set(L("M" + Array.from({ length: 300 }, (_, i) => `${10 + i},${(45 - wave(i / 300 * 6.283 * f / 100) * v * 38).toFixed(1)}`).join(" L"), 3.5, C.coral)), go = () => { draw(); tone(f, .5, { type: TY[t], vol: v * .16 }); }; draw();
    box.append(pc, slide("低 → 高", 120, 900, 300, (x) => { f = x; draw(); }), slide("小声 → 大声", 5, 100, 50, (x) => { v = x / 100; draw(); }), pickOne(["口哨", "笛子", "蜜蜂"], (i) => { t = i; go(); }), row(btn("放", go, "main")), say("波浪密是高，波浪大是大声，形状不同是不同的乐器。"));
  },
  muller(box) {
    let v = 96, done = false; const pc = pic("0 0 320 130"), s = say("拉下面那条，直到两条看起来一样长。"), fin = (x, y, d, o) => L(`M${x},${y} l${d * 16 * o},-14 M${x},${y} l${d * 16 * o},14`, 4), draw = () => pc.set(L("M90,36 H230", 4) + (done ? "" : fin(90, 36, 1, 1) + fin(230, 36, -1, 1)) + L(`M${160 - v / 2},94 H${160 + v / 2}`, 4, done ? C.red : INK) + (done ? L("M90,20 V112 M230,20 V112", 2, C.navy, { "stroke-dasharray": "4 6" }) : fin(160 - v / 2, 94, -1, 1) + fin(160 + v / 2, 94, 1, 1)));
    draw(); box.append(pc, slide("下面那条", 80, 190, 96, (x) => { v = x; done = false; draw(); }), row(btn("就这样，量一下", () => { done = true; draw(); const d = Math.round((v - 140) / 1.4); s.textContent = !d ? "刚好一样长。很少见。" : `你${d < 0 ? "调短了" : "调长了"} ${Math.abs(d)}%。${d < 0 ? "箭头朝外张的那条，看起来比较长。" : ""}`; }, "main")), s);
  },
  hermann(box) {
    const pc = pic("0 0 300 300", "", "square"), s = say("看交叉的地方，不要盯着同一个。"), draw = (m) => pc.set(FR(0, 0, 300, 300, 0, m === 1 ? "#8d8580" : "#fff") + Array.from({ length: 25 }, (_, i) => FR(4 + (i % 5) * 60, 4 + (i / 5 | 0) * 60, m === 2 ? 58 : 50, m === 2 ? 58 : 50, 0, m === 1 ? "#a39a95" : "#111")).join(""));
    draw(0); box.append(pc, pickOne(["原来的", "黑白差不多", "白线变细"], (i) => { draw(i); s.textContent = ["看交叉的地方，不要盯着同一个。", "黑白差得少，灰点就没了。", "线太细，灰点也变弱。"][i]; }), s);
  },
  afterimage(box, k) {
    let c = 0; const cols = [["#1fa85a", "绿色"], ["#f2c500", "黄色"]], pc = pic("0 0 320 200"), s = say("盯着中间的点，不要动。"), draw = (bg) => pc.set(FR(0, 0, 320, 200, 10, C.white) + (bg ? G(160, 100, 3.4, 0, P("M0,14 C-26,-4 -16,-24 0,-12 C16,-24 26,-4 0,14 Z", bg, 0)) : "") + D(160, 100, 4));
    const go = () => { k.stop(); let t = 20; draw(cols[c][0]); s.textContent = `盯着点，${t}`; k.every(() => { t--; if (t > 0) s.textContent = `盯着点，${t}`; else if (t === 0) { draw(); SOUND.play("ding"); s.textContent = `继续看着点。纸是白的，你看到${c ? "蓝蓝的" : "红红的"}一块。`; } }, 1000); };
    draw(cols[0][0]); box.append(pc, pickOne(["绿色", "黄色"], (i) => { k.stop(); c = i; draw(cols[c][0]); }), row(btn("开始，20 秒", go, "main")), s);
  },
  gestalt(box) {
    let x = 0, col = false; const pc = pic("0 0 320 180"), s = say(), draw = () => { pc.set(FR(0, 0, 320, 180, 10, C.white) + Array.from({ length: 36 }, (_, i) => { const c = i % 6, r = i / 6 | 0; return D(160 + (c - 2.5) * 28 + (c % 2 ? -1 : 1) * x * .0 + (Math.floor(c / 2) - 1) * x, 90 + (r - 2.5) * 28 * (1 - x * .0), 9, col ? (r % 2 ? C.coral : C.navy) : INK); }).join("")); s.textContent = col ? "一样颜色的排成一行一行。" : x > 12 ? "变成三组了。点点没有多，也没有少。" : "一片点点，没有分组。"; }; draw();
    box.append(pc, slide("拉开距离", 0, 40, 0, (v) => { x = v; draw(); }), pickOne(["全部一个颜色", "两种颜色"], (i) => { col = !!i; draw(); }), s);
  },
  b13(box) {
    const big = h("div", { class: "big b13" }), s = say(), A = [["A", "C", "是字母。"], ["12", "14", "是数字。"], ["", "", "自己一个的时候，两种都可以。"]], go = (i) => { big.innerHTML = `<span>${A[i][0]}</span><svg viewBox="0 0 60 60" width="58" height="58">${L("M12,8 V52 M28,8 H38 q14,0 14,11 q0,11 -14,11 q16,0 16,11 q0,11 -16,11 H28", 7)}</svg><span>${A[i][1]}</span>`; s.textContent = A[i][2]; }; go(2);
    box.append(big, pickOne(["放 A 和 C", "放 12 和 14", "都拿走"], go, 2), s);
  },
  parallax(box) {
    const pc = pic("0 0 320 160"), draw = (v) => { const rep = (gap, sp, f) => Array.from({ length: 9 }, (_, i) => f(((i * gap - v * sp) % (gap * 9) + gap * 9) % (gap * 9) - gap)).join(""); pc.set(`<svg x="0" y="0" width="320" height="160" viewBox="0 0 320 160">${FR(0, 0, 320, 160, 0, C.sky)}${O(250 - v * .02, 34, 16, C.yellow, 3)}${rep(130, .15, (x) => F(`M${x - 90},100 L${x},38 L${x + 90},100 Z`, "#a294b8"))}${rep(80, .8, (x) => F(`M${x - 50},112 Q${x},72 ${x + 50},112 Z`, "#8cc0a4"))}${FR(0, 104, 320, 60, 0, "#a5d38a")}${rep(95, 4.5, (x) => FR(x - 4, 70, 8, 80, 0, C.wood) + O(x, 60, 24, C.leaf, 3))}</svg>` + R(3, 3, 314, 154, 14, "none", 6)); }; draw(0);
    box.append(pc, slide("火车往前开", 0, 400, 0, draw), say("树跑得快，因为它近。山几乎不动，因为它远。"));
  },
  eyes(box) {
    let e = 0, d = 30; const pc = pic("0 0 320 170"), s = say(), draw = () => { const off = (e ? -1 : 1) * 1500 / d; pc.set(FR(0, 0, 320, 170, 10, C.pale) + [40, 100, 160, 220, 280].map((x) => R(x - 14, 26, 28, 62, 3, C.white, 3)).join("") + L("M0,100 H320", 3) + G(160 + off, 172, 1, 0, P("M-15,0 V-88 Q-15,-104 0,-104 Q15,-104 15,-88 V0 Z", "#e3c9a0") + P("M-8,-98 Q0,-106 8,-98 V-86 H-8 Z", C.pink, 3))); s.textContent = d < 40 ? "手指很近，跳得很大。" : d < 80 ? "远一点，跳得小了。" : "很远，几乎不跳。"; }; draw();
    box.append(pc, pickOne(["左眼看", "右眼看"], (i) => { e = i; draw(); }), slide("手指 近 → 远", 22, 120, 30, (v) => { d = v; draw(); }), s);
  },
  door(box) {
    const pc = pic("0 0 320 170"), s = say(), draw = (a) => { const t = a * Math.PI / 180, wd = 70 * Math.cos(t), g = 24 * Math.sin(t), pts = (x, y) => `M${x},${y} L${x + wd},${y - g} V${y + 118 + (y > 40 ? 0 : g * .6)} L${x},${y + 118} Z`; pc.set(R(34, 24, 78, 126, 3, "#6b5f6e") + P(pts(38, 28), C.navy) + (wd > 16 ? O(38 + wd - 9, 92, 4, C.yellow, 2.5) : "") + T(230, 16, "眼睛收到的形状", 15) + P(pts(200, 46), C.black, 0)); s.textContent = a < 8 ? "关着：长方形。" : a < 75 ? "形状已经歪了。你心里它还是长方形的门。" : "只剩一条线。你也不会说门变细了。"; }; draw(0);
    box.append(pc, slide("把门打开", 0, 88, 0, draw), s);
  },
  domino(box, k) {
    let f = 40, busy = false; const N = 11, pc = pic("0 0 320 110"), s = say("调好力气，推第一块。"), draw = (n, wob) => pc.set(L("M0,100 H320", 3) + Array.from({ length: N }, (_, i) => G(30 + i * 26, 100, 1, i < n ? (i === N - 1 ? 80 : 62) : i === 0 && wob ? 8 : 0, R(-6, -52, 12, 52, 3, [C.coral, C.yellow, C.mint][i % 3], 3))).join("")); draw(0);
    box.append(pc, slide("小力 → 大力", 0, 100, 40, (v) => (f = v)), row(btn("推", () => { if (busy) return; if (f < 55) { draw(0, 1); k.later(() => draw(0), 300); s.textContent = "晃了一下，没有倒。不够力，就什么都没有。"; SOUND.play("no"); return; } busy = true; for (let i = 1; i <= N; i++) k.later(() => { draw(i); tone(620, .06, { type: "triangle" }); }, i * 90); k.later(() => { s.textContent = `全部倒了。${f > 80 ? "推得再大力，也是这样倒，不会更快。" : "最后一块和第一块倒得一样用力。"}`; }, 1100); k.later(() => { draw(0); busy = false; }, 2600); }, "main")), s);
  },
  bucket(box, k) {
    let v = 0, full = 0; const pc = pic("0 0 320 160"), s = say("倒水。慢慢倒，再试试快快倒。"), draw = () => pc.set(P("M100,30 H220 L206,150 H114 Z", C.white) + (v > 2 ? F(`M${114 - v * .115},${150 - v * 1.1} H${206 + v * .115} L204,148 H116 Z`, C.sky) : "") + P("M100,30 H220 L206,150 H114 Z", "none") + L("M92,48 H228", 3, C.red, { "stroke-dasharray": "6 6" }) + (full > 0 ? T(268, 44, "哗！", 30, C.red) + L("M94,40 q-20,20 -18,60 M226,40 q20,20 18,60", 6, C.navy) : "") + L("M108,140 l-10,12 M212,140 l10,12", 4, C.navy));
    k.every(() => { v = Math.max(0, v - 1.1); if (full > 0) full--; draw(); }, 100); draw();
    box.append(pc, row(btn("倒一杯", () => { v += 22; if (v >= 93) { full = 9; v = 0; SOUND.play("done"); s.textContent = "过线了，一次全部倒出来。"; } else { SOUND.play("pop"); s.textContent = v > 60 ? "快到线了，不要停。" : "它一直在漏。一杯不够。"; } draw(); }, "main"), btn("舀走一杯", () => { v = Math.max(0, v - 24); s.textContent = "有人往里加，也有人往外舀。加起来才算数。"; draw(); })), s);
  },
  ssri(box, k) {
    let gap = [], on = true, got = 0; const pc = pic("0 0 320 170"), s = say("放几颗过去。"), draw = () => pc.set(FR(0, 0, 320, 170, 10, "#6fb0d6") + FR(0, 0, 320, 42, 0, "#e3c08e") + FR(0, 128, 320, 42, 0, "#e3c08e") + L("M0,42 H320 M0,128 H320", 3) + T(40, 27, "这一岸", 16) + T(36, 156, "对岸", 16) + [120, 180, 240].map((x) => R(x - 11, 120, 22, 14, 3, C.mint, 3)).join("") + G(284, 42, 1, 0, P("M-20,0 Q0,34 20,0 Z", on ? C.white : C.steel, 3) + (on ? "" : L("M-14,-6 L14,18 M14,-6 L-14,18", 5, C.red))) + gap.map((p) => O(p.x, p.y, 7, C.yellow, 3)).join("")); draw();
    k.every(() => { gap = gap.filter((p) => { p.x += (Math.random() - .5) * 9 + (on ? (284 - p.x) * .035 : 0); p.y += (Math.random() - .45) * 9; p.y = Math.min(116, Math.max(54, p.y)); p.x = Math.min(306, Math.max(14, p.x)); p.t++; if (p.y > 108 && [120, 180, 240].some((x) => Math.abs(x - p.x) < 14) && p.t % 6 === 0) { got++; tone(700, .05, { vol: .03 }); } return !(on && Math.abs(p.x - 284) < 16 && p.y < 72); }); draw(); c.textContent = `水里还有 ${gap.length} 颗，对岸收到 ${got} 次信号`; }, 90);
    const c = h("p", { class: "soft" }, "　"); box.append(pc, row(btn("放五颗", () => { for (let i = 0; i < 5; i++) gap.push({ x: 90 + Math.random() * 160, y: 58, t: rnd(6) }); gap = gap.slice(-30); SOUND.play("pop"); }, "main")), pickOne(["网子在收", "把网子堵住"], (i) => { on = !i; got = 0; s.textContent = on ? "收得很快，水里很快就空了。" : "收不回去，就在水里待得久一点。"; }), s, c);
  },
  sym(box) {
    const A = [["瞳孔", "放大", "缩小"], ["心跳", "很快", "慢下来"], ["呼吸", "很快", "慢下来"], ["肚子", "先不消化", "开始消化"], ["口水", "嘴巴干", "有口水"]], t = h("div", { class: "table" }), pc = pic("0 0 320 120"), go = (i) => { t.replaceChildren(...A.map((a) => h("div", {}, h("span", {}, a[0]), h("b", { class: i ? "calm" : "alert" }, a[i + 1])))); pc.set(L("M0,112 H320", 3) + w("tato", 100, 112, 100, { mood: i ? "happy" : "shock", l: i ? 0 : 130, r: i ? 0 : 130 }) + (i ? G(210, 112, 1, 0, K.cup(C.mint) + G(0, -44, .8, 0, K.steam())) : G(220, 112, .9, 0, K.dog({ bark: 1 })))); }; go(0);
    box.append(pc, pickOne(["有危险", "没事了"], go), t);
  },
  };
  window.UI = { h, btn, row };
})();
