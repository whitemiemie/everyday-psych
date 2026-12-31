// 会摆姿势的角色。头、脸、身体都是从 Human101 定稿图描出来的（draw/trace.js），
// 只有「抬手、坐下、走路」这些定稿图里没有的姿势，才用这里的线条补，形状照定稿图的手脚。
// who("tato", x, y, h, { look, l, r, pose, mood, back })
//   x = 中线，y = 脚底（坐着时 = 坐的那个面），h = 站着的身高
//   look -1（看左）~ 1（看右）；l / r = 左手 / 右手（画面上的左右）抬起的角度，0 垂下，90 平举，160 举高
//   pose: stand | sit | walk | lie；mood: ok happy sad shock cry angry sleep dead chew wink cross（抱手）
(function () {
  const { INK, C } = window.KIT, TR = window.TRACE;
  const SKIN = { tato: "#e6cca2", tofu: "#fbf7ec", npc: "#eeeade", moss: "#80b05a" };
  const FILL = { white: "#fff", plum: "#a583e0", yellow: "#f4d35e", lens: "#fdf8ea", ring: "#7a5546", pink: "#eea19c", tear: "#9fd2f3", lip: "#d9857a", tongue: "#eb9691" };

  function who(name, x, y, h, o = {}) {
    const k = h / 100, sk = o.col || SKIN[name], look = o.look || 0, mood = o.mood || "ok", pose = o.pose || "stand";
    // 原图的线宽是身高的 1.15%；角色画得小的时候补粗一点，免得比家具的线细太多
    const W = Math.max(1.2 * k, 2.3) / k, thin = W * .78, extra = Math.max(0, W - 1.2) * 20;
    const p = (d, f = "none", w = W, s = INK) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w.toFixed(2)}"/>`;
    const e = (cx, cy, rx, ry, f, w = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${w ? INK : "none"}" stroke-width="${w.toFixed(2)}"/>`;
    // 取一块描好的部件
    const t = (key, tf = "") => TR[key] ? `<g transform="${tf}${tf ? " " : ""}scale(.05)">` + TR[key].map(([l, d]) => `<path fill-rule="evenodd" fill="${l === "ink" ? INK : l === "skin" ? sk : name === "tofu" && l === "lip" ? "#8a5148" : FILL[l]}" stroke="${l === "ink" && extra ? INK : "none"}" stroke-width="${extra.toFixed(0)}" d="${d}"/>`).join("") + "</g>" : "";
    const wrap = (inner) => {
      const lie = pose === "lie" ? ` rotate(${o.lieDir === 1 ? 90 : -90}) translate(0 19)` : "";
      return `<g class="who ${name} ${pose} ${o.cls || ""}" transform="translate(${x} ${+(y + (pose === "sit" ? 5 * k : 0)).toFixed(1)}) scale(${+k.toFixed(4)})${lie}"><g class="bob">${inner}</g></g>`;
    };
    const mouth = (mx, my) => ({
      happy: p(`M${mx - 4.4},${my - 1} Q${mx},${my + .4} ${mx + 4.4},${my - 1} Q${mx + 3.4},${my + 4.6} ${mx},${my + 4.6} Q${mx - 3.4},${my + 4.6} ${mx - 4.4},${my - 1} Z`, "#8a5148", thin) + p(`M${mx - 2.2},${my + 3.4} q2.2,-1.8 4.4,0`, "none", thin * .9, "#eb9691"),
      shock: e(mx, my + 1.6, 2, 2.9, "#8a5148", thin), sad: p(`M${mx - 3},${my + 1.4} q3,-2.8 6,0`, "none", thin), cry: p(`M${mx - 4},${my + 3} q4,-6 8,0 q-4,1.6 -8,0 Z`, "#d9857a", thin),
      angry: p(`M${mx - 3},${my + 1} q3,-2 6,0`, "none", thin), sleep: e(mx, my + 1, 1.6, 1.3, "#8a5148", thin * .8), chew: p(`M${mx - 3},${my} q1.5,2 3,0 q1.5,-2 3,0`, "none", thin),
    }[mood] || p(`M${mx - 2.4},${my} h4.8`, "none", W));
    const brow = (cx, cy, s) => p({ sad: `M${cx - 3 * s},${cy - 1.2} Q${cx},${cy - 1} ${cx + 3 * s},${cy + 1.6}`, cry: `M${cx - 3 * s},${cy - 1.2} Q${cx},${cy - 1} ${cx + 3 * s},${cy + 1.6}`, angry: `M${cx - 3.6 * s},${cy + 2.2} L${cx + 3.6 * s},${cy - 1.4}`, shock: `M${cx - 3},${cy - 2} q3,-2.4 6,0` }[mood] || `M${cx - 2.8},${cy} q2.8,-1.8 5.6,0`, "none", thin);
    const lids = (gx, cy, r) => [-1, 1].map((s) => p(`M${s * gx - r},${cy} q${r},${r * .75} ${r * 2},0`, "none", W)).join("");
    const cheek = (gx, cy) => p(`M${-gx},${cy} l-2.6,2.6 M${-gx + 3},${cy + .8} l-2.6,2.6 M${gx},${cy} l2.6,2.6 M${gx - 3},${cy + .8} l2.6,2.6`, "none", thin, FILL.pink);
    const side = look > 0 ? 1 : -1, turned = Math.abs(look) >= .45;

    // ---------- Moss：一整颗毛球 ----------
    if (name === "moss") {
      const free = o.l !== undefined || o.r !== undefined;
      const sitY = "";
      if (o.back) return wrap(t("mossB.H", sitY) + (o.hold || ""));
      if (!free && turned && (mood === "ok" || mood === "angry")) { const f = sitY + (side < 0 ? "scale(-1 1)" : ""); return wrap(t("moss3.H", f) + t("moss3.F", f) + (o.hat || "") + (o.hold || "")); }
      if (!free && (mood === "ok" || mood === "angry")) return wrap(t("moss.H", sitY) + t("moss.F", sitY) + (o.hat || "") + (o.hold || ""));
      const f = { happy: "mossCute", chew: "mossCute", shock: "mossShock", sad: "mossBored", cry: "mossBored", dead: "mossMeme" }[mood] || "moss";
      const shift = sitY + `translate(${(look * 6).toFixed(1)} 0)`;
      const face = mood === "sleep" ? `<g transform="${shift}">` + lids(18, -48, 8) + mouth(0, -37) + e(-26, -34, 1.5, 1.5, INK) + e(26, -34, 1.5, 1.5, INK) + "</g>" : t(f + ".F", shift);
      const arm = (s, a) => `<g transform="${sitY}translate(${s * 36} -34) rotate(${-s * a})"><path d="M-4,-1 C-5.4,5 -5.6,10 -4,13 Q-2.6,16 0,14.4 Q3,16 4.2,12.6 C5.4,9 5,4 4,-1" fill="${sk}" stroke="${INK}" stroke-width="${W.toFixed(2)}"/></g>`;
      const paws = !free && mood !== "sleep" ? [-1, 1].map((s) => p(`M${s * 27 - 4},-30 C${s * 27 - 6},-20 ${s * 27 - 4},-15 ${s * 27},-15 C${s * 27 + 4},-15 ${s * 27 + 6},-20 ${s * 27 + 4},-30`, "none", thin)).join("") : "";
      return wrap(t("mossCute.H", sitY) + face + `<g transform="${sitY}">${paws}</g>` + (o.hat || "") + (free ? arm(-1, o.l ?? 25) + arm(1, o.r ?? 25) : "") + (o.hold || ""));
    }

    // ---------- 头 ----------
    // 头转过去：四分之三侧面用定稿的转身图。Tato 左右各有一张（白花在左、紫花在右，不能镜像）
    const v3 = !o.back && turned && pose !== "walk", vs = !o.back && pose === "walk" && name !== "npc";
    const mir = side < 0 ? "scale(-1 1)" : "";
    let HK, HT = "";
    if (o.back) HK = { tato: "tatoB", tofu: "tofuB", npc: "npc" }[name];
    else if (name === "tato") HK = vs ? (side < 0 ? "tatoSL" : "tatoSR") : v3 ? (side < 0 ? "tatoL" : "tatoR") : "tato";
    else if (name === "tofu") { HK = vs ? "tofuSR" : v3 ? "tofuR" : "tofu"; if (vs || v3) HT = mir; }
    else HK = "npc";
    const dx = +(v3 ? side * 7 : look * 7).toFixed(1), FT = v3 ? `translate(${dx} 0) scale(.94 1)` : dx ? `translate(${dx} 0)` : "";
    const at = (inner) => `<g transform="${FT}">${inner}</g>`;
    let face = "";
    if (o.back) face = "";
    else if (vs) face = t(HK + ".F", HT);
    else if (name === "npc") {
      const g = 13.3, ey = -66;
      if (mood === "dead") face = t("npcMeme.F", FT);
      else face = `<g transform="translate(${(look * (turned ? 11 : 8)).toFixed(1)} 0)${turned ? " scale(.9 1)" : ""}">` + (mood === "sleep" ? lids(g, ey, 3.2) : mood === "happy" ? [-1, 1].map((s) => p(`M${s * g - 3},${ey + 1} q3,-4.4 6,0`, "none", W)).join("") : e(-g, ey, 2.4, mood === "shock" ? 3.6 : 2.95, INK) + e(g, ey, 2.4, mood === "shock" ? 3.6 : 2.95, INK)) + (mood === "ok" || mood === "sleep" || mood === "happy" || mood === "chew" ? "" : brow(-g, -74.5, -1) + brow(g, -74.5, 1)) + mouth(0, -59) + (mood === "cry" ? [-1, 1].map((s) => p(`M${s * g - 1.8},-61 V-51 q1.8,3 3.6,0 V-61 Z`, FILL.tear, thin * .7)).join("") : "") + "</g>";
    } else if (name === "tato") {
      const base = HK, own = base === "tato" ? (dx ? `translate(${dx} 0)` : "") : "", mx = base === "tato" ? dx : side * 8.6;
      if (mood === "cry") face = t("tatoCry.F", FT);
      else if (mood === "dead") face = t("tatoMeme.F", FT);
      else {
        const g = 14, cy = -63.8, plain = mood === "ok" || mood === "happy" || mood === "chew" || mood === "sleep";
        face = t(base + ".F", own) + (plain ? t(base + ".brow", own) : at(brow(-g, -78.5, -1) + brow(g, -78.5, 1))) + (mood === "ok" ? t(base + ".mouth", own) : mouth(mx, -52.4));
        if (mood === "shock") face += at([-1, 1].map((s) => e(s * g, cy, 5.6, 6, INK) + e(s * g - 1, cy - 1.9, 2.5, 2.5, "#fff") + e(s * g - 2.4, cy + 2.8, 1.1, 1.1, "#fff") + e(s * g + 2, cy + 2.2, .8, .8, "#fff")).join(""));
        if (mood === "sleep") face += at(lids(g, cy + .5, 4));
      }
    } else {
      const f = { happy: "tofuHappy", wink: "tofuWink", shock: "tofuShock", sad: "tofuSad", cry: "tofuSad", angry: "tofuAngry", cross: "tofuAngry", dead: "tofuMeme", chew: "tofuKiss" }[mood];
      if (mood === "sleep") face = at(brow(-13, -77, -1) + brow(13, -77, 1) + lids(13, -62, 8) + mouth(0, -54) + cheek(25, -54));
      else if (f) face = t(f + ".F", FT) + (mood === "cry" ? at([-1, 1].map((s) => p(`M${s * 14 - 2.2},-54 V-45 q2.2,3.4 4.4,0 V-54 Z`, FILL.tear, thin * .7)).join("")) : "");
      else face = HK === "tofu" ? t("tofu.F", dx ? `translate(${dx} 0)` : "") : t("tofuR.F", HT);
    }
    const head = `<g class="head">` + t(HK + ".H", HT) + face + (o.hat || "") + "</g>";

    // ---------- 身体 ----------
    const given = (v) => v !== undefined && (v < 18 || v > 48), hang = !given(o.l) && !given(o.r);
    const la = o.l ?? 42, ra = o.r ?? 42, up = (a) => a > 100;
    const arm = (s, a) => `<g class="arm ${s < 0 ? "l" : "r"}" transform="translate(${s * (a > 100 ? 15.5 : 12.5)} ${a > 100 ? -31.5 : -35.6}) rotate(${-s * a})"><path d="${a > 100 ? "M-4.6,1.5 C-5,7 -5.8,12 -4.6,16.8 C-3.2,20.8 3.2,20.8 4.6,16.8 C5.8,12 5,7 4.6,1.5" : "M-3.4,1.5 C-4.6,6 -6,12 -4.6,16.4 C-3.2,20.4 3,20.4 4.6,16.4 C6,12 4.6,6 3.4,2"}" fill="${sk}" stroke="${INK}" stroke-width="${W.toFixed(2)}"/></g>`;
    if (pose === "walk") {
      const f = side < 0 ? ` transform="scale(-1 1)"` : "";
      if (name === "npc") { // 路人走路：正面身体，两条腿轮流抬
        const lg = (s, q) => `<g class="leg ${q}">${p(`M${s * 17},-12 L${s * 17},-2.4 Q${s * 17},.3 ${s * 14},.3 H${s * 9.4} Q${s * 6.8},.3 ${s * 6.6},-2 L${s * 5.4},-9`, sk)}</g>`;
        return wrap(lg(-1, "l") + lg(1, "r") + p("M-11,-47 C-14,-36 -18.8,-27 -19.4,-18 C-19.8,-9 -14,-6.4 0,-6.4 C14,-6.4 19.8,-9 19.4,-18 C18.8,-27 14,-36 11,-47", sk) + (o.wear || "") + arm(-1, la) + arm(1, ra) + head + (o.hold || ""));
      }
      const leg = (q) => `<g class="leg ${q}">${p("M-6.6,-13 L-5,-2 Q-5,.3 -2.4,.3 H4.6 Q7,.3 7,-2 L6.4,-12 Z", sk)}</g>`;
      return wrap(`<g${f}>` + leg("l") + leg("r") + p("M-9.6,-47 C-10,-35 -17,-28 -16.4,-19 C-15.8,-11 -8,-9 0,-9 C9,-9 16.8,-11 17,-19 C17.2,-28 10.4,-35 9.2,-47", sk) + p("M-6.4,-33 C-7.4,-25 -6,-19 -1.4,-19 C3.2,-19 4.6,-25 4,-33", "none", W) + "</g>" + (o.wear || "") + head + (o.hold || ""));
    }
    let body;
    if (pose === "sit") {
      const leg = (s) => p(`M${s * 4.4},-7.4 C${s * 2.6},-3 ${s * 3},4 ${s * 9.6},4 C${s * 16.4},4 ${s * 18},-3 ${s * 15.6},-7.6`, sk);
      body = p("M-11,-47 C-14,-36 -19.4,-26 -19.8,-15 C-20,-5 -16,-1.6 -9,-1.6 H9 C16,-1.6 20,-5 19.8,-15 C19.4,-26 14,-36 11,-47", sk) + (o.wear || "") + leg(-1) + leg(1) + (up(la) ? "" : arm(-1, la)) + (up(ra) ? "" : arm(1, ra));
    } else if (mood === "cross" && !o.back) body = t("tofuAngry.B", name === "npc" ? "translate(0 -2) scale(1 1.05)" : "");
    else if (hang && (pose === "stand" || pose === "lie")) body = t((o.back ? { tato: "tatoB", tofu: "tofuB", npc: "npc" }[name] : { tatoL: "tatoL", tatoR: "tatoR", tofuR: "tofuR" }[HK] || name) + ".B", HK === "tofuR" ? HT : "") + (o.wear || "");
    else body = p("M-11,-47 C-14,-36 -18.8,-27 -19.4,-18 C-19.6,-13 -17.8,-9 -17.2,-3 Q-17,.3 -14,.3 H-10 Q-7.6,.3 -7.4,-2 L-6.4,-6.6 Q0,-5.6 6.4,-6.6 L7.4,-2 Q7.6,.3 10,.3 H14 Q17,.3 17.2,-3 C17.8,-9 19.6,-13 19.4,-18 C18.8,-27 14,-36 11,-47", sk) + p("M-8.6,-7.4 Q0,-5.4 8.6,-7.4", "none", W) + (o.wear || "") + (up(la) ? "" : arm(-1, la)) + (up(ra) ? "" : arm(1, ra));
    const over = !hang || pose === "sit" ? (up(la) ? arm(-1, la) : "") + (up(ra) ? arm(1, ra) : "") : "";
    return wrap(body + head + over + (o.hold || ""));
  }
  // 摊成一滩的 Tato（定稿的「土豆泥」）
  who.mash = (x, y, h) => `<g transform="translate(${x} ${y}) scale(${h / 100})"><g transform="scale(.05)">` + ["H", "F"].map((q) => (TR["tatoMash." + q] || []).map(([l, d]) => `<path fill-rule="evenodd" stroke="none" fill="${l === "ink" ? INK : l === "skin" ? SKIN.tato : FILL[l]}" d="${d}"/>`).join("")).join("") + "</g></g>";
  // 小配件：坐标跟着角色（身高 = 100）
  who.scarf = (col = C.leaf) => `<path d="M-21,-41 Q0,-33 21,-41 L20,-35.4 Q0,-28 -20,-35.4 Z" fill="${col}" stroke="${INK}" stroke-width="1.5"/><path d="M-1,-33 C-6,-31 -8,-26 -8.4,-22 C-4,-22 -1,-25 0,-29 C1,-25 4,-22 8.4,-22 C8,-26 6,-31 1,-33 Z" fill="${col}" stroke="${INK}" stroke-width="1.5"/><ellipse cx="0" cy="-33.4" rx="3" ry="2.6" fill="${col}" stroke="${INK}" stroke-width="1.5"/>`;
  who.cap = (col = C.coral) => `<path d="M-31,-82 C-30,-105 -14,-109 0,-109 C15,-109 30,-105 31,-82 Q0,-90 -31,-82 Z" fill="${col}" stroke="${INK}" stroke-width="1.6"/><path d="M4,-86.6 C16,-88 30,-86 44,-79 Q46,-76 42,-76 C28,-80 14,-81 2,-80 Z" fill="${col}" stroke="${INK}" stroke-width="1.6"/><path d="M0,-109 v-2.4 M-14,-105 Q-17,-96 -17,-86" fill="none" stroke="${INK}" stroke-width="1.4"/>`;
  who.chef = () => `<path d="M-20,-86 L-21,-97 C-36,-98 -31,-116 -16,-112 C-11,-123 11,-123 16,-112 C31,-116 36,-98 21,-97 L20,-86 Q0,-91 -20,-86 Z" fill="${C.white}" stroke="${INK}" stroke-width="1.6"/><path d="M-20.6,-93 Q0,-98 20.6,-93 M-9,-98 v-6 M9,-98 v-6" fill="none" stroke="${INK}" stroke-width="1.3"/>`;
  who.halo = () => `<ellipse cx="0" cy="-110" rx="18" ry="5" fill="none" stroke="${INK}" stroke-width="5.4"/><ellipse cx="0" cy="-110" rx="18" ry="5" fill="none" stroke="${C.yellow}" stroke-width="2.8"/>`;
  who.horns = () => `<path d="M-24,-91 q-7,-10 -1,-17 q2,8 11,11 Z M24,-91 q7,-10 1,-17 q-2,8 -11,11 Z" fill="${C.coral}" stroke="${INK}" stroke-width="1.6"/>`;
  who.tie = (col = C.navy) => `<path d="M-3,-38 H3 L2,-34 L5,-18 L0,-13 L-5,-18 L-2,-34 Z" fill="${col}" stroke="${INK}" stroke-width="1.5"/>`;
  who.apron = (col = C.mint) => `<path d="M-10,-36 Q0,-33 10,-36 L16,-25 Q18,-17 16.4,-9 Q0,-5 -16.4,-9 Q-18,-17 -16,-25 Z" fill="${col}" stroke="${INK}" stroke-width="1.5"/><path d="M-8,-20 h16 v5 q0,4 -4,4 h-8 q-4,0 -4,-4 Z" fill="none" stroke="${INK}" stroke-width="1.2"/>`;
  who.hair = (col = C.dark) => `<path d="M-38.6,-64 C-41,-90 -21,-103.5 0,-103.5 C21,-103.5 41,-90 38.6,-64 C33,-70 30,-77 27.4,-84 C19,-80 9,-82 3,-88 C-6,-80 -18,-79 -27.4,-83 C-29,-76 -33,-70 -38.6,-64 Z" fill="${col}" stroke="${INK}" stroke-width="1.6"/>`;
  who.bun = (col = C.grey) => `<path d="M-10,-106 C-12,-119 12,-119 10,-106 Z" fill="${col}" stroke="${INK}" stroke-width="1.6"/>` + who.hair(col);
  window.WHO = who;
})();
