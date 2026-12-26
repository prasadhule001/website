/* ========= Lumière Nails — demo store ========= */

/* ---- Product data (edit this to swap in real products) ---- */
const PRODUCTS = [
  { id:1,  name:"Rose Petal",     style:"Floral",   price:38, was:null, shape:"almond", design:"floral",  c:["#f6d5d3","#d9697f"], bg:["#fdeeea","#f3d3d0"], rate:4.9, tag:"Bestseller", desc:"Soft blush almonds hand-painted with tiny rosebuds. Romantic, delicate, endlessly wearable." },
  { id:2,  name:"Midnight Chrome",style:"Chrome",   price:46, was:null, shape:"coffin", design:"chrome",  c:["#2b2f4a","#c9d4ff","#8b6fd6"], bg:["#e9e6f5","#cfc9ea"], rate:5.0, tag:"New", desc:"A liquid mirror finish that shifts from deep indigo to violet in the light." },
  { id:3,  name:"Classic French", style:"French",   price:32, was:null, shape:"square", design:"french",  c:["#f3d9cf","#ffffff"], bg:["#fbf1ea","#f0dccf"], rate:4.8, tag:"", desc:"The timeless clean white tip on a sheer nude base. Goes with absolutely everything." },
  { id:4,  name:"Golden Hour",    style:"Glitter",  price:42, was:52, shape:"almond", design:"glitter", c:["#f4c98a","#fff2c8"], bg:["#fff0dc","#f6d9ad"], rate:4.7, tag:"Sale", desc:"Champagne gel loaded with fine gold flake. Catches every light like a sunset." },
  { id:5,  name:"Carrara Marble", style:"Marble",   price:40, was:null, shape:"coffin", design:"marble",  c:["#f4f1ee","#9a9298"], bg:["#efe9e4","#ddd3cc"], rate:4.9, tag:"", desc:"Swirling veins of grey and white, finished with a high-gloss top coat." },
  { id:6,  name:"Crown Jewel",    style:"3D Gems",  price:58, was:null, shape:"almond", design:"gems",    c:["#f3dfe0","#e44f7a"], bg:["#fbeaec","#efc7cd"], rate:5.0, tag:"Luxe", desc:"Crystal-embellished cuticle detail on a pearly pink base. Our red-carpet set." },
  { id:7,  name:"Sunset Ombré",   style:"Ombré",    price:36, was:null, shape:"round",  design:"ombre",   c:["#ffb98a","#e8567c"], bg:["#ffeede","#fbd0c4"], rate:4.8, tag:"", desc:"A seamless blend from apricot to rose. Warm, glowy and summer-ready." },
  { id:8,  name:"Celestial",      style:"Celestial",price:44, was:null, shape:"coffin", design:"stars",   c:["#232846","#e9c779"], bg:["#e5e3f1","#c8c4e0"], rate:4.9, tag:"New", desc:"Deep navy with gold stars and moons. Make a wish on every fingertip." },
  { id:9,  name:"Pistachio Cream",style:"Minimal",  price:28, was:null, shape:"round",  design:"solid",   c:["#cfe0bf"], bg:["#f0f5e8","#dce8cb"], rate:4.6, tag:"", desc:"A creamy sage green with a soft satin finish. Quiet, chic and modern." },
  { id:10, name:"Bridal Pearl",   style:"French",   price:54, was:null, shape:"almond", design:"gems",    c:["#fbeee9","#f0cfa6"], bg:["#fff8f3","#f3e3d6"], rate:5.0, tag:"Bridal", desc:"Milky pearl with a micro-gem accent. Made for the most photographed hands of your life." },
  { id:11, name:"Berry Chrome",   style:"Chrome",   price:45, was:55, shape:"square", design:"chrome",  c:["#7a1736","#ff9ab8","#d63a6a"], bg:["#fae3e9","#efbccb"], rate:4.8, tag:"Sale", desc:"Mirror-finish berry with a rose-gold sheen. Bold, glossy, unforgettable." },
  { id:12, name:"Stardust",       style:"Glitter",  price:39, was:null, shape:"coffin", design:"glitter", c:["#e9d9f7","#ffffff"], bg:["#f4ecfb","#e2d1f2"], rate:4.7, tag:"", desc:"Lilac base scattered with iridescent glitter. Pure festival sparkle." }
];

