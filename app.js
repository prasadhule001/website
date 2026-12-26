/* ================= Lumière Nail Atelier — demo store ================= */

/* ---------- Content (edit these to swap in the client's real data) ---------- */
const PRODUCTS = [
  { id:1,  name:"Blush Almond",        style:"Nude",    price:1499, was:null, img:"blush-almond",       tag:"Bestseller", rate:4.9, reviews:412, desc:"A sheer milky-pink almond with a glass-like finish. The everyday luxury that goes with everything." },
  { id:2,  name:"Noir French",         style:"French",  price:1799, was:null, img:"noir-french",        tag:"New",        rate:4.9, reviews:86,  desc:"Our modern take on the French — a soft nude base with a whisper-fine tip and almond silhouette." },
  { id:3,  name:"Soft Glam",           style:"Nude",    price:1599, was:null, img:"soft-glam",          tag:"",           rate:4.8, reviews:203, desc:"Milky nude almonds with delicate hand-painted accents. Effortlessly elegant from desk to dinner." },
  { id:4,  name:"Lilac Sparkle",       style:"Glitter", price:1899, was:2299, img:"lilac-sparkle",      tag:"Sale",       rate:4.7, reviews:158, desc:"Soft pink with hand-placed lilac glitter tips that catch the light with every gesture." },
  { id:5,  name:"Champagne Ombré",     style:"Ombré",   price:2199, was:null, img:"champagne-ombre",    tag:"Bestseller", rate:5.0, reviews:327, desc:"A seamless milk-to-pink baby-boomer fade with delicate hand-painted florals on the accent nail." },
  { id:6,  name:"Monochrome Couture",  style:"Art",     price:2799, was:null, img:"monochrome-couture", tag:"Limited",    rate:5.0, reviews:64,  desc:"Black and ivory with gold-leaf crosses and 3D detailing. A statement set worthy of the runway." },
  { id:7,  name:"Classic Rouge",       style:"Classic", price:1399, was:null, img:"classic-rouge",      tag:"",           rate:4.9, reviews:521, desc:"The iconic red, in a high-gloss almond. Timeless, confident and always in season." },
  { id:8,  name:"Sweetheart",          style:"Art",     price:1999, was:null, img:"sweetheart",         tag:"New",        rate:4.8, reviews:73,  desc:"Milky white coffin tips with tiny hand-painted red hearts. Love at first sight." },
  { id:9,  name:"Golden Stiletto",     style:"Art",     price:2499, was:null, img:"golden-stiletto",    tag:"",           rate:4.8, reviews:91,  desc:"Long stilettos in warm caramel with fine gold line-work. Pairs beautifully with gold jewellery." },
  { id:10, name:"Sakura Blush",        style:"Nude",    price:1699, was:null, img:"sakura-blush",       tag:"",           rate:4.9, reviews:189, desc:"Petal pink with a soft-focus glow, inspired by cherry blossom season. Fresh and romantic." },
  { id:11, name:"Pastel Glitter French",style:"French", price:1999, was:null, img:"pastel-glitter",     tag:"",           rate:4.7, reviews:112, desc:"Ballet pink with sparkling pastel French tips. Playful, polished and party-ready." },
  { id:12, name:"Pink Pop",            style:"Classic", price:1299, was:1599, img:"pink-pop",           tag:"Sale",       rate:4.6, reviews:240, desc:"A juicy bubblegum square with a subtle accent nail. Bright, fun and made to be noticed." }
];
const STYLE_LABEL = { Art:"Nail Art" };
const STYLE_CARDS = [
  { style:"French",  img:"noir-french" },
  { style:"Glitter", img:"lilac-sparkle" },
  { style:"Ombré",   img:"champagne-ombre" },
  { style:"Art",     img:"monochrome-couture" },
  { style:"Classic", img:"classic-rouge" }
];
const SERVICES = [
  { name:"Classic Manicure",       note:"Shape, cuticle care & polish",       price:"₹799" },
  { name:"Gel Polish",             note:"Long-wear gloss, up to 3 weeks",      price:"₹1,199" },
  { name:"Gel Extensions",         note:"Natural-looking length & strength",   price:"₹2,199" },
  { name:"French or Ombré",        note:"Classic, micro or baby-boomer",       price:"₹1,499" },
  { name:"Chrome & Cat-eye",       note:"Mirror and magnetic finishes",        price:"₹1,699" },
  { name:"Hand-painted Nail Art",  note:"Per nail, design dependent",          price:"from ₹150" },
  { name:"Bridal Nail Package",    note:"Consultation, trial & wedding day",   price:"₹4,999" }
];
const REVIEWS = [
  { q:"“Honestly better than my salon set — and it took me five minutes. People keep asking where I get my nails done.”", by:"Aanya R. — Mumbai" },
  { q:"“I wore the Champagne Ombré for my wedding and for every function after. Not a single chip. Worth every rupee.”", by:"Meera K. — Pune" },
  { q:"“The packaging feels like opening jewellery. The fit is perfect and the detailing is unreal up close.”", by:"Sana A. — Bengaluru" },
  { q:"“The studio experience is so calm and luxurious. My go-to for every occasion now.”", by:"Ishita P. — Delhi" }
];
const GALLERY = ["ruby-gel","jewel-accent","artist-at-work","sakura-blush","golden-stiletto","sweetheart"];
const TICKER = ["French Tips","Chrome","Glitter","Floral","Marble","3D Gems","Ombré","Bridal","Nail Art"];
const FREE_SHIP = 2999;

