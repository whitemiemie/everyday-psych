// 从个人网站的公开笔记读出每一节的标题，生成 data/notes.js（只读，不改笔记）。笔记的标题改了就重新跑一次。
import fs from "fs"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const here = path.dirname(fileURLToPath(import.meta.url)), site = process.argv[2] || path.join(here, "../../../whitemiemie.github.io"), dir = path.join(site, "src/content/notes/psy111");
const { default: Slugger } = await import(pathToFileURL(path.join(site, "node_modules/github-slugger/index.js")));
const cn = { "01": "心理学导论", "02–03": "人格", "04": "智力", "05": "动机与情绪", "06": "记忆", "07–08": "学习", "09": "语言与思维", "10": "神经细胞与突触", "11": "神经系统解剖", "12": "感觉与知觉" }, out = {};
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md")).sort()) {
  const [, a, b, title] = f.match(/^(\d\d)(?:-(\d\d))?[ -](.+)\.md$/), no = b ? `${a}–${b}` : a, s = new Slugger(), secs = {};
  for (const m of fs.readFileSync(path.join(dir, f), "utf8").replace(/```[\s\S]*?```/g, "").matchAll(/^#{1,6} (.+)$/gm)) {
    const text = m[1].replace(/`/g, "").trim(), id = s.slug(text), n = text.match(/^(\d+)\. (.+)$/);
    if (n && m[0].startsWith("### ")) secs[n[1]] = [m[1].replace(/^\d+\. /, "").replace(/\s*`[^`]*`/g, "").replace(/（Part \d）/, "").trim(), id];
  }
  out[no] = { en: title, cn: cn[no], slug: new Slugger().slug(f.replace(".md", "")), secs };
}
fs.writeFileSync(path.join(here, "../data/notes.js"), "// 自动生成：node tools/notes-map.mjs。不要手改。\nwindow.NOTES_BASE = \"https://whitemiemie.github.io/zh/notes/psy111/\";\nwindow.NOTES = " + JSON.stringify(out, null, 1) + ";\n");
console.log(Object.entries(out).map(([k, v]) => `${k} ${v.slug} ${Object.keys(v.secs).length} 节`).join("\n"));
