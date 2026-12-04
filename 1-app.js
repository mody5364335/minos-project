/* MINO'S — renders the menu from menu.js, AR/EN toggle, reveal animations.
   Cart (same features as the Latinoo Max site): add to cart, qty +/-, remove, clear,
   delivery / dine-in, name / address / phone / notes, ready-made Arabic WhatsApp order message.
   Prices are not published yet: set `price` in menu.js and totals appear automatically. */

const I18N = {
  ar: {
    navMenu: "المنيو", navGallery: "المعرض", navVisit: "زورونا",
    orderWa: "كلمنا واتساب",
    heroTitle: "كل تفصيلة صغيرة <em>بتفرق</em>",
    heroQuoteEn: "“Every little detail makes a difference…”",
    heroMenu: "شوف المنيو", heroOrder: "كلمنا على واتساب",
    heroMeta: "شارع كفر العدوي، فاقوس &nbsp;•&nbsp; 01007155000",
    menuEyebrow: "المنيو",
    menuTitle: "المنيو",
    priceNote: "السعر عند الطلب",
    priceNoteEn: "",
    galleryEyebrow: "المعرض",
    galleryTitle: "من المكان",
    visitEyebrow: "زورونا",
    visitTitle: "تعالى زورنا",
    visitH: "العنوان والتواصل",
    address: "شارع كفر العدوي، فاقوس",
    phone: "01007155000",
    fb: "صفحة مينوز على فيسبوك",
    orderH: "تواصل مع مينوز",
    orderBtn: "كلمنا على واتساب",
    footNote: "حلويات وقهوة مختصة — فاقوس",
    askPrice: "السعر عند الطلب",
    cart:"السلة", searchPh:"ابحث في المنيو...", noResults:"مفيش نتائج، جرب اسم تاني.", all:"الكل",
    addToCart:"أضف للسلة", added:"اتضاف للسلة", yourCart:"سلتك", cartCount:"{n} صنف في سلتك",
    clearCart:"تفريغ السلة ×", remove:"حذف", itemsTotal:"إجمالي الأصناف", priceTbc:"السعر هيتأكد على واتساب",
    viewCart:"شوف سلتك", orderDetails:"تفاصيل الطلب", delivery:"ديلفري", dineIn:"صالة", unavailableNow:" (غير متاح حالياً)",
    name:"الاسم", address:"العنوان", phoneLbl:"رقم الهاتف للتواصل", notes:"ملاحظات الطلب",
    waNote:"هنفتح واتساب برسالة جاهزة. لازم تضغط إرسال هناك.",
    clearNote:"السلة هتفضى بمجرد الضغط على متابعة، حتى لو واتساب ما فتحش. ده مش تأكيد استلام الطلب.",
    continueWa:"متابعة على واتساب", emptyCart:"سلتك فاضية", emptyCartText:"اختار حاجة حلوة من المنيو.", backMenu:"ارجع للمنيو",
    close:"إغلاق", unit:"سعر الوحدة", errPhone:"اكتب رقم هاتف صحيح من 8 إلى 15 رقم",
    waReady:"رسالتك جاهزة في واتساب. اضغط إرسال هناك لتأكيد الطلب.",
    waBlocked:"المتصفح منع فتح واتساب. السلة اتفضت؛ اسمح بالنوافذ المنبثقة قبل طلب جديد.",
    delivNote:"الأسعار بدون رسوم التوصيل.", table:"ترابيزة", details:"التفاصيل", add:"إضافة", ph:"السعر عند الطلب",
    waTitle:"طلب جديد من مينوز",
    searchAria:"بحث", hours:"المواعيد", zones:"مناطق التوصيل", mapLink:"الموقع على الخريطة", mapOpen:"افتح الخريطة",
    deliveryFee:"رسوم التوصيل", grandTotal:"الإجمالي بعد التوصيل", minOrderMsg:"أقل قيمة للطلب {n} للتوصيل. ضيف أصناف أكتر.", minOrderNote:"أقل طلب للتوصيل: {n}",
    deliveryOnly:"التوصيل فقط حالياً", size:"الحجم",
    confirmRemove:"تشيل الصنف ده من السلة؟", confirmClear:"تفضّي السلة بالكامل؟",
    sentTitle:"فتحنا واتساب؟", sentText:"طلبك لسه مش مؤكد لحد ما تضغط إرسال في واتساب. السلة محفوظة ومتفضتش.",
    sentYes:"أرسلت الطلب، فضّي السلة", sentAgain:"افتح واتساب تاني", sentBack:"ارجع للسلة",
    waNoteNew:"هنفتح واتساب برسالة جاهزة. لازم تضغط إرسال هناك. السلة بتفضل محفوظة لحد ما تأكد إنك بعت.",
    footAddr:"شارع كفر العدوي، فاقوس &nbsp;•&nbsp; <a href=\"tel:+201007155000\">01007155000</a>"
  },
  en: {
    navMenu: "Menu", navGallery: "Gallery", navVisit: "Visit Us",
    orderWa: "Chat on WhatsApp",
    heroTitle: "Every little detail <em>makes a difference</em>",
    heroQuoteEn: "“Every little detail makes a difference…”",
    heroMenu: "View the menu", heroOrder: "Chat on WhatsApp",
    heroMeta: "Kafr El Adawy St, Faqus &nbsp;•&nbsp; 01007155000",
    menuEyebrow: "Menu",
    menuTitle: "Menu",
    priceNote: "Price on request",
    priceNoteEn: "",
    galleryEyebrow: "Gallery",
    galleryTitle: "From the shop",
    visitEyebrow: "Visit Us",
    visitTitle: "Come visit us",
    visitH: "Address & contact",
    address: "Kafr El Adawy St, Faqus",
    phone: "01007155000",
    fb: "Mino's on Facebook",
    orderH: "Contact Mino's",
    orderBtn: "Chat on WhatsApp",
    footNote: "Desserts & speciality coffee — Faqus",
    askPrice: "Price on request",
    cart:"Cart", searchPh:"Search the menu...", noResults:"No results. Try another name.", all:"All",
    addToCart:"Add to cart", added:"Added to cart", yourCart:"Your cart", cartCount:"{n} item(s) in your cart",
    clearCart:"Clear cart ×", remove:"Remove", itemsTotal:"Items total", priceTbc:"Price confirmed on WhatsApp",
    viewCart:"View your cart", orderDetails:"Order details", delivery:"Delivery", dineIn:"Dine-in", unavailableNow:" (not available right now)",
    name:"Name", address:"Address", phoneLbl:"Contact phone", notes:"Order notes",
    waNote:"We'll open WhatsApp with a ready message. You must tap send there.",
    clearNote:"The cart is emptied as soon as you tap continue, even if WhatsApp does not open. This is not an order confirmation.",
    continueWa:"Continue on WhatsApp", emptyCart:"Your cart is empty", emptyCartText:"Pick something sweet from the menu.", backMenu:"Back to the menu",
    close:"Close", unit:"Unit price", errPhone:"Enter a valid phone number, 8 to 15 digits",
    waReady:"Your message is ready in WhatsApp. Tap send there to confirm the order.",
    waBlocked:"The browser blocked WhatsApp. The cart was emptied; allow pop-ups before a new order.",
    delivNote:"Prices do not include delivery fees.", table:"Table", details:"Details", add:"Add", ph:"Price on request",
    waTitle:"New order from Mino's",
    searchAria:"Search", hours:"Hours", zones:"Delivery areas", mapLink:"Location", mapOpen:"Open in Maps",
    deliveryFee:"Delivery fee", grandTotal:"Total with delivery", minOrderMsg:"Minimum delivery order is {n}. Add more items.", minOrderNote:"Minimum delivery order: {n}",
    deliveryOnly:"Delivery only for now", size:"Size",
    confirmRemove:"Remove this item from your cart?", confirmClear:"Empty your whole cart?",
    sentTitle:"Did WhatsApp open?", sentText:"Your order is not confirmed until you tap send in WhatsApp. Your cart is saved and was not emptied.",
    sentYes:"I sent it, empty the cart", sentAgain:"Open WhatsApp again", sentBack:"Back to cart",
    waNoteNew:"We'll open WhatsApp with a ready message. You must tap send there. Your cart stays saved until you confirm you sent it.",
    footAddr:"Kafr El Adawy St, Faqus &nbsp;•&nbsp; <a href=\"tel:+201007155000\">01007155000</a>"
  }
};