const STYLE_CARDS = [
  { s:"Chrome", p:2, sub:"Mirror finish" },
  { s:"Floral", p:1, sub:"Hand-painted" },
  { s:"Glitter", p:4, sub:"Sparkle & shine" },
  { s:"French", p:10, sub:"Timeless & bridal" }
];

/* ---- Helpers ---- */
const $ = s => document.querySelector(s);
const money = n => "$" + n;
const rng = seed => { let t = seed * 9301 + 49297; return () => (t = (t * 9301 + 49297) % 233280) / 233280; };

/* ---- SVG nail art generator (fully self-contained, no image files) ---- */
const SHAPES = {
  almond:"M30 4C44 4 54 30 54 70 54 96 44 106 30 106 16 106 6 96 6 70 6 30 16 4 30 4Z",
  coffin:"M17 5H43L54 66V92Q54 106 40 106H20Q6 106 6 92V66Z",
  square:"M8 5H52V92Q52 106 38 106H22Q8 106 8 92Z",
  round:"M30 5Q54 5 54 38V92Q54 106 40 106H20Q6 106 6 92V38Q6 5 30 5Z"
};

function nailSVG(p, opts = {}) {
  const count = opts.count || 5, uid = "n" + p.id + (opts.suffix || "");
  const W = 60, gap = 8, total = count * W + (count - 1) * gap;
  const heights = [0.82, 0.96, 1, 0.94, 0.8, 0.8];
  const R = rng(p.id * 7 + 3);
  let defs = "", body = "";
  for (let i = 0; i < count; i++) {
    const x = i * (W + gap), sc = heights[i % heights.length], id = `${uid}_${i}`;
    const y = 110 * (1 - sc) + 6;
    defs += `<clipPath id="c${id}"><path d="${SHAPES[p.shape]}"/></clipPath>`;
    body += `<g transform="translate(${x} ${y}) scale(1 ${sc})">
      <path d="${SHAPES[p.shape]}" fill="rgba(60,20,30,.18)" transform="translate(2 4)" filter="url(#sh${uid})"/>
      <g clip-path="url(#c${id})">${design(p, id, R, i)}
        <path d="M14 18Q16 8 30 6" stroke="#fff" stroke-opacity=".75" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <ellipse cx="22" cy="48" rx="3" ry="22" fill="#fff" opacity=".22"/>
      </g>
      <path d="${SHAPES[p.shape]}" fill="none" stroke="rgba(0,0,0,.08)" stroke-width="1"/></g>`;
  }
  defs += `<filter id="sh${uid}"><feGaussianBlur stdDeviation="3"/></filter>`;
  return `<svg viewBox="-6 0 ${total + 12} 126" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.name} nail set"><defs>${defs}</defs>${body}</svg>`;
}