/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const inr = n => "₹" + n.toLocaleString("en-IN");
const src = n => `images/${n}.jpg`;
const label = s => STYLE_LABEL[s] || s;
const heart = `<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9.2-8.6C1.2 8.3 3 4.8 6.4 4.5c2-.2 3.6 1 4.6 2.5 1-1.5 2.6-2.7 4.6-2.5 3.4.3 5.2 3.8 3.6 6.9C19 15.6 12 20 12 20z"/></svg>`;

/* ---------- State ---------- */
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let bag = store.get("lumiere_bag", []);
let wish = store.get("lumiere_wish", []);
let filter = "All", sortBy = "feat", current = null, sel = {}, qty = 1;

/* ---------- Ticker ---------- */
const tickerHTML = TICKER.map(t => `<span class="ticker-item">${t}</span>`).join("");
$("#tickerTrack").innerHTML = tickerHTML + tickerHTML;

/* ---------- Shop by style ---------- */
$("#stylesRow").innerHTML = STYLE_CARDS.map(c => {
  const n = PRODUCTS.filter(p => p.style === c.style).length;
  return `<a class="style-card reveal" data-style="${c.style}" href="#shop">
    <figure><img src="${src(c.img)}" alt="${label(c.style)} nails" loading="lazy">
      <span class="style-cap glass"><h4>${label(c.style)}</h4><small>${String(n).padStart(2, "0")} designs</small></span></figure></a>`;
}).join("");
$("#stylesRow").addEventListener("click", e => { const c = e.target.closest(".style-card"); if (c) setFilter(c.dataset.style); });

/* ---------- Tabs + grid ---------- */
const styles = ["All", ...new Set(PRODUCTS.map(p => p.style))];
$("#tabs").innerHTML = styles.map(s => {
  const n = s === "All" ? PRODUCTS.length : PRODUCTS.filter(p => p.style === s).length;
  return `<button class="tab" role="tab" data-s="${s}">${label(s)}<sup>${n}</sup></button>`;
}).join("");
$("#tabs").addEventListener("click", e => { const b = e.target.closest(".tab"); if (b) setFilter(b.dataset.s); });
function setFilter(s) {
  filter = s;
  $$(".tab").forEach(t => t.classList.toggle("on", t.dataset.s === s));
  renderGrid();
}
$("#sort").onchange = e => { sortBy = e.target.value; renderGrid(); };

function renderGrid() {
  let list = PRODUCTS.filter(p => filter === "All" || p.style === filter);
  if (sortBy === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sortBy === "high") list = [...list].sort((a, b) => b.price - a.price);
  if (sortBy === "new") list = [...list].sort((a, b) => (b.tag === "New") - (a.tag === "New") || b.id - a.id);
  $("#grid").innerHTML = list.map((p, i) => `
    <article class="card" data-id="${p.id}" style="animation-delay:${i * 60}ms">
      <div class="card-img">
        <img src="${src(p.img)}" alt="${p.name} press-on nails" loading="lazy">
        ${p.tag ? `<span class="card-tag ${p.tag === "Sale" ? "sale" : ""}">${p.tag}</span>` : ""}
        <button class="wish ${wish.includes(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${heart}</button>
        <button class="quick" data-quick="${p.id}" aria-label="Quick add ${p.name}">Quick add</button>
      </div>
      <div class="card-body">
        <div><small>${label(p.style)}</small><h4>${p.name}</h4></div>
        <span class="price">${inr(p.price)}${p.was ? `<s>${inr(p.was)}</s>` : ""}</span>
      </div>
    </article>`).join("");
}
$("#grid").addEventListener("click", e => {
  const w = e.target.closest("[data-wish]"), q = e.target.closest("[data-quick]"), c = e.target.closest(".card");
  if (w) {
    const id = +w.dataset.wish;
    wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id];
    store.set("lumiere_wish", wish); w.classList.toggle("on");
    toast(w.classList.contains("on") ? "Saved to your wishlist" : "Removed from wishlist");
    return;
  }
  if (q) { addToBag(+q.dataset.quick, "Almond", "Medium", 1); return; }
  if (c) openQV(+c.dataset.id);
});

