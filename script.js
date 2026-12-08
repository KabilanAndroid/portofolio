// Builds the page from content.js. You normally don't need to edit this file.
const P = PORTFOLIO;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const initialsOf = (s) => s.split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
const initials = initialsOf(P.name);

const ICONS = {
  github: '<svg class="fill" viewBox="0 0 24 24"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.5.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>',
  linkedin: '<svg class="fill" viewBox="0 0 24 24"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5Z"/></svg>',
  twitter: '<svg class="fill" viewBox="0 0 24 24"><path d="M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.8 2.3h7l4.8 6.4 5.6-6.4Zm-1.2 17.9h1.9L7 4.2H5l12 16Z"/></svg>',
  email: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  lockSmall: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  play: '<svg class="fill" viewBox="0 0 24 24"><path d="M4 2.6v18.8c0 .5.5.8.9.6L21 12.6c.4-.3.4-.9 0-1.2L4.9 2c-.4-.2-.9.1-.9.6Z"/></svg>',
  apple: '<svg class="fill" viewBox="0 0 24 24"><path d="M16.4 12.8c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.5 1.3 0 1.8-.8 3.3-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4ZM13.9 5.2c.7-.9 1.2-2 1-3.2-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1.1 3.1 1.1.1 2.3-.6 3-1.4Z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  mobile: '<svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg>',
  frontend: '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M7 4v5"/></svg>',
  backend: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/></svg>',
  tools: '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0 5 5l-8.4 8.4a2.1 2.1 0 0 1-3-3l8.4-8.4Z"/><path d="M14.7 6.3 17 4l3 3-2.3 2.3"/></svg>',
  deploy: '<svg viewBox="0 0 24 24"><path d="M12 15V3m0 0-4 4m4-4 4 4"/><path d="M5 12a5 5 0 0 0 0 10h14a4 4 0 0 0 0-8"/></svg>',
  code: '<svg viewBox="0 0 24 24"><path d="m8 6-6 6 6 6M16 6l6 6-6 6"/></svg>',
};
const skillIcon = (name) => {
  const n = name.toLowerCase();
  if (n.includes("mobile")) return ICONS.mobile;
  if (n.includes("front")) return ICONS.frontend;
  if (n.includes("back") || n.includes("data")) return ICONS.backend;
  if (n.includes("deploy") || n.includes("devops") || n.includes("cloud")) return ICONS.deploy;
  if (n.includes("tool")) return ICONS.tools;
  return ICONS.code;
};
const GRADS = [
  "linear-gradient(135deg,#7c5cff,#22d3ee)",
  "linear-gradient(135deg,#f43f5e,#f59e0b)",
  "linear-gradient(135deg,#10b981,#3b82f6)",
  "linear-gradient(135deg,#a855f7,#ec4899)",
];

/* Email: phones open their mail app (mailto); computers usually have no mail app set up,
   so there we open Gmail's compose window in a new tab. Every click also copies the address. */
const IS_PHONE = window.matchMedia("(pointer: coarse)").matches;
const EMAIL_URL = IS_PHONE
  ? "mailto:" + P.email
  : "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(P.email) +
    "&su=" + encodeURIComponent("Hello " + P.name.split(" ")[0]);
const EMAIL_ATTRS = `data-email ${IS_PHONE ? "" : 'target="_blank" rel="noopener"'}`;

function socialsHTML() {
  const items = Object.entries(P.links || {}).filter(([, url]) => url);
  if (P.email) items.push(["email", EMAIL_URL]);
  return items.map(([k, url]) =>
    `<a href="${esc(url)}" ${k === "email" ? EMAIL_ATTRS : 'target="_blank" rel="noopener"'} aria-label="${k}">${ICONS[k] || k}</a>`).join("");
}

function showToast(msg) {
  let t = document.getElementById("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => t.classList.remove("show"), 2600);
}

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-email]");
  if (!el || !P.email) return;
  if (navigator.clipboard) navigator.clipboard.writeText(P.email).then(() => showToast("Email copied: " + P.email)).catch(() => {});
});