const WA_NUMBER = "201007155000";
const WA_MSG = encodeURIComponent("أهلاً Mino's، عايز أطلب من المنيو");
const LANG_KEY = "minos-lang-v1", CART_KEY = "minos-cart-v1";
let lang = "ar";
try { if (localStorage.getItem(LANG_KEY) === "en") lang = "en"; } catch (e) {}

function t(key){ return I18N[lang][key]; }

/* ---------- helpers ---------- */
const $ = (id) => document.getElementById(id);
const esc = (x) => String(x == null ? "" : x).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const fmt = (n) => lang === "ar" ? Number(n).toLocaleString("ar-EG") + " ج.م" : Number(n).toLocaleString("en-US") + " EGP";
const INFO = window.MINO_INFO || {};
const feeNow = () => TABLE ? 0 : (INFO.deliveryFee || 0);
const nm = (i) => lang === "ar" ? i.nameAr : i.nameEn;
const ALL = [];
window.MINO_MENU.forEach(g => g.items.forEach(i => ALL.push(Object.assign({ group: g.id }, i))));
const byId = (id) => ALL.find(i => i.id === id);
/* monogram shown in the photo slot when an item has no photo yet */
const mono = (i) => ((i.nameEn || i.nameAr || "").trim().charAt(0) || "·").toUpperCase();