/* ---------- Services ---------- */
$("#menu").innerHTML = SERVICES.map(s =>
  `<div class="menu-row"><div><h4>${s.name}</h4><small>${s.note}</small></div><span class="dots-fill"></span><b>${s.price}</b></div>`).join("");
$("#serviceSelect").innerHTML = SERVICES.map(s => `<option>${s.name}</option>`).join("") + `<option>Custom press-on set</option>`;

/* ---------- Reviews ---------- */
let qi = 0, qTimer;
$("#dots").innerHTML = REVIEWS.map((_, i) => `<button aria-label="Review ${i + 1}" data-i="${i}"></button>`).join("");
function showQuote(i, instant) {
  qi = (i + REVIEWS.length) % REVIEWS.length;
  const q = $("#quote"), by = $("#quoteBy");
  const set = () => {
    q.textContent = REVIEWS[qi].q; by.textContent = REVIEWS[qi].by;
    q.classList.remove("fading"); by.classList.remove("fading");
    $$("#dots button").forEach((d, k) => d.classList.toggle("on", k === qi));
  };
  if (instant) return set();
  q.classList.add("fading"); by.classList.add("fading"); setTimeout(set, 450);
}
const autoQuote = () => { clearInterval(qTimer); qTimer = setInterval(() => showQuote(qi + 1), 6000); };
$("#dots").addEventListener("click", e => { const d = e.target.closest("button"); if (d) { showQuote(+d.dataset.i); autoQuote(); } });
showQuote(0, true); autoQuote();

/* ---------- Gallery ---------- */
$("#gallery").innerHTML = GALLERY.map(g => `<a href="#" aria-label="View on Instagram"><img src="${src(g)}" alt="Client nail art" loading="lazy"></a>`).join("");

/* ---------- Overlays ---------- */
function lock(on) { document.body.classList.toggle("lock", on); }
function closeAll() {
  $("#qv").classList.remove("show"); $("#bag").classList.remove("open"); $("#scrim").classList.remove("show");
  $("#mmenu").classList.remove("open"); $("#burger").classList.remove("open"); lock(false);
}
$("#scrim").onclick = closeAll;
document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });

/* ---------- Quick view ---------- */
function pills(el, opts, key) {
  el.innerHTML = opts.map(o => `<button class="pill ${sel[key] === o ? "on" : ""}" data-v="${o}">${o}</button>`).join("");
  el.onclick = e => { const b = e.target.closest(".pill"); if (b) { sel[key] = b.dataset.v; pills(el, opts, key); } };
}
function openQV(id) {
  current = PRODUCTS.find(p => p.id === id); sel = { shape: "Almond", len: "Medium" }; qty = 1;
  $("#qvImg").src = src(current.img); $("#qvImg").alt = current.name;
  $("#qvStyle").textContent = label(current.style);
  $("#qvName").textContent = current.name;
  $("#qvPrice").innerHTML = inr(current.price) + (current.was ? `<s>${inr(current.was)}</s>` : "");
  $("#qvRate").textContent = `★ ${current.rate}  ·  ${current.reviews} reviews`;
  $("#qvDesc").textContent = current.desc;
  $("#qNum").textContent = qty;
  pills($("#qvShape"), ["Almond", "Coffin", "Square", "Stiletto"], "shape");
  pills($("#qvLen"), ["Short", "Medium", "Long"], "len");
  $("#qv").classList.add("show"); $("#scrim").classList.add("show"); lock(true);
}
$("#qvClose").onclick = closeAll;
$("#qMinus").onclick = () => { qty = Math.max(1, qty - 1); $("#qNum").textContent = qty; };
$("#qPlus").onclick = () => { qty = Math.min(9, qty + 1); $("#qNum").textContent = qty; };
$("#qvAdd").onclick = () => { addToBag(current.id, sel.shape, sel.len, qty); closeAll(); setTimeout(openBag, 380); };

