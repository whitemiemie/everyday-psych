// 声音：短音效现场合成；背景音乐两首（白天 / 晚上）。两样都默认打开，会记住开关。
(function () {
  const KEY = "everyday-psych.sound", state = { fx: true, music: true }; let ac = null, now = null, want = "day";
  try { Object.assign(state, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* 读不到就用默认 */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 无痕模式 */ } };
  const ctx = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); return ac; };
  function tone(f, dur = .38, { type = "sine", vol = .07, at = 0 } = {}) {
    try { const c = ctx(), o = c.createOscillator(), v = c.createGain(), t = c.currentTime + .01 + at; o.type = type; o.frequency.value = f; v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(Math.max(.0002, vol), t + .015); v.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(v).connect(c.destination); o.start(t); o.stop(t + dur + .02); } catch (e) { /* 没有声音也能用 */ }
  }
  const FX = { tap: [523], open: [392, 523], shut: [523, 392], find: [523, 659, 784], done: [523, 659, 784, 1047], ding: [1175, 1568], no: [262, 220], pop: [880], horn: [330, 262, 330], step: [440, 587] };
  const play = (n) => state.fx && (FX[n] || FX.tap).forEach((f, i) => tone(f, .34, { at: i * .085, type: n === "horn" ? "triangle" : "sine" }));
  const tracks = {};
  const track = (n) => tracks[n] || (tracks[n] = Object.assign(new Audio(`audio/${n}.m4a`), { loop: true, preload: "none", volume: 0 }));
  function fade(a, to) { clearInterval(a.t); a.t = setInterval(() => { const d = to - a.volume; if (Math.abs(d) < .03) { a.volume = to; clearInterval(a.t); if (!to) a.pause(); } else a.volume += Math.sign(d) * .025; }, 50); }
  const VOL = .75, tell = () => window.SOUND?.changed?.();
  // now = 正在放的那首。浏览器不准放的时候 now 会变回空，下一次点击再试
  function sync() {
    const next = state.music && !document.hidden ? track(want) : null; if (next === now) return;
    if (now) fade(now, 0); now = next; if (now) { const a = now; a.play().then(() => a === now && fade(a, VOL)).catch(() => { if (a === now) { now = null; tell(); } }); }
  }
  document.addEventListener("visibilitychange", sync);
  // 上次开着音乐的话，等第一次点击再继续放（浏览器不准自动播放）；点音乐按钮的那一下交给按钮自己
  const wake = (e) => { if (!state.music || now || e.target.closest?.('[aria-label$="音乐"], .title .chip')) return; sync(); tell(); };
  document.addEventListener("click", wake); document.addEventListener("pointerup", wake); document.addEventListener("keydown", wake);
  // 一打开就试着放；浏览器不准的话，等第一次点击（浏览器的规定，网页绕不过去）
  window.SOUND = { start() { sync(); tell(); }, get music() { return state.music; }, play, tone, get fx() { return state.fx; }, get on() { return state.music && !!now; }, setMusic(v) { state.music = v; save(); sync(); tell(); }, setFx(v) { state.fx = v; save(); }, track(n) { want = n; if (now) sync(); } };
})();