/* QR table link (?table=N): dine-in only, table number goes into the order */
let TABLE = "";
try {
  const m = /^\d{1,3}$/.exec((new URLSearchParams(location.search).get("table") || "").trim());
  if (m) sessionStorage.setItem("minos-table", String(+m[0]));
  TABLE = sessionStorage.getItem("minos-table") || "";
} catch (e) {}

/* ---------- cart state ---------- */
let cart = [];
try { cart = (JSON.parse(localStorage.getItem(CART_KEY)) || []).filter(l => byId(l.id)); } catch (e) { cart = []; }
const saveCart = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} };
const cartLines = () => cart.map(l => ({ ...l, item: byId(l.id) }));
const cartQty = () => cart.reduce((a, l) => a + l.qty, 0);
const allPriced = () => cartLines().every(l => l.item.price != null);
const cartTotal = () => cartLines().reduce((a, l) => a + (l.item.price || 0) * l.qty, 0);
const CUST_KEY = "minos-customer-v1";
let customer = { type: TABLE ? "dineIn" : "delivery", name: "", address: "", phone: "", notes: "" };
try { const c = JSON.parse(localStorage.getItem(CUST_KEY)) || {}; ["name", "address", "phone"].forEach(k => { if (typeof c[k] === "string") customer[k] = c[k]; }); } catch (e) {}
const saveCust = () => { try { localStorage.setItem(CUST_KEY, JSON.stringify({ name: customer.name, address: customer.address, phone: customer.phone })); } catch (e) {} };
let activeGroup = "all", query = "", toastTimer = null;

function toast(msg){
  const el = $("toast"); el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
}
function addToCart(id){
  const f = cart.find(l => l.id === id);
  if (f) f.qty = Math.min(99, f.qty + 1); else cart.push({ id, qty: 1 });
  saveCart(); refreshCartUI(); toast(t("added"));
}
function changeQty(id, d){
  const cur = cart.find(l => l.id === id);
  if (cur && cur.qty + d <= 0 && !confirm(t("confirmRemove"))) return;
  cart = cart.map(l => l.id === id ? { ...l, qty: Math.min(99, l.qty + d) } : l).filter(l => l.qty > 0);
  saveCart(); refreshCartUI(); if ($("cart-dlg").open) renderCart();
}
function refreshCartUI(){
  const n = cartQty(), b = $("cart-badge");
  b.textContent = n; b.hidden = n === 0;
  const f = $("floating");
  f.hidden = n === 0 || $("cart-dlg").open;
  if (n) f.innerHTML = `<span>${t("viewCart")} <b>${n}</b></span><strong>${allPriced() ? fmt(cartTotal()) : t("priceTbc")} ${lang === "ar" ? "←" : "→"}</strong>`;
}

const descOf = (i) => lang === "ar" ? i.descAr : i.descEn;
const sizeOf = (i) => lang === "ar" ? i.sizeAr : i.sizeEn;