/* ---------- Basic info ---------- */
document.title = `${P.name} | ${P.role}`;
document.querySelector('meta[name="description"]').content = `${P.name}, ${P.role} based in ${P.location}. ${P.tagline}`;
$("logoMark").textContent = initials;
$("logoName").textContent = P.name;
$("heroName").innerHTML = `<span class="grad-text">${esc(P.name)}</span>`;
$("heroTagline").textContent = P.tagline;
if (!P.openToWork) $("openBadge").remove();
$("footerSocials").innerHTML = socialsHTML();
["resumeBtn", "navResume"].forEach((id) => (P.resume ? ($(id).href = P.resume) : $(id).remove()));
$("emailBtn").href = EMAIL_URL;
$("emailBtn").setAttribute("data-email", "");
if (!IS_PHONE) { $("emailBtn").target = "_blank"; $("emailBtn").rel = "noopener"; }
$("contactLine").textContent = [P.email, P.phone].filter(Boolean).join("   /   ");
$("contactLine").setAttribute("data-email", "");
$("contactLine").title = "Click to copy";
$("footerText").textContent = `© ${new Date().getFullYear()} ${P.name}. Designed & built by me.`;

/* ---------- Hero numbers (counted from projects) ---------- */
const allSkills = Object.values(P.skills).flat();
const liveCount = P.projects.filter((p) => /live|prod|publish/i.test(p.status || "")).length;
const bothStores = P.projects.filter((p) => p.playStore && p.appStore).length;
const heroStats = [
  { value: P.projects.length, label: "Projects shipped" },
  { value: liveCount, label: "Live in production" },
  { value: bothStores, label: "Apps on iOS & Android" },
].filter((x) => x.value > 0);
$("heroStats").innerHTML = heroStats.map((x) => `
  <div class="hstat"><strong data-count="${x.value}">${x.value}</strong><span>${esc(x.label)}</span></div>`).join("");

/* ---------- Profile card ---------- */
const stack = P.stack?.length ? P.stack : allSkills.slice(0, 4);
const seenIcons = new Set();
const shipped = P.projects.filter((p) => {
  const key = p.appIcon || p.badge || p.monogram || p.title;
  if (seenIcons.has(key)) return false;
  seenIcons.add(key); return true;
});
$("profileCard").innerHTML = `
  <div class="pf-top">
    <div class="pf-avatar">${P.photo ? `<img src="${esc(P.photo)}" alt="${esc(P.name)}">` : `<span>${esc(initials)}</span>`}</div>
    <div class="pf-id">
      <strong>${esc(P.name)}</strong>
      <span>${esc(P.role)}</span>
      ${P.location ? `<span class="pf-loc">${ICONS.pin}${esc(P.location)}</span>` : ""}
    </div>
  </div>
  <div class="pf-block">
    <p class="pf-label mono">Apps I've shipped</p>
    <div class="pf-apps">${shipped.map((p) => {
      const img = p.appIcon || p.badge;
      return `<a href="#projects" class="pf-app" title="${esc(p.title)}" style="--pc:${esc(p.color || "var(--grad)")}">
        ${img ? `<img src="${esc(img)}" alt="${esc(p.title)}">` : `<span>${esc(p.monogram || initialsOf(p.title))}</span>`}</a>`;
    }).join("")}</div>
  </div>
  <div class="pf-block">
    <p class="pf-label mono">Main stack</p>
    <div class="pf-stack">${stack.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
  </div>
  <div class="pf-foot"><div class="socials">${socialsHTML()}</div></div>`;

/* ---------- Typed roles ---------- */
(function typeRoles() {
  const roles = P.roles?.length ? P.roles : [P.role];
  const el = $("typed");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || roles.length === 1) { el.textContent = roles[0]; return; }
  let r = 0, i = 0, del = false;
  (function tick() {
    const word = roles[r];
    el.textContent = word.slice(0, i);
    if (!del && i === word.length) { del = true; return setTimeout(tick, 1800); }
    if (del && i === 0) { del = false; r = (r + 1) % roles.length; }
    i += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 70);
  })();
})();

