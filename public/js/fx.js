/* FX: scroll progress, header state, hero spotlight, count-up, stagger, magnetic buttons */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const R0 = matchMedia("(prefers-reduced-motion:reduce)").matches, fine = matchMedia("(pointer:fine)").matches;
  let bar = $("#sp"); if (!bar) { bar = document.createElement("div"); bar.id = "sp"; document.body.append(bar); }
  const onS = () => { const m = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${m > 0 ? Math.min(1, scrollY / m) : 0})`; const t = $(".top"); t && t.classList.toggle("sc", scrollY > 20); document.body.classList.toggle("scr", scrollY > innerHeight * .45); };
  addEventListener("scroll", onS, { passive: true }); onS();
  if (fine && !R0) {
    document.addEventListener("pointermove", (e) => {
      const h = $(".hero"); if (h) { const r = h.getBoundingClientRect(); h.style.setProperty("--mx", e.clientX - r.left + "px"); h.style.setProperty("--my", e.clientY - r.top + "px"); }
      $$(".btn.lg").forEach((b) => { const r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); b.style.translate = Math.hypot(dx, dy) < 90 ? `${dx * .18}px ${dy * .25}px` : ""; });
    }, { passive: true });
  }
  document.addEventListener("pointermove", (e) => { const c = e.target.closest && e.target.closest(".card"); if (c) { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); } }, { passive: true });
  function count(el) { const n = +el.dataset.count, suf = el.dataset.suf || "", t0 = performance.now(); (function f(t) { const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(n * (1 - (1 - p) ** 3)) + suf; if (p < 1) requestAnimationFrame(f); })(t0); }
  function init() {
    $$(".sh h2").forEach((h) => { if (h.dataset.sp) return; h.dataset.sp = 1; h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span class="wd" style="--w:${i}"><span>${w}</span></span>`).join(" "); });
    $$(".ticks").forEach((u) => [...u.children].forEach((l, i) => l.style.setProperty("--k", i)));
    $$(".grid").forEach((g) => [...g.children].forEach((c, i) => c.style.setProperty("--k", i)));
    const h = $(".hero"); if (h && !$(".spot", h)) { const s = document.createElement("div"); s.className = "spot"; h.prepend(s); }
    const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { R0 ? (x.target.textContent = x.target.dataset.count + (x.target.dataset.suf || "")) : count(x.target); io.unobserve(x.target); } }), { threshold: .6 });
    $$("[data-count]").forEach((e) => io.observe(e)); onS();
  }
  const ld = $("#ld"); if (ld) { document.body.classList.add("ldg"); const done = () => { ld.style.opacity = 0; document.body.classList.remove("ldg"); setTimeout(() => ld.remove(), 700); }, go = () => setTimeout(done, Math.max(0, 500 - performance.now())); document.readyState === "complete" ? go() : addEventListener("load", go); setTimeout(done, 1800); }
  document.addEventListener("click", (e) => { if (e.target.closest(".cue")) { const t = $("#in"); t && t.scrollIntoView({ behavior: "smooth" }); } });
  window.FXinit = init; init();
})();