function design(p, id, R, i) {
  const [a, b, c] = p.c;
  const gradId = "g" + id;
  switch (p.design) {
    case "solid":
      return `<rect width="60" height="112" fill="${a}"/>`;
    case "french":
      return `<rect width="60" height="112" fill="${a}"/><path d="M0 0H60V26Q30 40 0 26Z" fill="${b}"/>`;
    case "ombre":
      return `<defs><linearGradient id="${gradId}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="60" height="112" fill="url(#${gradId})"/>`;
    case "chrome":
      return `<defs><linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".35" stop-color="${b}"/><stop offset=".6" stop-color="${a}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect width="60" height="112" fill="url(#${gradId})"/><path d="M-5 70L65 20" stroke="#fff" stroke-opacity=".35" stroke-width="8"/>`;
    case "glitter": {
      let s = `<rect width="60" height="112" fill="${a}"/>`;
      for (let k = 0; k < 46; k++) {
        const r = 0.6 + R() * 2.2, col = R() > .5 ? b : "#ffffff";
        s += `<circle cx="${R() * 60}" cy="${R() * 110}" r="${r}" fill="${col}" opacity="${.5 + R() * .5}"/>`;
      }
      return s;
    }
    case "marble": {
      let s = `<rect width="60" height="112" fill="${a}"/>`;
      for (let k = 0; k < 4; k++) {
        const y = 10 + R() * 90;
        s += `<path d="M-5 ${y}C15 ${y - 25 + R() * 50} 35 ${y + 25 - R() * 50} 65 ${y + R() * 20 - 10}" stroke="${b}" stroke-opacity="${.25 + R() * .4}" stroke-width="${.6 + R() * 2}" fill="none"/>`;
      }
      return s;
    }
    case "floral": {
      let s = `<rect width="60" height="112" fill="${a}"/>`;
      if (i % 2 === 0) {
        const cx = 20 + R() * 20, cy = 55 + R() * 30;
        for (let k = 0; k < 5; k++) {
          const ang = k * 72 * Math.PI / 180;
          s += `<circle cx="${cx + Math.cos(ang) * 6}" cy="${cy + Math.sin(ang) * 6}" r="5" fill="${b}" opacity=".9"/>`;
        }
        s += `<circle cx="${cx}" cy="${cy}" r="3" fill="#f6c36a"/><path d="M${cx + 10} ${cy + 12}q8 4 10 14q-10 -2 -10 -14z" fill="#7aa874" opacity=".8"/>`;
      } else {
        for (let k = 0; k < 6; k++) s += `<circle cx="${8 + R() * 44}" cy="${20 + R() * 80}" r="${1.5 + R() * 2}" fill="${b}" opacity=".7"/>`;
      }
      return s;
    }
    case "gems": {
      let s = `<defs><linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${a}" stop-opacity=".8"/></linearGradient></defs><rect width="60" height="112" fill="url(#${gradId})"/>`;
      const gem = (x, y, r, col) => `<polygon points="${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}" fill="${col}"/><polygon points="${x},${y - r} ${x + r},${y} ${x},${y} " fill="#fff" opacity=".5"/><circle cx="${x - r / 3}" cy="${y - r / 3}" r="1" fill="#fff"/>`;
      if (i === 2 || i === 0 || i === 4) {
        s += gem(30, 92, 7, b) + gem(18, 86, 3.5, "#fff") + gem(42, 86, 3.5, "#fff") + gem(30, 78, 2.5, b);
      } else {
        s += gem(30, 94, 3.5, b);
      }
      return s;
    }
    case "stars": {
      let s = `<rect width="60" height="112" fill="${a}"/>`;
      for (let k = 0; k < 14; k++) s += `<circle cx="${R() * 60}" cy="${R() * 110}" r="${.5 + R() * 1.2}" fill="${b}" opacity="${.5 + R() * .5}"/>`;
      const star = (x, y, r) => { let pts = ""; for (let k = 0; k < 10; k++) { const rad = k % 2 ? r / 2.4 : r, ang = k * Math.PI / 5 - Math.PI / 2; pts += `${x + Math.cos(ang) * rad},${y + Math.sin(ang) * rad} `; } return `<polygon points="${pts}" fill="${b}"/>`; };
      if (i % 2 === 0) s += star(30, 58, 11) + star(18, 90, 5);
      else s += `<path d="M38 40a16 16 0 1 0 0 30a12 12 0 1 1 0 -30z" fill="${b}"/>` + star(20, 88, 5);
      return s;
    }
  }
  return `<rect width="60" height="112" fill="${a}"/>`;
}

const bgStyle = p => `background:linear-gradient(150deg,${p.bg[0]},${p.bg[1]})`;

/* ---- State ---- */
let cart = JSON.parse(localStorage.getItem("lumiere_cart") || "[]");
let wish = JSON.parse(localStorage.getItem("lumiere_wish") || "[]");
let filter = "All", query = "", sortBy = "feat", current = null, opt = { len: "Medium", size: "Medium" };
const save = () => { localStorage.setItem("lumiere_cart", JSON.stringify(cart)); localStorage.setItem("lumiere_wish", JSON.stringify(wish)); };