/* ---------- menu ---------- */
function renderTabs(){
  const tabs = $("menu-tabs");
  const mk = (id, label) => `<button type="button" role="tab" class="tab${activeGroup === id ? " active" : ""}" data-g="${id}" aria-selected="${activeGroup === id}">${esc(label)}</button>`;
  tabs.innerHTML = mk("all", t("all")) + window.MINO_MENU.map(g => mk(g.id, lang === "ar" ? g.titleAr : g.titleEn)).join("");
  tabs.querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => { activeGroup = b.dataset.g; renderTabs(); renderMenu(); }));
}
function renderMenu(){
  const host = $("menu-groups");
  host.innerHTML = "";
  const q = query.trim().toLowerCase();
  let shown = 0;
  window.MINO_MENU.forEach(group => {
    if (activeGroup !== "all" && activeGroup !== group.id) return;
    const items = group.items.filter(i => !q || (i.nameAr + " " + i.nameEn).toLowerCase().includes(q));
    if (!items.length) return;
    shown += items.length;
    const g = document.createElement("div");
    g.className = "menu-group";
    g.id = "g-" + group.id;
    g.innerHTML = `<div class="menu-group-head"><h3>${esc(lang === "ar" ? group.titleAr : group.titleEn)}</h3><span>${items.length}</span></div><ul class="menu-grid"></ul>`;
    const ul = g.querySelector("ul");
    items.forEach(item => {
      const li = document.createElement("li");
      li.className = "mcard";
      const media = item.img ? `<img src="${esc(item.img)}" alt="${esc(item.imgAlt || "")}" loading="lazy">` : `<div class="ph ph-mono" aria-hidden="true">${esc(mono(item))}</div>`;
      const price = item.price != null ? `<strong class="price">${fmt(item.price)}</strong>` : `<span class="price-note">${t("ph")}</span>`;
      li.innerHTML = `<button type="button" class="mcard-photo" data-d="${esc(item.id)}" aria-label="${esc(t("details"))}: ${esc(nm(item))}">${media}</button>
        <div class="mcard-body"><h4>${esc(nm(item))}</h4>${descOf(item) ? `<p class="mdesc">${esc(descOf(item))}</p>` : ""}
        <div class="mcard-bottom">${price}<button type="button" class="add" data-a="${esc(item.id)}" aria-label="${esc(t("add"))} ${esc(nm(item))}">+</button></div>
        <button type="button" class="detail-link" data-d="${esc(item.id)}">${t("details")}</button></div>`;
      ul.appendChild(li);
    });
    host.appendChild(g);
  });
  $("no-results").hidden = shown > 0;
  host.querySelectorAll("[data-a]").forEach(b => b.addEventListener("click", () => addToCart(b.dataset.a)));
  host.querySelectorAll("[data-d]").forEach(b => b.addEventListener("click", () => openItem(b.dataset.d)));
}

