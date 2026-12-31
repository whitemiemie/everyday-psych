// 三个画面：街（#）、一层楼（#memory/kopi/menu）、目录（#book）。
(function () {
  const { h, btn } = UI, app = document.getElementById("app"), bar = document.getElementById("bar"), calm = matchMedia("(prefers-reduced-motion: reduce)");
  const STROKE = `stroke="#3b2f2f" stroke-linecap="round" stroke-linejoin="round" font-family="PingFang SC, sans-serif"`;
  // ---------- 记录 ----------
  const KEY = "everyday-psych.v3"; let mem = { found: [], snacks: [], night: false, x: 0 }; try { Object.assign(mem, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* 读不到就从头 */ }
  const found = new Set(mem.found), save = () => { mem.found = [...found]; try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* 无痕模式 */ } };
  // ---------- 内容 ----------
  for (const f of FLOORS) { f.rooms = ROOMS.filter((r) => r.floor === f.id); f.note = NOTES[f.no]; f.name = f.note.cn + (f.part ? " " + f.part : ""); }
  const keyOf = (r, i) => `${r.floor}/${r.id}/${i.id}`, roomKey = (r) => `${r.floor}/${r.id}`, inRoom = (r) => r.items.filter((i) => found.has(keyOf(r, i))).length, total = ROOMS.reduce((n, r) => n + r.items.length, 0);
  // 个人网站的地址。在本机预览（localhost）时用本机的那份
  const BASE = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? NOTES_BASE.replace(/^https:\/\/[^/]+/, location.origin) : NOTES_BASE, HOME = new URL("/zh/", BASE).href;
  const noteUrl = (f, sec) => BASE + f.note.slug + "/" + (sec ? "#" + encodeURIComponent(f.note.secs[sec][1]) : "");
  const go = (hash) => { location.hash = hash; };
  let timers = [], undo = [], alive = () => {};
  const stop = () => { timers.forEach((t) => { clearTimeout(t); clearInterval(t); }); timers = []; };
  const listen = (t, e, f, o) => { t.addEventListener(e, f, o); undo.push(() => t.removeEventListener(e, f, o)); };

  // ---------- 气泡 ----------
  let bubble, bt; function whisper(el, text) {
    bubble?.remove(); clearTimeout(bt); const r = el.getBoundingClientRect(); bubble = h("div", { class: "whisper", role: "status" }, text); document.body.append(bubble);
    const b = { width: bubble.offsetWidth, height: bubble.offsetHeight }, cx = Math.min(innerWidth - 8, Math.max(8, r.left + r.width / 2)), x = Math.min(innerWidth - b.width - 10, Math.max(10, cx - b.width / 2)), y = Math.max(62, r.top - b.height - 14);
    bubble.style.cssText = `left:${x}px;top:${y}px;--tail:${Math.min(b.width - 24, Math.max(24, cx - x))}px`; bt = setTimeout(() => bubble.remove(), 3200);
  }
  const hop = (g) => { const e = g.querySelector(".hop") || g; e.classList.remove("jump1"); void e.getBoundingClientRect(); e.classList.add("jump1"); };
  const frame = (g, n) => { g.dataset.f = n; g.querySelectorAll(".f").forEach((f) => f.classList.toggle("on", +f.dataset.i === n)); };
  const frames = (g) => g.querySelectorAll(".f").length;

  // ---------- 顶栏 ----------
  const ic = { note: `<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.7"/><circle cx="16.5" cy="16" r="2.7"/>`, moon: `<path d="M19 14.5A8 8 0 1 1 10 4.6a6.6 6.6 0 0 0 9 9.9Z"/>`, sun: `<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>`, sound: `<path d="M4 9.5v5h4l5 4v-13l-5 4Z"/><path d="M16.5 9a4.5 4.5 0 0 1 0 6"/>`, mute: `<path d="M4 9.5v5h4l5 4v-13l-5 4Z"/><path d="m16.5 9.5 5 5m0-5-5 5"/>`, back: `<path d="M14.5 5 8 12l6.5 7"/>`, next: `<path d="M9.5 5 16 12l-6.5 7"/>`, book: `<path d="M12 6.5C9.5 4.6 6.6 4.4 4 5.2v13c2.6-.8 5.5-.6 8 1.3 2.5-1.9 5.4-2.1 8-1.3v-13c-2.6-.8-5.5-.6-8 1.3Zm0 0v13"/>` };
  const icon = (n) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[n]}</svg>`;
  const ib = (n, label, on, extra = {}) => h("button", { type: "button", class: "ib", "aria-label": label, title: label, onclick: on, html: icon(n), ...extra });
  let where = "street"; function drawBar(left) {
    if (left) drawBar.left = left; bar.replaceChildren(drawBar.left, h("span", { class: "gap" }),
      where === "book" ? "" : h("button", { type: "button", class: "ib wide", "aria-label": `目录，认出了 ${found.size} 个，共 ${total} 个`, onclick: () => go("book"), html: `${icon("book")}<b>${found.size}<small> / ${total}</small></b>` }),
      ib(mem.night ? "sun" : "moon", mem.night ? "换成白天" : "换成晚上", () => setNight(!mem.night)),
      ib("note", SOUND.on ? "关掉音乐" : "放音乐", () => { SOUND.setMusic(!SOUND.on); drawBar(); }, { "aria-pressed": String(SOUND.on) }),
      ib(SOUND.fx ? "sound" : "mute", SOUND.fx ? "关掉音效" : "打开音效", () => { SOUND.setFx(!SOUND.fx); drawBar(); SOUND.play("tap"); }));
  }
  SOUND.changed = () => { drawBar(); document.body.classList.toggle("quiet", SOUND.music && !SOUND.on); }; // 音乐真的响了 / 停了，按钮跟着变
  function setNight(v) { mem.night = v; save(); document.body.classList.toggle("dark", v); SOUND.track(v ? "night" : "day"); drawBar(); }

  // ================= 街 =================
  const LINES = {
    tato: ["嗨。窗户都可以点进去。", "我今天去过咖啡店。", "往右边走，还有好几栋。"], cat: ["它在看你。", "它不看了。", "喵。"], cat2: ["睡着了。", "被你吵醒了。"], bench: ["Tofu 在吃午餐。", "「你也要？」"], post: ["里面有一封信。", "是电费单。"],
    moss: ["它不高兴。它没有说为什么。", "哦，原来是饿。", "又不高兴了。"], bus: ["公车还没来。", "三分钟前，它也说三分钟。"], book: ["不要出声，图书馆就在旁边。", "「目录在里面，全部都有。」"], granny: ["婆婆：「吃饱了没？」", "狗：「汪。」", "婆婆：「慢慢走。」"], office: ["「迟到了迟到了。」", "「红灯也算我的？」"], kid: ["「气球叫阿红。」", "「不可以捏。」"], stroll: ["「你看，那里有零食车。」", "「我只是出来走走。」"], npc: ["「少糖，还是很甜。」", "「珍珠都沉在下面。」"], bird: ["飞走了又回来。", "啾。"],
  };
  const SNACKS = ["咖椰面包", "椰浆饭", "炸香蕉", "豆花水", "花生糖", "鱿鱼丝", "红豆面包", "虾饼"];
  let S = null; // 街只画一次，之后藏起来再拿出来
  function street() {
    where = "street"; document.title = "心理学街"; app.className = "at-street";
    if (!S) build(); app.replaceChildren(S.root); S.root.classList.remove("in"); void S.root.offsetWidth; S.root.classList.add("in");
    drawBar(h("span", { class: "logo" }, "心理学街")); lights(); size(); S.scroll.scrollLeft = mem.x * S.k; onScroll();
    listen(window, "resize", () => { const x = S.scroll.scrollLeft / S.k; size(); S.scroll.scrollLeft = x * S.k; });
    listen(window, "keydown", (e) => { if (e.target.closest?.("input")) return; if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); step(e.key === "ArrowRight" ? 1 : -1); } });
    if (!calm.matches) { let last = 0, id; const loop = (t) => { move(Math.min(.05, (t - last) / 1000)); last = t; id = requestAnimationFrame(loop); }; id = requestAnimationFrame((t) => { last = t; loop(t); }); undo.push(() => cancelAnimationFrame(id)); }
  }
  function build() {
    const st = STREET((b) => FLOORS.filter((f) => f.b === b)), pc = (v, of) => (v / of * 100).toFixed(3) + "%", box = (x, y, w, q) => `left:${pc(x, st.W)};top:${pc(y, 1000)};width:${pc(w, st.W)};height:${pc(q, 1000)}`;
    const inner = h("div", { class: "strip", html: st.svg }), far = h("div", { class: "far", html: st.far }), clouds = h("div", { class: "clouds" }, [0, 1, 2, 3].map(() => h("i", { html: st.cloud })), h("i", { class: "sunmoon", html: st.sun }));
    inner.append(...st.wins.map(({ room: r, x, y, w, h: q }) => h("button", { type: "button", class: "win", style: box(x, y, w, q), "data-room": roomKey(r), onclick: () => enter(roomKey(r)) }, h("span", {}, r.title))));
    inner.append(...st.tags.map(({ floor: f, x, y }) => h("button", { type: "button", class: "tag", style: `left:${pc(x, st.W)};top:${pc(y, 1000)}`, "data-floor": f.id, onclick: () => enter(f.id) }, h("small", {}, f.no), f.name, h("em", {}))));
    inner.append(...st.doors.map(({ b, x, y, w, h: q }) => h("button", { type: "button", class: "win door", style: box(x, y, w, q), "aria-label": b.id === "book" ? "进图书馆，看全部目录" : `从大门进${b.name}`, onclick: () => enter(b.id === "book" ? "book" : FLOORS.find((f) => f.b === b.id).id) })));
    inner.append(h("a", { class: "win door", href: HOME, style: box(st.home.x, st.home.y, st.home.w, st.home.h), "aria-label": "小屋：去我的个人网站" }), h("a", { class: "tag home", href: HOME, style: `left:${pc(st.home.x + st.home.w / 2, st.W)};top:${pc(st.home.y - 8, 1000)}` }, "我的个人网站"));
    const ring = h("span", { class: "hint ring" }, "点一下任何地方，音乐就响 ♪");
    const title = h("div", { class: "title" }, h("h1", {}, "心理学街"), h("p", {}, "每扇窗里都有事发生。点一个东西，看看它在心理学里叫什么。"), h("div", { class: "row" }, h("span", { class: "hint" }, matchMedia("(hover: none)").matches ? "左右滑 →" : "两根手指左右滑 →"), ring)); inner.append(title);
    const scroll = h("div", { class: "scroll", tabindex: "-1" }, inner), nav = h("nav", { class: "blocks", "aria-label": "这条街的楼" }, st.buildings.map((b, i) => h("button", { type: "button", onclick: () => toB(i) }, b.name)));
    const root = h("div", { class: "street" }, clouds, far, scroll, nav, ib("back", "上一栋", () => step(-1), { class: "ib side left" }), ib("next", "下一栋", () => step(1), { class: "ib side right" }));
    S = { st, root, scroll, inner, far, nav, k: 1, cur: 0, walkers: [...inner.querySelectorAll(".walker")].map((g) => ({ g, x: +g.dataset.x, y: +g.dataset.y, v: +g.dataset.v, dir: 1, rest: 0 })), bike: { g: inner.querySelector("#bike"), x: -900, dir: 1, on: false, wait: 5, rest: 0 }, count: {} };
    S.walkers.forEach((o, i) => { o.dir = i % 2 ? -1 : 1; place(o); }); if (calm.matches) { S.bike.x = 1500; S.bike.on = true; place(S.bike, 984); }
    scroll.addEventListener("scroll", onScroll, { passive: true });
    scroll.addEventListener("wheel", (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { scroll.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
    drag(scroll); inner.addEventListener("click", (e) => { const g = e.target.closest(".life"); if (g) tapLife(g); }); inner.addEventListener("keydown", (e) => { const g = e.target.closest?.(".life"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); tapLife(g); } });
    inner.querySelectorAll(".life").forEach((g) => frame(g, 0));
  }
  const place = (o, y = o.y) => { o.g.setAttribute("transform", `translate(${o.x.toFixed(1)} ${y})`); o.g.classList.toggle("lft", o.dir < 0); };
  function size() { const tall = innerHeight - 64, narrow = innerWidth < 760; S.k = Math.max(.42, narrow ? Math.min(.68, tall * .74 / 1000) : tall * .95 / 1000); S.inner.style.width = S.st.W * S.k + "px"; S.inner.style.height = 1000 * S.k + "px"; S.root.style.setProperty("--k", S.k); S.far.style.height = 1000 * S.k + "px"; }
  function onScroll() {
    const x = S.scroll.scrollLeft; mem.x = x / S.k; S.far.style.transform = `translateX(${-x * .4}px)`; S.root.classList.toggle("moved", x > 120);
    const mid = (x + innerWidth / 2) / S.k; let i = S.st.buildings.findIndex((b) => mid < b.x + b.w + 125); if (i < 0) i = S.st.buildings.length - 1; if (x < 8) i = 0;
    if (i !== S.cur || !S.nav.querySelector("[aria-current]")) { S.cur = i; [...S.nav.children].forEach((b, j) => (j === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"))); const b = S.nav.children[i]; S.nav.scrollTo({ left: b.offsetLeft - S.nav.clientWidth / 2 + b.offsetWidth / 2, behavior: calm.matches ? "auto" : "smooth" }); }
    clearTimeout(S.sv); S.sv = setTimeout(save, 400);
  }
  function toB(i) { const b = S.st.buildings[i], w = innerWidth / S.k, x = i ? (b.w > w ? b.x - 30 : b.x + b.w / 2 - w / 2) : 0; S.scroll.scrollTo({ left: x * S.k, behavior: calm.matches ? "auto" : "smooth" }); SOUND.play("step"); }
  const step = (d) => toB(Math.min(S.st.buildings.length - 1, Math.max(0, S.cur + d)));
  function lights() {
    ROOMS.forEach((r) => { const n = inRoom(r), q = n / r.items.length, k = roomKey(r); S.inner.querySelector(`.shade[data-room="${k}"]`).style.setProperty("--lit", q.toFixed(2)); const b = S.inner.querySelector(`.win[data-room="${k}"]`); b.setAttribute("aria-label", `${r.title}，认出 ${n} 个，共 ${r.items.length} 个`); b.classList.toggle("full", q === 1); });
    FLOORS.forEach((f) => { const n = f.rooms.reduce((a, r) => a + inRoom(r), 0), t = f.rooms.reduce((a, r) => a + r.items.length, 0); S.inner.querySelector(`.tag[data-floor="${f.id}"] em`).textContent = n ? ` ${n}/${t}` : ""; });
  }
  function move(dt) {
    const l = S.scroll.scrollLeft / S.k, vw = innerWidth / S.k;
    for (const o of S.walkers) { if (o.rest > 0) { o.rest -= dt; if (o.rest <= 0) o.g.classList.remove("rest"); continue; } o.x += o.dir * o.v * dt; if (o.x > S.st.W - 200) o.dir = -1; if (o.x < 460) o.dir = 1; if (o.x > l - 300 && o.x < l + vw + 300) place(o); }
    const b = S.bike; if (!b.on) { b.wait -= dt; if (b.wait > 0) return; b.on = true; b.dir = Math.random() < .6 ? 1 : -1; b.x = b.dir > 0 ? l - 220 : l + vw + 220; b.g.setAttribute("tabindex", "0"); SOUND.play("horn"); }
    if (b.rest > 0) { b.rest -= dt; if (b.rest <= 0) b.g.classList.remove("rest"); return; }
    b.x += b.dir * 210 * dt; if (b.x < l - 700 || b.x > l + vw + 700) { b.on = false; b.wait = 12 + Math.random() * 12; b.g.setAttribute("tabindex", "-1"); } place(b, 984);
  }
  function tapLife(g) {
    const k = g.dataset.k; hop(g); if (k === "lamp") { setNight(!mem.night); SOUND.play("tap"); return; }
    if (k === "bike") { const b = S.bike; if (b.rest > 0) return whisper(g, "「下次再来啊。」"); b.rest = 5; g.classList.add("rest"); SOUND.play("horn"); const left = SNACKS.filter((s) => !mem.snacks.includes(s)), pick = (left.length ? left : SNACKS)[Math.random() * (left.length || SNACKS.length) | 0]; if (left.length) mem.snacks.push(pick); save(); return whisper(g, left.length ? `给你一包${pick}。零食袋 ${mem.snacks.length} / ${SNACKS.length}` : `${pick}，老样子？八种你都吃过了。`); }
    const o = S.walkers.find((x) => x.g === g); if (o) { o.rest = 2.8; g.classList.add("rest"); }
    const n = S.count[k] = (S.count[k] ?? -1) + 1, all = LINES[k]; if (frames(g) > 1 && !o) frame(g, (+g.dataset.f + 1) % frames(g)); SOUND.play("pop");
    const line = frames(g) > 1 && !o ? all[(k === "tato" || k === "book" ? n : +g.dataset.f) % all.length] : all[n % all.length]; whisper(g, line);
  }
  function drag(el) { // 鼠标按住拖；触控板和手指用浏览器自己的滑动
    let sx, sl, on = false, moved = false; el.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button || e.target.closest("input")) return; on = true; moved = false; sx = e.clientX; sl = el.scrollLeft; });
    addEventListener("pointermove", (e) => { if (!on) return; const d = e.clientX - sx; if (Math.abs(d) > 6) { moved = true; el.classList.add("grab"); } if (moved) el.scrollLeft = sl - d; }); addEventListener("pointerup", () => { on = false; el.classList.remove("grab"); });
    el.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true); el.addEventListener("dragstart", (e) => e.preventDefault());
  }
  const enter = (k) => { SOUND.play("open"); go(k); };

  // ================= 一层楼 =================
  let V = null;
  function floor(f, roomId, itemId) {
    if (V && V.f === f && where === "floor") { if (itemId) pick(f.rooms.find((r) => r.id === roomId), itemId, true); else if (roomId) toRoom(roomId); return; }
    clean(); where = "floor"; app.className = "at-floor";
    const strip = h("div", { class: "scroll rooms", tabindex: "-1" }), panel = h("aside", { class: "panel", "aria-label": "说明" }), tabs = h("nav", { class: "blocks", "aria-label": "这一层的房间" }, f.rooms.map((r) => h("button", { type: "button", onclick: () => { SOUND.play("step"); idle(r); toRoom(r.id); } }, r.title)));
    const left = ib("back", "往左", () => nudge(-1), { class: "ib side left" }), right = ib("next", "往右", () => nudge(1), { class: "ib side right" });
    app.replaceChildren(h("div", { class: "floor in" }, h("div", { class: "scene" }, strip, left, right, tabs), panel));
    V = { f, strip, panel, tabs, now: null, room: f.rooms[0], els: {} };
    f.rooms.forEach((r) => { const el = h("section", { class: "room", "aria-label": r.title, html: `<svg viewBox="0 0 1200 800" ${STROKE}>${ART[roomKey(r)]()}</svg>` }); strip.append(el); V.els[r.id] = el; });
    f.rooms.forEach(hot); const b = S?.st.buildings.find((x) => x.id === f.b);
    drawBar(h("button", { type: "button", class: "ib wide", onclick: () => { SOUND.play("shut"); leave(f); }, html: `${icon("back")}<b>回街上</b>` }));
    drag(strip); strip.addEventListener("wheel", (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { strip.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false }); strip.addEventListener("scroll", seen, { passive: true });
    listen(window, "keydown", (e) => { if (e.target.closest?.("input")) return; if (e.key === "Escape") V.now ? idle(V.room) : leave(f); else if (e.key === "ArrowRight") { e.preventDefault(); nudge(1); } else if (e.key === "ArrowLeft") { e.preventDefault(); nudge(-1); } });
    document.title = `${f.no} ${f.name} · 心理学街`; const r0 = f.rooms.find((r) => r.id === roomId) || f.rooms[0]; toRoom(r0.id, true); idle(r0); if (itemId) pick(r0, itemId, true); void b;
  }
  const leave = (f) => { if (S) { const b = S.st.buildings.find((x) => x.id === f.b), w = innerWidth / S.k; if (mem.x + w < b.x + 100 || mem.x > b.x + b.w - 100) mem.x = Math.max(0, b.x - 30); } go(""); };
  const nudge = (d) => { const s = V.strip; s.scrollBy({ left: d * Math.min(s.clientWidth * .8, 900), behavior: calm.matches ? "auto" : "smooth" }); };
  function toRoom(id, now) { const e = V.els[id], s = V.strip; s.scrollTo({ left: e.offsetLeft + Math.max(0, (e.offsetWidth - s.clientWidth) / 2) * (now ? 0 : .0), behavior: now || calm.matches ? "auto" : "smooth" }); seen(); }
  function seen() { const mid = V.strip.scrollLeft + V.strip.clientWidth / 2; let r = V.f.rooms.find((q) => mid < V.els[q.id].offsetLeft + V.els[q.id].offsetWidth) || V.f.rooms.at(-1); [...V.tabs.children].forEach((b, i) => (V.f.rooms[i] === r ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"))); if (r !== V.room) { V.room = r; if (!V.now) idle(r); } }
  function hot(r) { // 每样东西上面盖一颗透明的按钮，小的盖在大的上面
    const el = V.els[r.id], svg = el.querySelector("svg"), base = svg.getScreenCTM().inverse();
    const list = [...svg.querySelectorAll(".o")].map((g) => { frame(g, 0); const b = g.querySelector(".hop").getBBox(), m = base.multiply(g.getScreenCTM()), x0 = Math.max(0, b.x * m.a + m.e), y0 = Math.max(0, b.y * m.d + m.f), x1 = Math.min(1200, (b.x + b.width) * m.a + m.e), y1 = Math.min(800, (b.y + b.height) * m.d + m.f), pw = Math.max(0, 64 - (x1 - x0)) / 2, ph = Math.max(0, 64 - (y1 - y0)) / 2; return { g, x: x0 - pw, y: y0 - ph, w: x1 - x0 + pw * 2, h: y1 - y0 + ph * 2 }; }).sort((a, b) => b.w * b.h - a.w * a.h);
    list.forEach((q, z) => { const top = Math.max(q.y + 8, 24), spots = [[.5, top], [.5, q.y + q.h * .5], [.5, q.y + q.h * .8], [.25, q.y + q.h * .5], [.75, q.y + q.h * .5], [.2, q.y + q.h * .85], [.8, q.y + q.h * .85]].map(([a, y]) => [q.x + q.w * a, y]); q.dot = spots.find(([x, y]) => !list.some((o, j) => (j > z && x > o.x - 14 && x < o.x + o.w + 14 && y > o.y - 14 && y < o.y + o.h + 14) || (o.dot && o !== q && Math.hypot(o.dot[0] - x, o.dot[1] - y) < 40))) || spots[0]; });
    list.forEach((q, z) => { const id = q.g.dataset.o, it = r.items.find((i) => i.id === id), b = h("button", { type: "button", class: "hot" + (it ? "" : " egg"), "data-id": id, style: `left:${q.x / 12}%;top:${q.y / 8}%;width:${q.w / 12}%;height:${q.h / 8}%;z-index:${z + 1}`, "aria-label": it ? it.say : "小彩蛋", onclick: () => (it ? pick(r, id) : egg(r, q.g, b)) }, it ? h("i", { style: `left:${(q.dot[0] - q.x) / q.w * 100}%;top:${(q.dot[1] - q.y) / q.h * 100}%` }) : ""); if (it && found.has(keyOf(r, it))) b.classList.add("got"); el.append(b); });
    svg.addEventListener("click", (e) => { const g = e.target.closest(".who"); if (!g) return; const p = g.parentNode; hop(g); SOUND.play("pop"); whisper(p.tagName === "svg" ? g : g, ["嗯？", "在忙。", "嗨。", "你继续看。"][Math.random() * 4 | 0]); });
  }
  function egg(r, g, b) { const n = (+g.dataset.f + 1) % Math.max(1, frames(g)), t = EGGS[roomKey(r)][g.dataset.o.slice(1)]; frame(g, n); hop(g); SOUND.play("pop"); const all = Array.isArray(t) ? t : [t]; g.dataset.n = (+(g.dataset.n ?? -1) + 1); whisper(b, all[+g.dataset.n % all.length]); }

  function idle(r) {
    stop(); V.now = null; V.strip.querySelectorAll(".hot.on").forEach((b) => b.classList.remove("on")); const n = inRoom(r), t = r.items.length, up = FLOORS.filter((f) => f.b === V.f.b);
    if (location.hash.slice(1) !== roomKey(r)) history.replaceState(null, "", "#" + roomKey(r));
    V.panel.replaceChildren(h("p", { class: "where" }, h("b", {}, V.f.no), V.f.name), h("h2", {}, r.title), h("p", { class: "say" }, r.line), h("div", { class: "beads", role: "img", "aria-label": `认出 ${n} 个，共 ${t} 个` }, r.items.map((i) => h("i", { class: found.has(keyOf(r, i)) ? "on" : "" }))), h("p", { class: "soft" }, n === t ? "这一间全部认出来了。窗户的灯也亮了。" : n ? `还有 ${t - n} 个没认出来。` : "点画面里有小圆点的东西。"),
      up.length > 1 ? h("div", { class: "lift" }, h("span", {}, "电梯"), up.map((f) => h("button", { type: "button", class: "chip", "aria-current": f === V.f ? "true" : null, onclick: () => { SOUND.play("ding"); go(f.id); } }, h("small", {}, f.no), f.name))) : null,
      h("a", { class: "nlink", href: noteUrl(V.f), target: "_blank", rel: "noopener" }, h("span", {}, "整份笔记", h("small", {}, `${V.f.no} ${V.f.note.cn}`)), h("b", {}, "↗")));
    V.panel.scrollTop = 0;
  }
  function pick(r, id, from) {
    const it = r.items.find((i) => i.id === id); if (!it) return; stop(); bubble?.remove(); const el = V.els[r.id], g = el.querySelector(`.o[data-o="${id}"]`), b = el.querySelector(`.hot[data-id="${id}"]`), same = V.now === it; V.now = it; V.room = r;
    frame(g, (+g.dataset.f + 1) % Math.max(1, frames(g))); hop(g); SOUND.play("tap"); V.strip.querySelectorAll(".hot.on").forEach((x) => x.classList.remove("on")); b.classList.add("on");
    const s = V.strip, bx = el.offsetLeft + b.offsetLeft + b.offsetWidth / 2 - s.scrollLeft; if (from || bx < 70 || bx > s.clientWidth - 70) s.scrollTo({ left: el.offsetLeft + b.offsetLeft + b.offsetWidth / 2 - s.clientWidth / 2, behavior: calm.matches || (from && !same) ? "auto" : "smooth" });
    if (same && !from) return; const key = keyOf(r, it); if (location.hash.slice(1) !== key) history.replaceState(null, "", "#" + key);
    const card = h("div", { class: "card" }, h("p", { class: "say", tabindex: "-1" }, it.say));
    if (it.play) { const box = h("div", { class: "play" }); const k = { later: (f, ms) => timers.push(setTimeout(f, ms)), every: (f, ms) => timers.push(setInterval(f, ms)), stop }; PLAY[it.play](box, k); card.append(box); }
    const ask = h("button", { type: "button", class: "ask", onclick: () => { ask.replaceWith(answer(r, it)); const fresh = !found.has(key); found.add(key); b.classList.add("got"); save(); drawBar(); SOUND.play(fresh ? (inRoom(r) === r.items.length ? "done" : "find") : "tap"); card.querySelector(".term").focus({ preventScroll: true }); if (V.panel.scrollHeight > V.panel.clientHeight) card.querySelector(".ans").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" }); } }, "这叫什么？");
    card.append(ask); const n = r.items.indexOf(it), turn = (d) => pick(r, r.items[(n + d + r.items.length) % r.items.length].id, true);
    V.panel.replaceChildren(h("div", { class: "head" }, h("p", { class: "where" }, r.title), h("span", { class: "gap" }), h("span", { class: "soft" }, `${n + 1} / ${r.items.length}`), ib("back", "上一个", () => turn(-1)), ib("next", "下一个", () => turn(1)), h("button", { type: "button", class: "ib", "aria-label": "合上", onclick: () => idle(r) }, "×")), card); V.panel.scrollTop = 0;
  }
  function answer(r, it) {
    const f = V.f, sec = f.note.secs[it.sec];
    return h("div", { class: "ans" }, h("h2", { class: "term", tabindex: "-1" }, it.term), h("p", { class: "cn" }, it.cn), h("p", {}, it.def), it.cau ? h("p", { class: "cau" }, it.cau) : null,
      h("div", { class: "links" }, h("a", { class: "nlink", href: noteUrl(f, it.sec), target: "_blank", rel: "noopener" }, h("span", {}, "笔记的这一节", h("small", {}, `${f.no} · ${it.sec}. ${sec[0]}`)), h("b", {}, "↗")), h("a", { class: "nlink thin", href: noteUrl(f), target: "_blank", rel: "noopener" }, h("span", {}, "整份笔记", h("small", {}, `${f.no} ${f.note.cn}`)), h("b", {}, "↗"))));
  }

  // ================= 图书馆（目录） =================
  function book() {
    where = "book"; document.title = "图书馆 · 心理学街"; app.className = "at-book"; let q = "", no = "", all = false;
    const list = h("div", { class: "shelf" }), inp = h("input", { type: "search", placeholder: "找一件事，或一个学名", "aria-label": "找一件事，或一个学名", oninput: () => { q = inp.value.trim().toLowerCase(); draw(); } });
    const nos = [...new Set(FLOORS.map((f) => f.no))].sort(), chips = h("div", { class: "row tabs" }, [["", "全部"], ...nos.map((n) => [n, `${n} ${NOTES[n].cn}`])].map(([v, t]) => h("button", { type: "button", class: "chip", "aria-pressed": String(v === no), onclick: (e) => { no = v; chips.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === e.currentTarget)); draw(); } }, t)));
    const tog = h("input", { type: "checkbox", onchange: () => { all = tog.checked; draw(); } });
    const draw = () => { let n = 0; list.replaceChildren(...nos.filter((x) => !no || x === no).map((x) => { const fs = FLOORS.filter((f) => f.no === x), rooms = fs.flatMap((f) => f.rooms.map((r) => [f, r])).map(([f, r]) => [f, r, r.items.filter((i) => !q || [i.say, i.term, i.cn].join(" ").toLowerCase().includes(q))]).filter((a) => a[2].length); if (!rooms.length) return null; n++;
      return h("section", {}, h("header", {}, h("h2", {}, h("small", {}, x), NOTES[x].cn), h("a", { href: noteUrl(fs[0]), target: "_blank", rel: "noopener" }, "整份笔记 ↗")), rooms.map(([f, r, items]) => h("div", { class: "rm" }, h("h3", {}, r.title), h("ul", {}, items.map((i) => { const ok = all || found.has(keyOf(r, i)); return h("li", { class: ok ? "ok" : "" }, h("button", { type: "button", onclick: () => enter(keyOf(r, i)) }, ok ? h("b", {}, i.term, h("small", {}, i.cn)) : null, h("span", {}, i.say)), ok ? h("a", { href: noteUrl(f, i.sec), target: "_blank", rel: "noopener", "aria-label": `${i.term}：看笔记第 ${i.sec} 节` }, `第 ${i.sec} 节 ↗`) : null); }))))); }).filter(Boolean)); if (!n) list.append(h("p", { class: "soft" }, "没有找到。换一个词试试。")); };
    app.replaceChildren(h("div", { class: "book in" }, h("h1", {}, "图书馆"), h("p", {}, `认出了 ${found.size} 个，共 ${total} 个。还没认出来的，只写着发生了什么事。`), h("div", { class: "find" }, inp, h("label", { class: "tog" }, tog, "学名全部显示")), chips, list, h("p", { class: "soft foot" }, "内容整理自我的 PSY111 课堂笔记。角色来自 Human101。", h("a", { href: HOME }, "去我的个人网站"))));
    drawBar(h("button", { type: "button", class: "ib wide", onclick: () => { SOUND.play("shut"); go(""); }, html: `${icon("back")}<b>回街上</b>` })); draw(); scrollTo(0, 0); listen(window, "keydown", (e) => e.key === "Escape" && go(""));
  }

  // ---------- 换画面 ----------
  const clean = () => { stop(); undo.forEach((f) => f()); undo = []; bubble?.remove(); V = null; };
  function route() { const [a, b, c] = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/"), f = FLOORS.find((x) => x.id === a); if (f) return floor(f, b, c); clean(); a === "book" ? book() : street(); }
  addEventListener("hashchange", () => { route(); if (where !== "floor" || !V?.now) app.focus({ preventScroll: true }); });
  document.body.classList.toggle("dark", mem.night); SOUND.track(mem.night ? "night" : "day"); route(); SOUND.start(); void alive;
})();
