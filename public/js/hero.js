/* Hero: letter reveal + scroll-pinned 3D product rotation (ported from the HYPEMAX home page) */
(function () {
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const lerp = (x, y, t) => x + (y - x) * t, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ez = (t) => (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2), R0 = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const STEPS = [["100%<br>AYURVEDIC", "Rooted in tradition.<br>Made with herbs."], ["NEEM · HALDI<br>PIPPALI · MANJISTHA", "Four classic herbs.<br>One formulation."], ["GMP<br>CERTIFIED", "Quality you can<br>check on the pack."], ["SASA<br>PIL PREVENTER", "प्रकृति का उपहार…<br>आयुर्वेद की शक्ति…"]], ANG = [0, 180, 360, 720], PC = ["#0a1f14", "#123d27", "#3a2a0a", "#0b2a1b"];
  function circ(s) { const p = $(".pin"); if (!p) return; if (R0) { p.style.setProperty("--pc", PC[s]); return; } const e = document.createElement("div"), r = document.createElement("div"); e.className = "cir"; r.className = "rg"; e.style.background = PC[s]; p.insertBefore(e, $(".nw")); p.insertBefore(r, $(".nw")); e.onanimationend = () => { p.style.setProperty("--pc", PC[s]); e.remove(); }; r.onanimationend = () => r.remove(); }
  function swap(el, h, ins) { if (ins || R0) { el.innerHTML = h; return; } el.style.cssText = "transition:translate .24s,opacity .24s;translate:0 -10px;opacity:0"; setTimeout(() => { el.innerHTML = h; el.style.cssText = "translate:0 14px;opacity:0"; void el.offsetWidth; el.style.cssText = "transition:translate .46s cubic-bezier(.22,1,.36,1),opacity .46s;translate:0 0;opacity:1"; }, 280); }
  function setStep(s, ins) { swap($("#inN"), "0" + (s + 1), ins); swap($("#inH"), STEPS[s][0], ins); swap($("#inC"), STEPS[s][1], ins); $$(".ic2 button").forEach((b, i) => b.classList.toggle("on", i === s)); }
  /* fit giant AYURVEDA headline to container width */
  function fitT() { const t = $("#hxT"), sp = t && t.firstElementChild; if (!sp) return; const W = t.clientWidth; sp.style.fontSize = "100px"; const w = sp.getBoundingClientRect().width; if (w) sp.style.fontSize = (100 * W / w) + "px"; }
  fitT(); addEventListener("resize", fitT); addEventListener("load", fitT); if (document.fonts) { document.fonts.load('800 100px "Inter Tight"').then(fitT, fitT); document.fonts.ready.then(fitT); document.fonts.addEventListener("loadingdone", fitT); }
  const src = $("#hA").getAttribute("src"), back = "/img/product-back.webp";
  const im = new Image(); im.onload = start; im.onerror = start; im.src = src;
  function start() {
    const ar = im.width && im.height ? im.width / im.height : .58; document.documentElement.style.setProperty("--ar", ar);
    const tr = document.createElement("div"); tr.id = "tr"; tr.innerHTML = `<img class="f" src="${src}" alt=""><img class="k" src="${back}" alt="">`; document.body.append(tr);
    const st = document.createElement("div"); st.id = "st"; const rn = (i) => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
    const pcs = [...Array(20)].map((_, i) => { const e = document.createElement("i"); e.className = "sp"; st.append(e); return { e, a: rn(i) * 6.283, ph: i / 20 + rn(i + 50) * .03, sp: (rn(i + 9) - .5) * 720, sz: .7 + rn(i + 3) * .7 }; }); document.body.append(st);
    const fig = $(".hx-vw"), c0 = $("#shop .pc .pimg img"); c0 && (c0.style.visibility = "hidden");
    $$(".ic2 button").forEach((b) => (b.onclick = () => { const S = $("#in").getBoundingClientRect(); scrollTo({ top: scrollY + S.top + (+b.dataset.s * .19 + .095) * (S.height - $(".pin").offsetHeight), behavior: "smooth" }); }));
    let ry = 0, from = 0, to = 0, t0 = -1e9, dur = 1, step = -1;
    const L = (u, v, t) => { const o = {}; for (const k in u) o[k] = lerp(u[k], v[k], t); return o; };
    function loop(now) {
      const sec = $("#in"); if (!sec || !sec.offsetParent) { tr.style.display = st.style.display = "none"; requestAnimationFrame(loop); return; } tr.style.display = st.style.display = "";
      const vh = innerHeight, vw = innerWidth, H = $("#hA").getBoundingClientRect(), S = sec.getBoundingClientRect(), B = $("#inBar").getBoundingClientRect(), N = $("#shop").getBoundingClientRect(), C = c0 && c0.getBoundingClientRect();
      const pv = $(".pin").offsetHeight || vh, p = cl(-S.top / Math.max(1, S.height - pv)), q = cl((p - .76) / .24), sn = Math.floor(Math.min(p, .759) / .19);
      if (sn !== step) { const first = step < 0; step = sn; from = ry; to = ANG[sn]; if (first || R0) { ry = from = to; setStep(sn, 1); circ(sn); } else { circ(sn); dur = 720 * cl(Math.abs(to - ry) / 180, .4, 2); t0 = now; setTimeout(() => setStep(sn), .38 * Math.min(dur, 720)); } }
      ry = now - t0 < dur ? lerp(from, to, -(Math.cos(Math.PI * (now - t0) / dur) - 1) / 2) : to;
      const fl = R0 ? 0 : Math.sin(now / 4600 * 6.283), bob = R0 ? 0 : Math.sin(now / 2600 * 6.283) * 6;
      const b = { x: B.left + B.width / 2, y: B.top + B.height / 2 + bob, h: B.height, rz: 8, ry: ry + 720 * q }, p1 = cl(scrollY / Math.max(1, scrollY + S.top)), p3 = cl((vh - N.top) / (.7 * vh));
      let s = L({ x: H.left + H.width / 2, y: H.top + H.height / 2, h: H.height, rz: 3, ry: 0 }, b, ez(p1)); if (fig) fig.style.opacity = 1 - cl(p1 * 7); if (p3 > 0 && C && C.height) s = L(s, { x: C.left + C.width / 2, y: C.top + C.height / 2, h: C.height * .9, rz: 0, ry: Math.round(b.ry / 360) * 360 }, ez(p3));
      const w = s.h * ar; tr.style.width = w + "px"; tr.style.height = s.h + "px"; tr.style.transform = `translate(${s.x - w / 2}px,${s.y - s.h / 2}px) perspective(1400px) rotateZ(${s.rz}deg) rotateY(${s.ry}deg)`;
      tr.style.zIndex = p3 >= 1 ? 1 : 5;
      const f = 1 - cl(4 * q); $$(".nw,.ihw,.ic2,.icap").forEach((e) => (e.style.opacity = f)); $(".dk").style.opacity = cl(3.5 * q) * .42;
      const R = .55 * Math.hypot(vw, vh), bs = .085 * Math.min(vw, vh), cy = B.top + B.height / 2;
      pcs.forEach((o) => { const t = cl((q - .45 * o.ph) / .55); if (R0 || q <= 0 || q >= 1 || t <= 0 || t >= 1) { o.e.style.opacity = 0; return; } const r = (.06 + t ** 1.5 * .95) * R; o.e.style.opacity = Math.sin(Math.PI * t) * cl(5 * q) * cl(6 * (1 - q)); o.e.style.transform = `translate(${vw / 2 + Math.cos(o.a) * r}px,${cy + Math.sin(o.a) * r * .8}px) translate(-50%,-50%) rotate(${o.sp * t}deg) scale(${(.2 + 1.7 * t) * o.sz * bs / 44})`; });
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
  if (!matchMedia("(pointer:coarse),(prefers-reduced-motion:reduce)").matches) { let tg = 0, cu = 0, raf = 0, last = 0; const mx = () => document.documentElement.scrollHeight - innerHeight;
    const st = (t) => { const dt = Math.min(50, t - last); last = t; cu += (tg - cu) * (1 - Math.exp(-dt / 120)); if (Math.abs(tg - cu) < .5) { scrollTo(0, tg); raf = 0; return; } scrollTo(0, cu); raf = requestAnimationFrame(st); };
    addEventListener("wheel", (e) => { if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.target.closest(".track")) return; e.preventDefault(); if (!raf) { tg = cu = scrollY; last = performance.now(); raf = requestAnimationFrame(st); } tg = Math.min(mx(), Math.max(0, tg + e.deltaY)); }, { passive: false });
    ["keydown", "pointerdown"].forEach((v) => addEventListener(v, () => { cancelAnimationFrame(raf); raf = 0; })); }
})();
