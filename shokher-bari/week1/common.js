const $ = id => document.getElementById(id);
const clamp = x => Math.max(0, Math.min(1, x));
const ramp = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, x) => a + (b - a) * x;
const eo = x => 1 - Math.pow(1 - x, 3);
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const back = x => { const c = 1.70158, c3 = c + 1; return 1 + c3 * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const pulse = (t, f = 6) => 0.5 + 0.5 * Math.sin(t * f);

// layers: [id, in, out, instant]
function runLayers(t, list) {
  for (const [id, a, b, inst] of list) {
    const el = $(id); if (!el) continue;
    const i = inst ? 1 : ramp(t, a, a + 0.3), o = 1 - ramp(t, b - 0.2, b);
    el.style.opacity = t < a ? 0 : Math.min(i, o);
    const s = el.classList.contains('badge') ? lerp(0.3, 1, back(i)) : lerp(0.8, 1, back(i));
    el.style.transform = `translateY(${(1 - eo(i)) * 50}px) scale(${s})`;
  }
}
function runCaps(t, caps) {
  const c = caps.find(c => t >= c[0] && t < c[1]);
  $('capText').textContent = c ? c[2] : '';
  $('cap').style.opacity = c ? 1 : 0;
}
function runEnd(t, start, list) {
  const e = ramp(t, start, start + 0.35);
  $('end').style.opacity = e;
  $('end').style.transform = `scale(${lerp(1.08, 1, eo(e))})`;
  for (const [id, a] of list) {
    const el = $(id), i = ramp(t, a, a + 0.35);
    el.style.opacity = i;
    el.style.transform = `translateY(${(1 - eo(i)) * 50}px) scale(${lerp(0.8, 1, back(i))})`;
  }
  $('brand').style.opacity = t < start ? 1 : 0;
}
function runFlash(t, times) {
  const f = times.reduce((m, x) => Math.max(m, 1 - Math.abs(t - x) / 0.12), 0);
  $('flash').style.opacity = clamp(f) * 0.8;
}
// camera: zoom z towards (cx,cy) in a 900x700 svg
function camera(svg, cx, cy, z) {
  const w = 900 / z, h = 700 / z;
  const x = Math.max(0, Math.min(900 - w, cx - w / 2)), y = Math.max(0, Math.min(700 - h, cy - h / 2));
  svg.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
}
// blend between camera targets: keys = [[time, cx, cy, z], ...]
function camAt(t, keys, dur = 0.7) {
  let cur = keys[0];
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (t >= k[0]) { const p = eio(ramp(t, k[0], k[0] + dur)); cur = [k[0], lerp(cur[1], k[1], p), lerp(cur[2], k[2], p), lerp(cur[3], k[3], p)]; }
  }
  return cur;
}
const show = (id, v) => { const el = document.getElementById(id); if (el) el.setAttribute('opacity', v); };