/* ---------- Marquee ---------- */
const mq = allSkills.map((s) => `<span>${esc(s)}</span>`).join("");
$("marquee").innerHTML = mq + mq;

/* ---------- About ---------- */
$("aboutText").innerHTML = P.about.map((p) => `<p>${esc(p)}</p>`).join("");
const HL_ICONS = {
  mobile: ICONS.mobile, web: ICONS.frontend, server: ICONS.backend,
  chip: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
};
$("highlights").innerHTML = (P.highlights || []).map((h) => `
  <div class="card hl reveal">
    <span class="hl-icon">${HL_ICONS[h.icon] || ICONS.code}</span>
    <h4>${esc(h.title)}</h4>
    <p>${esc(h.text)}</p>
  </div>`).join("");

/* ---------- Skills ---------- */
$("skillsGrid").innerHTML = Object.entries(P.skills).map(([group, list]) => `
  <div class="card reveal">
    <div class="skill-head">
      <div class="skill-icon">${skillIcon(group)}</div>
      <div><h4>${esc(group)}</h4><small>${list.length} skills</small></div>
    </div>
    <div class="tags">${list.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div>
  </div>`).join("");

/* ---------- Projects: filter tabs + showcase cards ---------- */
const FEATURE_ICONS = {
  calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/></svg>',
  pulse: '<svg viewBox="0 0 24 24"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  cloud: '<svg viewBox="0 0 24 24"><path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1 0 8H7Z"/></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
  card: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></svg>',
  cart: '<svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H6"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3Z"/></svg>',
  grid: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  tag: '<svg viewBox="0 0 24 24"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
  bell: '<svg viewBox="0 0 24 24"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>',
  pill: '<svg viewBox="0 0 24 24"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>',
  scan: '<svg viewBox="0 0 24 24"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/></svg>',
  folder: '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4V3Z"/></svg>',
  wifi: '<svg viewBox="0 0 24 24"><path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/></svg>',
  box: '<svg viewBox="0 0 24 24"><path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>',
};
function featureIcon(name) {
  const n = name.toLowerCase();
  if (/wifi|network|internet|hotspot|raspberry/.test(n)) return FEATURE_ICONS.wifi;
  if (/rfid|nfc|barcode/.test(n)) return FEATURE_ICONS.scan;
  if (/\bapk\b|release|deliver|\bship/.test(n)) return FEATURE_ICONS.box;
  if (/locat|locator|map|nearby/.test(n)) return FEATURE_ICONS.pin;
  if (/favou?rite|wish|bookmark|saved/.test(n)) return FEATURE_ICONS.bookmark;
  if (/cart|order/.test(n)) return FEATURE_ICONS.cart;
  if (/agenda|calend|schedul/.test(n)) return FEATURE_ICONS.calendar;
  if (/alert|notif/.test(n)) return FEATURE_ICONS.bell;
  if (/prescri|ordonn/.test(n)) return FEATURE_ICONS.pill;
  if (/ocr|scan|document|upload/.test(n)) return FEATURE_ICONS.scan;
  if (/record|dossier|patient|\bfiles?\b/.test(n)) return FEATURE_ICONS.folder;
  if (/messag|chat/.test(n)) return FEATURE_ICONS.chat;
  if (/holter|ecg|heart|health|vital/.test(n)) return FEATURE_ICONS.pulse;
  if (/family|pharma|lab/.test(n)) return FEATURE_ICONS.user;
  if (/appoint|rendez|book/.test(n)) return FEATURE_ICONS.clock;
  if (/auth|login|role|secur/.test(n)) return FEATURE_ICONS.lock;
  if (/verif|trust|safe/.test(n)) return FEATURE_ICONS.shield;
  if (/personal|recommend|suggest/.test(n)) return FEATURE_ICONS.heart;
  if (/regist|profile|sign ?up|account/.test(n)) return FEATURE_ICONS.user;
  if (/search|match|find|filter/.test(n)) return FEATURE_ICONS.search;
  if (/story|stories|gallery|wedding|love/.test(n)) return FEATURE_ICONS.heart;
  if (/pay|plan|subscri|checkout|billing/.test(n)) return FEATURE_ICONS.card;
  if (/review|rating|star/.test(n)) return FEATURE_ICONS.star;
  if (/categor|vendor|catalog|grid/.test(n)) return FEATURE_ICONS.grid;
  if (/deal|offer|discount|coupon/.test(n)) return FEATURE_ICONS.tag;
  if (/family|account|user/.test(n)) return FEATURE_ICONS.user;
  if (/chart|analyt|insight|report/.test(n)) return FEATURE_ICONS.chart;
  if (/cloud|sync|backup/.test(n)) return FEATURE_ICONS.cloud;
  return FEATURE_ICONS.spark;
}
const statusClass = (s = "") => /live|prod|publish/i.test(s) ? "live" : /client|private|apk/i.test(s) ? "client" : /dev|progress|beta/i.test(s) ? "dev" : "muted";
const hostOf = (url) => { try { return new URL(url).host.replace(/^www\./, ""); } catch { return ""; } };