/* ---------- Bag ---------- */
function addToBag(id, shape, len, n) {
  const ex = bag.find(i => i.id === id && i.shape === shape && i.len === len);
  ex ? ex.q = Math.min(9, ex.q + n) : bag.push({ id, shape, len, q: n });
  store.set("lumiere_bag", bag); renderBag();
  const c = $("#cartCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
  toast(`${PRODUCTS.find(p => p.id === id).name} added to your bag`);
}
function renderBag() {
  const count = bag.reduce((s, i) => s + i.q, 0);
  const total = bag.reduce((s, i) => s + i.q * PRODUCTS.find(p => p.id === i.id).price, 0);
  $("#cartCount").textContent = count;
  $("#bagCount").textContent = count ? `(${count})` : "";
  $("#bagTotal").textContent = inr(total);
  const left = FREE_SHIP - total;
  $("#shipMsg").innerHTML = left > 0 ? `You're <b>${inr(left)}</b> away from complimentary shipping` : `You've unlocked <b>complimentary shipping</b> ✦`;
  $("#shipBar").style.width = Math.min(100, total / FREE_SHIP * 100) + "%";
  $("#bagItems").innerHTML = bag.length ? bag.map((i, k) => {
    const p = PRODUCTS.find(x => x.id === i.id);
    return `<div class="line">
      <figure><img src="${src(p.img)}" alt="${p.name}"></figure>
      <div><h5>${p.name}</h5><small>${i.shape} · ${i.len}</small>
        <div class="stepper"><button data-k="${k}" data-d="-1" aria-label="Decrease">−</button><span>${i.q}</span><button data-k="${k}" data-d="1" aria-label="Increase">+</button></div></div>
      <div class="end"><b>${inr(p.price * i.q)}</b><button class="rm" data-rm="${k}">Remove</button></div>
    </div>`;
  }).join("") : `<div class="bag-empty"><h4>Your bag is empty</h4><p>Discover a set you'll love.</p><br><a href="#shop" class="link-arrow" id="emptyShop">Shop now <span>→</span></a></div>`;
}
$("#bagItems").addEventListener("click", e => {
  const s = e.target.closest("[data-k]"), r = e.target.closest("[data-rm]");
  if (e.target.closest("#emptyShop")) return closeAll();
  if (s) { const it = bag[+s.dataset.k]; it.q = Math.min(9, it.q + +s.dataset.d); if (it.q < 1) bag.splice(+s.dataset.k, 1); }
  if (r) bag.splice(+r.dataset.rm, 1);
  store.set("lumiere_bag", bag); renderBag();
});
function openBag() { $("#bag").classList.add("open"); $("#scrim").classList.add("show"); lock(true); }
$("#cartBtn").onclick = openBag;
$("#bagClose").onclick = closeAll;
$("#checkout").onclick = () => {
  if (!bag.length) return toast("Your bag is empty");
  bag = []; store.set("lumiere_bag", bag); renderBag(); closeAll();
  toast("Thank you! This is a demo — no payment was taken ✦");
};

/* ---------- Mobile menu ---------- */
$("#burger").onclick = () => {
  const open = !$("#mmenu").classList.contains("open");
  $("#mmenu").classList.toggle("open", open); $("#burger").classList.toggle("open", open); lock(open);
};
$("#mmenu").addEventListener("click", e => { if (e.target.closest("a")) closeAll(); });

/* ---------- Forms ---------- */
$("#form").onsubmit = e => { e.preventDefault(); e.target.reset(); toast("Thank you — we'll confirm your booking shortly ✦"); };
$("#newsletter").onsubmit = e => { e.preventDefault(); e.target.reset(); toast("Welcome to Lumière — check your inbox for 10% off"); };

/* ---------- Toast ---------- */
function toast(m) {
  const t = $("#toast"); t.textContent = m; t.classList.add("show");
  clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- Header + reveal ---------- */
const header = $("#header");
addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 20), { passive: true });
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
}), { threshold: .12, rootMargin: "0px 0px -40px 0px" }) : null;
$$(".reveal").forEach((el, i) => io ? io.observe(el) : el.classList.add("in"));

/* ---------- Init ---------- */
setFilter("All"); renderBag();
