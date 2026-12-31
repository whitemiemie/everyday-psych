// 检查：每个概念都有画、每幅画都有内容、章节编号在笔记里找得到、小游戏都存在、大白话里没有漏出学名。
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."); globalThis.window = globalThis;
const run = (f) => { if (fs.existsSync(path.join(root, f))) (0, eval)(fs.readFileSync(path.join(root, f), "utf8")); };
["draw/props.js", "draw/kit.js", "draw/trace.js", "draw/who.js", "data/a.js", "data/b.js", "data/c.js", "data/notes.js", "rooms/1.js", "rooms/2.js", "rooms/3.js"].forEach(run);
let bad = 0; const say = (...x) => { bad++; console.log("✗", ...x); };
const plays = fs.existsSync(path.join(root, "play.js")) ? fs.readFileSync(path.join(root, "play.js"), "utf8") : null;
for (const r of ROOMS) { const key = r.floor + "/" + r.id, art = ART[key]; if (!art) { say("没有画", key); continue; }
  let s; try { s = art(); } catch (e) { say(key, e.message); continue; } if (/NaN|undefined/.test(s)) say(key, "画里有 NaN/undefined");
  const ids = [...s.matchAll(/data-o="([^"]+)"/g)].map((m) => m[1]);
  for (const i of r.items) { if (ids.filter((x) => x === i.id).length !== 1) say(key, "画里没有（或重复）", i.id);
    const f = FLOORS.find((x) => x.id === r.floor); if (window.NOTES && !NOTES[f.no].secs[i.sec]) say(key, i.id, "笔记没有第", i.sec, "节");
    if (i.play && plays && !new RegExp(`\\n  ${i.play}[(:]`).test(plays)) say(key, "没有小游戏", i.play);
    for (const t of i.term.split(/[\/·(]| vs /)) if (t.trim().length > 4 && i.say.toLowerCase().includes(t.trim().toLowerCase())) say(key, i.id, "大白话里漏了学名"); }
  for (const x of ids) if (x[0] === "~" ? !EGGS[key]?.[x.slice(1)] : !r.items.some((i) => i.id === x)) say(key, "多出来的画", x); }
console.log(bad ? `${bad} 个问题` : `没有问题：${ROOMS.length} 个场景，${ROOMS.reduce((n, r) => n + r.items.length, 0)} 个概念`);