function badgeHTML(p) {
  const img = p.appIcon || p.badge;
  if (img) return `<div class="pc-badge is-img"><img src="${esc(img)}" alt="${esc(p.title)} icon"></div>`;
  return `<div class="pc-badge"><span>${esc(p.monogram || initialsOf(p.title))}</span></div>`;
}

function projectCardHTML(p, i) {
  const mobile = p.type === "mobile";
  const kind = mobile ? "Mobile App" : "Web App";
  const kindIcon = mobile ? ICONS.mobile : ICONS.frontend;
  const accent = p.color || GRADS[i % GRADS.length];
  return `
  <article class="card pcard" data-type="${mobile ? "mobile" : "web"}" style="--pc:${esc(accent)}">
    <span class="pc-num mono">${String(i + 1).padStart(2, "0")}</span>
    <div class="pc-main">
    <div class="pc-head">
      ${badgeHTML(p)}
      <div class="pc-meta">
        <span class="sc-kind">${kindIcon}${kind}</span>
        ${p.status ? `<span class="status ${statusClass(p.status)}"><i></i>${esc(p.status)}</span>` : ""}
      </div>
    </div>
    <h4 class="pc-title">${esc(p.title)}</h4>
    ${p.role ? `<p class="sc-role mono">// ${esc(p.role)}</p>` : ""}
    <p class="pc-desc">${esc(p.description)}</p>
    </div>
    <div class="pc-side">
    ${p.features?.length ? `
      <p class="sc-label mono">${esc(p.featuresLabel || p.features.length + " modules I built")}</p>
      <ul class="pc-feats">${p.features.map((f) => `
        <li title="${esc(f.desc || "")}"><span class="f-icon">${featureIcon(f.name)}</span>${esc(f.name)}</li>`).join("")}
      </ul>` : ""}
    <div class="pc-foot">
      <div class="tags">${p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <div class="project-links">
        ${p.live ? `<a class="btn btn-sm btn-primary" href="${esc(p.live)}" target="_blank" rel="noopener">Live site ${ICONS.arrow}</a>` : ""}
        ${p.playStore ? `<a class="btn btn-sm btn-primary" href="${esc(p.playStore)}" target="_blank" rel="noopener">${ICONS.play} Google Play</a>` : ""}
        ${p.appStore ? `<a class="btn btn-sm btn-ghost" href="${esc(p.appStore)}" target="_blank" rel="noopener">${ICONS.apple} App Store</a>` : ""}
        ${p.code ? `<a class="btn btn-sm btn-ghost" href="${esc(p.code)}" target="_blank" rel="noopener">${ICONS.github} Code</a>` : ""}
      </div>
    </div>
    </div>
  </article>`;
}

const webCount = P.projects.filter((p) => p.type !== "mobile").length;
const mobCount = P.projects.length - webCount;
$("projectsGrid").innerHTML = `
  <div class="tabs reveal" role="tablist">
    <span class="tab-indicator"></span>
    <button role="tab" data-filter="all" class="active">All <b>${P.projects.length}</b></button>
    <button role="tab" data-filter="web">${ICONS.frontend}Web Apps <b>${webCount}</b></button>
    <button role="tab" data-filter="mobile">${ICONS.mobile}Mobile Apps <b>${mobCount}</b></button>
  </div>
  <div class="pgrid">${P.projects.map(projectCardHTML).join("")}</div>`;

function applyFilter(filter) {
  const shown = [];
  document.querySelectorAll(".pcard").forEach((el) => {
    const show = filter === "all" || el.dataset.type === filter;
    el.hidden = !show;
    el.classList.remove("wide");
    if (show) {
      shown.push(el);
      el.classList.remove("enter"); void el.offsetWidth; el.classList.add("enter");
    }
  });
  // an odd card left alone on the last row spans the full width
  if (shown.length % 2 === 1) shown[shown.length - 1].classList.add("wide");
}
function moveIndicator(btn) {
  const ind = document.querySelector(".tab-indicator");
  ind.style.width = btn.offsetWidth + "px";
  ind.style.transform = `translateX(${btn.offsetLeft - 6}px)`;
}
document.querySelectorAll(".tabs button").forEach((btn) => btn.addEventListener("click", () => {
  document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("active", b === btn));
  moveIndicator(btn);
  applyFilter(btn.dataset.filter);
}));
applyFilter("all");
requestAnimationFrame(() => moveIndicator(document.querySelector(".tabs button.active")));
addEventListener("resize", () => moveIndicator(document.querySelector(".tabs button.active")));

/* ---------- Timeline ---------- */
const tl = [
  ...(P.experience || []).map((e) => ({ ...e, type: "Work" })),
  ...(P.education || []).map((e) => ({ ...e, type: "Education" })),
];
$("timeline").innerHTML = tl.map((e) => `
  <div class="tl-item reveal">
    <div class="tl-period">${esc(e.period)}</div>
    <div class="card">
      <span class="tl-type">${e.type}</span>
      <h4>${esc(e.title)}</h4>
      ${e.company ? `<div class="tl-company">${esc(e.company)}</div>` : ""}
      ${e.points?.length ? `<ul>${e.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    </div>
  </div>`).join("");

/* ---------- Theme ---------- */
if (!localStorage.getItem("theme")) document.documentElement.dataset.theme = "dark";
$("themeToggle").addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  localStorage.setItem("theme", root.dataset.theme);
});

/* ---------- Mobile menu ---------- */
$("menuBtn").addEventListener("click", () => $("navLinks").classList.toggle("open"));
document.querySelectorAll("#navLinks a").forEach((a) => a.addEventListener("click", () => $("navLinks").classList.remove("open")));

/* ---------- Scroll: nav, progress, active link ---------- */
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll("#navLinks a")];
function onScroll() {
  const y = scrollY;
  $("nav").classList.toggle("scrolled", y > 20);
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  let current = "";
  sections.forEach((s) => { if (y >= s.offsetTop - 140) current = s.id; });
  navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Card spotlight ---------- */
document.addEventListener("pointermove", (e) => {
  const card = e.target.closest?.(".card");
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--x", e.clientX - r.left + "px");
  card.style.setProperty("--y", e.clientY - r.top + "px");
});

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("visible");
    io.unobserve(en.target);
  });
}, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach((el, i) => {
  if (el.closest(".hero")) el.style.transitionDelay = `${Math.min(i, 8) * 80}ms`;
  io.observe(el);
});