/* ---- Hero & story art ---- */
function renderHero() {
  const fl = [
    { p: PRODUCTS[1], x: "2%",  y: "6%", w: "60%", r: "-10deg", d: "0s" },
    { p: PRODUCTS[0], x: "34%", y: "30%", w: "64%", r: "9deg",   d: "-2s" },
    { p: PRODUCTS[3], x: "4%", y: "60%", w: "58%", r: "6deg",   d: "-4s" }
  ];
  $("#heroArt").innerHTML = `<div class="blob"></div>` + fl.map((f, i) =>
    `<div class="nail-float" style="left:${f.x};top:${f.y};width:${f.w};transform:rotate(${f.r});--r2:${f.r};animation-delay:${f.d}">${nailSVG(f.p, { count: 5, suffix: "h" + i })}</div>`).join("");
  $("#storyArt").innerHTML = nailSVG(PRODUCTS[5], { count: 5, suffix: "s" });
}

/* ---- Styles + chips ---- */
function renderStyles() {
  $("#styleGrid").innerHTML = STYLE_CARDS.map(c => {
    const p = PRODUCTS.find(x => x.id === c.p);
    return `<div class="style-card" data-style="${c.s}"><div class="bg" style="${bgStyle(p)}">${nailSVG(p, { count: 3, suffix: "st" })}</div><div class="lbl"><small>${c.sub}</small><h4>${c.s}</h4></div></div>`;
  }).join("");
  document.querySelectorAll(".style-card").forEach(el => el.onclick = () => { setFilter(el.dataset.style); $("#shop").scrollIntoView(); });
  const styles = ["All", ...new Set(PRODUCTS.map(p => p.style))];
  $("#chips").innerHTML = styles.map(s => `<button class="chip" data-s="${s}">${s}</button>`).join("");
  $("#chips").onclick = e => { const b = e.target.closest(".chip"); if (b) setFilter(b.dataset.s); };
}
function setFilter(s) { filter = s; document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c.dataset.s === s)); renderGrid(); }

/* ---- Grid ---- */
function renderGrid() {
  let list = PRODUCTS.filter(p => (filter === "All" || p.style === filter) && (p.name + p.style + p.desc).toLowerCase().includes(query));
  if (sortBy === "low") list.sort((a, b) => a.price - b.price);
  if (sortBy === "high") list.sort((a, b) => b.price - a.price);
  if (sortBy === "rate") list.sort((a, b) => b.rate - a.rate);
  $("#empty").hidden = list.length > 0;
  $("#grid").innerHTML = list.map((p, i) => `
    <article class="card" data-id="${p.id}" style="animation-delay:${i * 50}ms">
      <div class="art" style="${bgStyle(p)}">
        ${nailSVG(p, { count: 5, suffix: "g" })}
        ${p.tag ? `<span class="tag ${p.tag === "Sale" ? "sale" : ""}">${p.tag}</span>` : ""}
        <button class="heart ${wish.includes(p.id) ? "on" : ""}" data-heart="${p.id}" aria-label="Wishlist">${wish.includes(p.id) ? "♥" : "♡"}</button>
      </div>
      <div class="info">
        <small>${p.style} · ★ ${p.rate}</small>
        <h4>${p.name}</h4>
        <div class="row"><span class="price">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ""}</span><button class="add" data-add="${p.id}" aria-label="Quick add">+</button></div>
      </div>
    </article>`).join("");
}
$("#grid").onclick = e => {
  const h = e.target.closest("[data-heart]"), a = e.target.closest("[data-add]"), c = e.target.closest(".card");
  if (h) { const id = +h.dataset.heart; wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id]; save(); h.classList.toggle("on"); h.textContent = h.classList.contains("on") ? "♥" : "♡"; return; }
  if (a) { addToCart(+a.dataset.add, "Medium", "Medium"); return; }
  if (c) openModal(+c.dataset.id);
};