/* ---------- dialogs ---------- */
function dlgShell(dlg, title, inner){
  dlg.innerHTML = `<div class="modal-head"><h2>${title}</h2><button type="button" class="icon" data-close aria-label="${esc(t("close"))}"><svg viewBox="0 0 14 14" width="15" height="15" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg></button></div>${inner}`;
  dlg.querySelector("[data-close]").addEventListener("click", () => dlg.close());
}
["item-dlg", "cart-dlg"].forEach(id => {
  const d = $(id);
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
  d.addEventListener("close", refreshCartUI);
});
function openItem(id){
  const i = byId(id), d = $("item-dlg");
  dlgShell(d, esc(nm(i)), `${i.img ? `<img class="detail-photo" src="${esc(i.img)}" alt="${esc(i.imgAlt || "")}">` : ""}
    ${descOf(i) ? `<p class="dlg-desc">${esc(descOf(i))}</p>` : ""}
    ${sizeOf(i) ? `<p class="muted">${t("size")}: ${esc(sizeOf(i))}</p>` : ""}
    <p class="muted dlg-price">${i.price != null ? fmt(i.price) : t("askPrice")}</p>
    <button type="button" class="primary full" id="dlg-add">${t("addToCart")}</button>`);
  d.querySelector("#dlg-add").addEventListener("click", () => { addToCart(id); d.close(); });
  d.showModal();
}
function openCart(){ renderCart(); const d = $("cart-dlg"); if (!d.open) d.showModal(); refreshCartUI(); }
function renderCart(){
  const d = $("cart-dlg"), lines = cartLines();
  if (!lines.length){
    dlgShell(d, t("yourCart"), `<div class="empty"><h3>${t("emptyCart")}</h3><p>${t("emptyCartText")}</p><button type="button" class="primary" id="back">${t("backMenu")}</button></div>`);
    d.querySelector("#back").addEventListener("click", () => d.close());
    return;
  }
  const priced = allPriced();
  dlgShell(d, t("yourCart"), `
    <div class="cart-toolbar"><span>${t("cartCount").replace("{n}", cartQty())}</span><button type="button" class="clear-cart" id="clear">${t("clearCart")}</button></div>
    <div class="cart-lines">${lines.map(l => `
      <div class="cart-line"><div><b>${esc(nm(l.item))}</b>
        ${l.item.price != null ? `<p class="muted">${t("unit")}: ${fmt(l.item.price)}</p>` : ""}
        <div class="qty"><button type="button" data-q="${esc(l.id)}" data-d="-1" aria-label="-">−</button><span>${l.qty}</span><button type="button" data-q="${esc(l.id)}" data-d="1" aria-label="+">+</button></div></div>
        <div>${l.item.price != null ? `<strong>${fmt(l.item.price * l.qty)}</strong>` : ""}<button type="button" class="danger" data-r="${esc(l.id)}">${t("remove")}</button></div></div>`).join("")}</div>
    <div class="total"><span>${t("itemsTotal")}</span><b>${priced ? fmt(cartTotal()) : t("priceTbc")}</b></div>
    ${TABLE ? "" : `<div class="total sub"><span>${t("deliveryFee")}</span><b>${fmt(feeNow())}</b></div>
    <div class="total grand"><span>${t("grandTotal")}</span><b>${priced ? fmt(cartTotal() + feeNow()) : t("priceTbc")}</b></div>
    ${INFO.minOrder ? `<p class="notice${priced && cartTotal() < INFO.minOrder ? " warn" : ""}">${t("minOrderNote").replace("{n}", fmt(INFO.minOrder))}</p>` : ""}`}
    <form id="co"><h3>${t("orderDetails")}</h3>
      <div class="order-types">
        ${TABLE ? "" : `<label><input type="radio" name="type" value="delivery" checked> ${t("delivery")}</label>`}
        ${TABLE ? `<label><input type="radio" name="type" value="dineIn" checked> ${t("dineIn")}</label>` : `<span class="muted">${t("deliveryOnly")}</span>`}
      </div>
      ${TABLE ? `<p class="notice"><b>${t("table")} ${esc(TABLE)}</b></p>` : ""}
      <label class="field">${t("name")} *<input name="name" type="text" required maxlength="100"></label>
      ${TABLE ? "" : `<label class="field">${t("address")} *<input name="address" type="text" required maxlength="500"></label>`}
      <label class="field">${t("phoneLbl")} *<input name="phone" type="tel" required maxlength="100"></label>
      <label class="field">${t("notes")}<textarea name="notes" maxlength="1500"></textarea></label>
      <p class="muted">${t("waNoteNew")}</p>
      <p role="alert" class="error" id="err" hidden></p>
      <div class="sticky-co"><div class="sticky-total"><span>${TABLE ? t("itemsTotal") : t("grandTotal")}</span><b>${priced ? fmt(cartTotal() + feeNow()) : t("priceTbc")}</b></div><button class="primary full" type="submit">${t("continueWa")}</button></div></form>`);
  const f = d.querySelector("#co");
  ["name", "address", "phone", "notes"].forEach(k => { if (f.elements[k]) { f.elements[k].value = customer[k]; f.elements[k].addEventListener("input", e => { customer[k] = e.target.value; saveCust(); }); } });
  d.querySelector("#clear").addEventListener("click", () => { if (!confirm(t("confirmClear"))) return; cart = []; saveCart(); refreshCartUI(); renderCart(); });
  d.querySelectorAll("[data-q]").forEach(b => b.addEventListener("click", () => changeQty(b.dataset.q, +b.dataset.d)));
  d.querySelectorAll("[data-r]").forEach(b => b.addEventListener("click", () => { if (!confirm(t("confirmRemove"))) return; cart = cart.filter(l => l.id !== b.dataset.r); saveCart(); refreshCartUI(); renderCart(); }));
  f.addEventListener("submit", checkout);
}
function orderText(){
  const lines = cartLines(), priced = allPriced();
  const m = (n) => Number(n).toLocaleString("ar-EG") + " ج.م";
  return [
    I18N.ar.waTitle,
    "نوع الطلب: " + (TABLE ? I18N.ar.dineIn : I18N.ar.delivery),
    I18N.ar.name + ": " + customer.name,
    ...(TABLE ? ["ترابيزة: " + TABLE] : [I18N.ar.address + ": " + customer.address]),
    I18N.ar.phoneLbl + ": " + customer.phone,
    "",
    ...lines.flatMap((l, n) => [
      `${n + 1}. ${l.item.nameAr}`,
      l.item.price != null ? `الكمية: ${l.qty} × سعر الصنف: ${m(l.item.price)} | إجمالي البند: ${m(l.item.price * l.qty)}` : `الكمية: ${l.qty} (السعر هيتأكد)`,
      ""
    ]),
    priced ? `إجمالي الأصناف: ${m(cartTotal())}` : "إجمالي الأصناف: يتأكد من المحل",
    ...(TABLE ? [] : [`${I18N.ar.deliveryFee}: ${m(feeNow())}`, priced ? `${I18N.ar.grandTotal}: ${m(cartTotal() + feeNow())}` : ""]),
    `${I18N.ar.notes}: ${customer.notes || "لا توجد"}`,
    "",
    TABLE ? "" : I18N.ar.delivNote
  ].join("\n");
}
function checkout(e){
  e.preventDefault();
  const err = $("err"); err.hidden = true;
  if (!cart.length) return;
  const phone = customer.phone.replace(/[٠-٩]/g, c => "٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/[\s()+-]/g, "");
  if (!/^\d{8,15}$/.test(phone)) { err.textContent = t("errPhone"); err.hidden = false; return; }
  if (!TABLE && INFO.minOrder && allPriced() && cartTotal() < INFO.minOrder) { err.textContent = t("minOrderMsg").replace("{n}", fmt(INFO.minOrder)); err.hidden = false; return; }
  const url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(orderText());
  let win = null;
  try { win = window.open(url, "_blank"); if (win) win.opener = null; } catch (x) {}
  showSent(url);
}
function showSent(url){
  const d = $("cart-dlg");
  dlgShell(d, t("sentTitle"), `<div class="empty"><p>${t("sentText")}</p>
    <a class="primary full" href="${esc(url)}" target="_blank" rel="noopener">${t("sentAgain")}</a>
    <button type="button" class="primary full" id="sent-yes">${t("sentYes")}</button>
    <button type="button" class="ghost full" id="sent-back">${t("sentBack")}</button></div>`);
  d.querySelector("#sent-yes").addEventListener("click", () => { cart = []; saveCart(); customer.notes = ""; refreshCartUI(); d.close(); });
  d.querySelector("#sent-back").addEventListener("click", renderCart);
}

$("cart-btn").addEventListener("click", openCart);
$("floating").addEventListener("click", openCart);
$("menu-search").addEventListener("input", e => { query = e.target.value; renderMenu(); });
function renderVisit(){
  const el = $("visit-info"); if (!el) return;
  const rows = [["📍", esc(t("address"))], ["📞", `<a href="tel:+201007155000">01007155000</a>`]];
  if (INFO.hoursAr) rows.push(["🕘", esc(lang === "ar" ? INFO.hoursAr : INFO.hoursEn)]);
  if (INFO.zonesAr) rows.push(["🛵", esc(lang === "ar" ? INFO.zonesAr : INFO.zonesEn)]);
  if (INFO.mapUrl) rows.push(["🗺", `<a href="${esc(INFO.mapUrl)}" target="_blank" rel="noopener">${t("mapOpen")}</a>`]);
  rows.push(["f", `<a href="https://www.facebook.com/people/Minos/61554114565502/" target="_blank" rel="noopener">${t("fb")}</a>`]);
  el.innerHTML = rows.map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("");
}
function applyLang(){
  document.documentElement.lang = lang === "ar" ? "ar" : "en";
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[lang][key] != null) el.innerHTML = I18N[lang][key];
  });
  document.getElementById("lang-btn").textContent = lang === "ar" ? "EN" : "عربي";
  document.querySelectorAll(".wa-link").forEach(a => {
    a.href = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;
  });
  $("menu-search").placeholder = t("searchPh");
  document.querySelectorAll("[data-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.aria === "search" ? "searchAria" : el.dataset.aria)));
  renderVisit();
  renderTabs();
  renderMenu();
  if ($("cart-dlg").open) renderCart();
  refreshCartUI();
  observeReveals();
}

let observer = null;
function observeReveals(){
  if (observer) observer.disconnect();
  observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.in)").forEach(el => observer.observe(el));
}

document.getElementById("lang-btn").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  applyLang();
});

applyLang();
