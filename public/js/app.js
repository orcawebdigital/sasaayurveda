(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], K = "sasa_cart", D = window.SASA;
  const inr = (n) => "₹" + n.toLocaleString("en-IN"), mem = { q: 0 };
  const get = () => { try { return +localStorage.getItem(K) || 0; } catch (e) { return mem.q; } };
  const set = (q) => { q = Math.max(0, Math.min(99, q | 0)); mem.q = q; try { localStorage.setItem(K, q); } catch (e) {} paint(); };
  const wa = (t) => `https://wa.me/${D.wa}?text=${encodeURIComponent(t)}`, hrefOf = (a) => a.getAttribute("href") || "";
  const qtyOf = (el) => { const i = el.closest(".feat,.card,section,main")?.querySelector(".qty input"); return Math.max(1, Math.min(99, parseInt(i && i.value) || 1)); };
  function paint() {
    const q = get(), cc = $("#cc"); if (cc) { cc.textContent = q; }
    const box = $("#cartBox"); if (box) box.innerHTML = q ? `<div class="crow"><img src="/img/product.webp" alt=""><div><h3>${D.name}</h3><small>${inr(D.price)} each · <s>${inr(D.mrp)}</s></small></div><div class="qty"><button data-c="-1" aria-label="Less">−</button><input value="${q}" readonly aria-label="Quantity"><button data-c="1" aria-label="More">+</button></div></div><div class="tot"><span>Total</span><span>${inr(q * D.price)}</span></div><p class="note">Cash on Delivery available, subject to confirmation.</p><div class="row"><a class="btn p" href="/order">Checkout</a><a class="btn wa" data-wa="Hello SASA Ayurveda, I want to order ${q} x ${D.name} (total ${inr(q * D.price)}).">Order on WhatsApp</a><button class="btn s" data-c="clear">Clear</button></div>` : `<p>Your cart is empty.</p><p><a class="btn p" href="/products">Shop now</a></p>`;
    const os = $("#orderSum"); if (os) { const n = q || 1; os.innerHTML = `<h3>Order summary</h3><p>${D.name} × ${n}</p><div class="tot"><span>Total</span><span>${inr(n * D.price)}</span></div><p class="note">You save ${inr(n * (D.mrp - D.price))} on MRP. Payment: Cash on Delivery (subject to confirmation).</p>`; }
  }
  document.addEventListener("click", (e) => {
    const t = e.target, b = t.closest("[data-q]"); if (b) { const i = b.parentNode.querySelector("input"); i.value = Math.max(1, Math.min(99, (parseInt(i.value) || 1) + +b.dataset.q)); return; }
    const c = t.closest("[data-c]"); if (c) { c.dataset.c === "clear" ? set(0) : set(get() + +c.dataset.c); return; }
    const a = t.closest("[data-add]"); if (a) { set(get() + qtyOf(a)); const o = a.innerHTML; a.textContent = "Added ✓"; setTimeout(() => (a.innerHTML = o), 1200); return; }
    const by = t.closest("[data-buy]"); if (by) { set(qtyOf(by)); return; }
    const w = t.closest("[data-wa]"); if (w) { e.preventDefault(); open(wa(w.dataset.wa.replace("{qty}", qtyOf(w))), "_blank", "noopener"); return; }
    const ig = t.closest(".ig"); if (ig) { const o = ig.classList.toggle("open"); ig.setAttribute("aria-expanded", o); return; }
    if (t.closest("#bg")) $("#nav").classList.toggle("o"); else if (t.closest("#nav a")) $("#nav").classList.remove("o");
  });
  document.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-form]"); if (!f) return; e.preventDefault();
    let m = `Hello SASA Ayurveda, ${f.dataset.form}:\n` + $$("input,textarea", f).map((i) => `${i.name}: ${i.value}`).join("\n");
    if (f.dataset.form === "Order") { const n = get() || 1; m += `\nProduct: ${D.name} x ${n}\nTotal: ${inr(n * D.price)}\nPayment: COD (if available)`; }
    open(wa(m), "_blank", "noopener");
  });
  function init() {
    paint();
    const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12 });
    $$(".rv,.steps li").forEach((el) => io.observe(el));
    const car = $("#car"); if (car && !car.dataset.on) { car.dataset.on = 1; const tk = $(".track", car), n = tk.children.length, dots = $(".dots", car); dots.innerHTML = [...Array(n)].map((_, i) => `<button aria-label="Review ${i + 1}"></button>`).join("");
      const ds = $$("button", dots), go = (i) => tk.scrollTo({ left: tk.children[i].offsetLeft - tk.offsetLeft, behavior: "smooth" }), cur = () => Math.round(tk.scrollLeft / (tk.children[0].offsetWidth + 16));
      ds.forEach((d, i) => (d.onclick = () => go(i))); tk.addEventListener("scroll", () => ds.forEach((d, i) => d.classList.toggle("on", i === cur()))); ds[0].classList.add("on"); setInterval(() => go((cur() + 1) % n), 5000); }
  }
  window.SASAinit = init; document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