/* ---- Modal ---- */
function pills(el, arr, key) {
  el.innerHTML = arr.map(v => `<button class="pill ${opt[key] === v ? "on" : ""}" data-v="${v}">${v}</button>`).join("");
  el.onclick = e => { const b = e.target.closest(".pill"); if (!b) return; opt[key] = b.dataset.v; pills(el, arr, key); };
}
function openModal(id) {
  current = PRODUCTS.find(p => p.id === id); opt = { len: "Medium", size: "Medium" };
  $("#mArt").style.cssText = bgStyle(current); $("#mArt").innerHTML = nailSVG(current, { count: 5, suffix: "m" });
  $("#mStyle").textContent = current.style + " · " + current.shape;
  $("#mName").textContent = current.name;
  $("#mPrice").innerHTML = money(current.price) + (current.was ? ` <s style="color:var(--muted);font-weight:300;font-size:1rem">${money(current.was)}</s>` : "");
  $("#mRate").textContent = "★ " + current.rate + " rating";
  $("#mDesc").textContent = current.desc;
  pills($("#mLen"), ["Short", "Medium", "Long"], "len");
  pills($("#mSize"), ["Small", "Medium", "Large"], "size");
  $("#modal").hidden = false; requestAnimationFrame(() => { $("#modal").classList.add("show"); $("#overlay").classList.add("show"); });
}
function closeAll() { $("#modal").classList.remove("show"); $("#overlay").classList.remove("show"); $("#drawer").classList.remove("open"); setTimeout(() => $("#modal").hidden = true, 300); }
$("#modalClose").onclick = closeAll; $("#overlay").onclick = closeAll;
document.addEventListener("keydown", e => e.key === "Escape" && closeAll());
$("#mAdd").onclick = () => { addToCart(current.id, opt.len, opt.size); closeAll(); setTimeout(openCart, 350); };

/* ---- Cart ---- */
function addToCart(id, len, size) {
  const f = cart.find(i => i.id === id && i.len === len && i.size === size);
  f ? f.q++ : cart.push({ id, len, size, q: 1 });
  save(); renderCart(); toast("Added to cart ✦");
}
function renderCart() {
  const n = cart.reduce((s, i) => s + i.q, 0), tot = cart.reduce((s, i) => s + i.q * PRODUCTS.find(p => p.id === i.id).price, 0);
  $("#cartCount").textContent = n; $("#cartTotal").textContent = money(tot);
  $("#cartItems").innerHTML = cart.length ? cart.map((i, k) => {
    const p = PRODUCTS.find(x => x.id === i.id);
    return `<div class="ci"><div class="th" style="${bgStyle(p)}">${nailSVG(p, { count: 3, suffix: "c" + k })}</div>
      <div><h5>${p.name}</h5><small>${i.len} · ${i.size} · ${money(p.price)}</small>
      <div class="qty"><button data-q="${k}" data-d="-1">−</button><span>${i.q}</span><button data-q="${k}" data-d="1">+</button></div></div>
      <div><b>${money(p.price * i.q)}</b><button class="rm" data-rm="${k}">Remove</button></div></div>`;
  }).join("") : `<p class="cart-empty">Your cart is empty.<br>Find a set you love ✦</p>`;
}
$("#cartItems").onclick = e => {
  const q = e.target.closest("[data-q]"), r = e.target.closest("[data-rm]");
  if (q) { const it = cart[+q.dataset.q]; it.q += +q.dataset.d; if (it.q < 1) cart.splice(+q.dataset.q, 1); }
  if (r) cart.splice(+r.dataset.rm, 1);
  save(); renderCart();
};
const openCart = () => { $("#drawer").classList.add("open"); $("#overlay").classList.add("show"); };
$("#cartBtn").onclick = openCart; $("#drawerClose").onclick = closeAll;
$("#checkout").onclick = () => { if (!cart.length) return toast("Your cart is empty"); cart = []; save(); renderCart(); closeAll(); toast("Demo checkout complete — thank you! 💅"); };

/* ---- Misc ---- */
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 2200); }
$("#search").oninput = e => { query = e.target.value.toLowerCase(); renderGrid(); };
$("#sort").onchange = e => { sortBy = e.target.value; renderGrid(); };
$("#burger").onclick = () => { $("#burger").classList.toggle("open"); $("#links").classList.toggle("open"); };
$("#links").onclick = () => { $("#burger").classList.remove("open"); $("#links").classList.remove("open"); };
$("#form").onsubmit = e => { e.preventDefault(); e.target.reset(); toast("Thanks! We'll reply within 24 hours ✦"); };

renderHero(); renderStyles(); setFilter("All"); renderCart();
