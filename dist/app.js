// src/data.ts
var ENGAGEMENTS = ["Class project", "Guest speaker", "Case study", "Site visit"];
var REQUEST_STAGES = ["Submitted", "In review", "Sponsor contacted", "Confirmed"];
var SUBMISSION_STAGES = ["Submitted", "In review", "Approved", "Listed"];
var TERMS = ["Spring 2027", "Summer 2027", "Fall 2027"];
var SPONSORS = [
  {
    id: "acme",
    name: "Acme Industries",
    industry: "Manufacturing",
    location: "Waltham, MA",
    size: "1,000\u20135,000",
    website: "acme.example.com",
    availability: "Available",
    engagement: ["Class project", "Site visit", "Guest speaker"],
    topics: ["Operations", "Supply chain", "Lean"],
    about: "Acme designs and builds industrial components for aerospace and medical devices. Their operations team has partnered with faculty on process-improvement projects for several years.",
    projectIdeas: [
      "Reduce changeover time on a high-mix production line",
      "Build a demand forecast for spare-parts inventory",
      "Evaluate nearshoring options for a key supplier"
    ],
    pastCourses: ["OM 310 Operations Management", "GB 214 Business Analytics"],
    contact: { name: "Dana Whitfield", title: "Director, Operations Excellence", email: "dana.w@acme.example.com" }
  },
  {
    id: "blue-fluid",
    name: "Blue Fluid Co.",
    industry: "Consumer goods",
    location: "Boston, MA",
    size: "200\u2013500",
    website: "bluefluid.example.com",
    availability: "Limited",
    engagement: ["Class project", "Case study"],
    topics: ["Marketing", "Brand strategy", "Consumer research"],
    about: "Blue Fluid is a fast-growing beverage brand selling direct-to-consumer and through regional grocers. Their marketing team is looking for fresh student perspective on Gen Z audiences.",
    projectIdeas: ["Launch plan for a new flavor line", "Social campaign measurement framework"],
    pastCourses: ["MK 300 Marketing Strategy"],
    contact: { name: "Priya Raman", title: "Head of Brand", email: "priya@bluefluid.example.com" }
  },
  {
    id: "delta",
    name: "Delta Inc.",
    industry: "Technology",
    location: "Cambridge, MA",
    size: "500\u20131,000",
    website: "delta.example.com",
    availability: "Available",
    engagement: ["Class project", "Guest speaker"],
    topics: ["Data science", "Product", "UX research"],
    about: "Delta builds workflow software for mid-size finance teams. Product and data teams regularly host student projects and speak in analytics courses.",
    projectIdeas: ["Churn prediction model", "Usability study of onboarding flow", "Pricing page A/B test design"],
    pastCourses: ["CS 350 Machine Learning", "IDCC 250 UX Design"],
    contact: { name: "Marcus Lee", title: "VP Product", email: "marcus.lee@delta.example.com" }
  },
  {
    id: "northwind",
    name: "Northwind Analytics",
    industry: "Technology",
    location: "Remote",
    size: "50\u2013200",
    website: "northwind.example.com",
    availability: "Limited",
    engagement: ["Case study", "Guest speaker"],
    topics: ["Data visualization", "BI", "SQL"],
    about: "Northwind is a boutique analytics consultancy helping nonprofits make sense of their data.",
    projectIdeas: ["Dashboard redesign for a food bank network"],
    pastCourses: ["CS 150 Intro to Data"],
    contact: { name: "Elena Ortiz", title: "Principal", email: "elena@northwind.example.com" }
  },
  {
    id: "harbor",
    name: "Harbor Health Partners",
    industry: "Healthcare",
    location: "Worcester, MA",
    size: "5,000+",
    website: "harborhealth.example.com",
    availability: "Available",
    engagement: ["Class project", "Site visit", "Case study"],
    topics: ["Healthcare admin", "Process improvement", "Finance"],
    about: "Harbor Health operates community hospitals and clinics across central Massachusetts, with a strong focus on patient-experience improvements.",
    projectIdeas: ["Patient wait-time analysis", "Cost model for telehealth expansion"],
    pastCourses: ["HS 320 Health Systems", "FI 305 Corporate Finance"],
    contact: { name: "Robert Chen", title: "Chief Strategy Officer", email: "rchen@harborhealth.example.com" }
  },
  {
    id: "lumen",
    name: "Lumen Retail Group",
    industry: "Retail",
    location: "Providence, RI",
    size: "1,000\u20135,000",
    website: "lumenretail.example.com",
    availability: "Unavailable",
    engagement: ["Guest speaker"],
    topics: ["Merchandising", "E-commerce"],
    about: "Lumen runs a portfolio of specialty home-goods stores. Currently at capacity for the coming term.",
    projectIdeas: ["Omnichannel inventory visibility"],
    pastCourses: ["MK 220 Retail Management"],
    contact: { name: "Sasha Novak", title: "Talent Partner", email: "snovak@lumenretail.example.com" }
  },
  {
    id: "summit",
    name: "Summit Financial",
    industry: "Financial services",
    location: "Boston, MA",
    size: "5,000+",
    website: "summitfin.example.com",
    availability: "Available",
    engagement: ["Case study", "Guest speaker", "Class project"],
    topics: ["Fintech", "Risk", "Accounting"],
    about: "Summit is a regional wealth-management firm investing heavily in digital advice tools.",
    projectIdeas: ["Robo-advisor feature benchmarking", "Fraud signal exploration"],
    pastCourses: ["FI 410 Fintech", "AC 340 Audit"],
    contact: { name: "Gwen Adair", title: "Campus Relations Lead", email: "gadair@summitfin.example.com" }
  },
  {
    id: "greenleaf",
    name: "GreenLeaf Energy",
    industry: "Energy",
    location: "Lowell, MA",
    size: "200\u2013500",
    website: "greenleaf.example.com",
    availability: "Available",
    engagement: ["Class project", "Site visit"],
    topics: ["Sustainability", "Policy", "Finance"],
    about: "GreenLeaf develops community solar projects and works with towns on clean-energy adoption.",
    projectIdeas: ["Community solar adoption survey", "ESG reporting template"],
    pastCourses: ["NASC 330 Sustainability"],
    contact: { name: "Tom\xE1s Rivera", title: "Program Manager", email: "trivera@greenleaf.example.com" }
  }
];
var INDUSTRIES = [...new Set(SPONSORS.map((s) => s.industry))].sort();
function seedItems() {
  const d = (days) => new Date(Date.now() - days * 864e5).toISOString();
  return [
    {
      id: "r-1001",
      kind: "request",
      title: "Acme Industries",
      sponsorId: "acme",
      subtitle: "OM 310 \xB7 Spring 2027 \xB7 Class project",
      createdAt: d(12),
      stage: 2,
      details: { Course: "OM 310 Operations Management", Term: "Spring 2027", Students: "32" }
    },
    {
      id: "s-2001",
      kind: "submission",
      title: "Pinecrest Robotics",
      subtitle: "Technology \xB7 Contact: J. Alvarez",
      createdAt: d(6),
      stage: 1,
      details: { Industry: "Technology", Contact: "Jamie Alvarez" }
    },
    {
      id: "r-1002",
      kind: "request",
      title: "Delta Inc.",
      sponsorId: "delta",
      subtitle: "CS 350 \xB7 Spring 2027 \xB7 Guest speaker",
      createdAt: d(2),
      stage: 0,
      details: { Course: "CS 350 Machine Learning", Term: "Spring 2027", Students: "24" }
    }
  ];
}

// src/state.ts
var KEY = "sponsor-proto:v1";
var emptyFilters = () => ({ q: "", industries: [], availability: [], engagement: [], sort: "name" });
function load() {
  try {
    const raw2 = localStorage.getItem(KEY);
    if (raw2) return { ...JSON.parse(raw2), filters: emptyFilters() };
  } catch {
  }
  return { user: null, items: seedItems(), view: "table", filters: emptyFilters() };
}
var state = load();
function save() {
  try {
    const { filters: _f, ...persisted } = state;
    localStorage.setItem(KEY, JSON.stringify(persisted));
  } catch {
  }
}
function addItem(item) {
  state.items.unshift(item);
  save();
}
function findItem(id) {
  return state.items.find((i) => i.id === id);
}
function resetDemo(empty = false) {
  state.items = empty ? [] : seedItems();
  state.filters = emptyFilters();
  save();
}
var newId = (prefix) => `${prefix}-${Math.floor(1e3 + Math.random() * 9e3)}`;

// src/ui.ts
var Raw = class {
  constructor(value) {
    this.value = value;
  }
  toString() {
    return this.value;
  }
};
var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
var esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ESC[c]);
var raw = (s) => new Raw(s);
function render(v) {
  if (v == null || v === false) return "";
  if (v instanceof Raw) return v.value;
  if (Array.isArray(v)) return v.map(render).join("");
  return esc(v);
}
function html(strings, ...vals) {
  let out = strings[0];
  vals.forEach((v, i) => out += render(v) + strings[i + 1]);
  return new Raw(out);
}
var $ = (sel, root = document) => root.querySelector(sel);
function navigate(hash) {
  if (location.hash === hash) window.dispatchEvent(new HashChangeEvent("hashchange"));
  else location.hash = hash;
}
function fmtDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
var initials = (name) => name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
function toast(message) {
  const host = $("#toasts");
  const el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");
  el.textContent = message;
  host.appendChild(el);
  setTimeout(() => el.classList.add("out"), 2800);
  setTimeout(() => el.remove(), 3200);
}
function openModal(opts) {
  closeModal();
  const host = $("#modal-root");
  host.innerHTML = html`
    <div class="modal-backdrop" data-close-modal>
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button class="icon-btn modal-x" aria-label="Close" data-close-modal>&times;</button>
        <h2 id="modal-title">${opts.title}</h2>
        <div class="modal-body">${opts.body}</div>
        <div class="modal-actions">
          ${opts.actions.map((a, i) => html`<button class="btn btn-${a.variant ?? "ghost"}" data-modal-action="${i}">${a.label}</button>`)}
        </div>
      </div>
    </div>`.value;
  host.querySelectorAll("[data-modal-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const a = opts.actions[Number(btn.dataset.modalAction)];
      closeModal();
      a.onClick?.();
    });
  });
  host.querySelectorAll("[data-close-modal]").forEach(
    (el) => el.addEventListener("click", (e) => {
      if (e.target === el) closeModal();
    })
  );
  host.querySelector(".modal .btn-primary, .modal .btn-danger")?.focus();
}
function closeModal() {
  const host = $("#modal-root");
  if (host) host.innerHTML = "";
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
function stepper(stages, current, cancelled = false) {
  return html`
    <ol class="stepper ${cancelled ? "is-cancelled" : ""}" aria-label="Progress">
      ${stages.map((s, i) => {
    const st = i < current ? "done" : i === current ? "current" : "todo";
    return html`<li class="step ${st}" ${i === current ? raw('aria-current="step"') : ""}>
          <span class="dot">${st === "done" ? raw("&#10003;") : ""}</span><span class="label">${s}</span>
        </li>`;
  })}
    </ol>`;
}
function badge(text, tone) {
  return html`<span class="badge badge-${tone}">${text}</span>`;
}
function availTone(a) {
  return a === "Available" ? "green" : a === "Limited" ? "amber" : "gray";
}
function emptyState(title, text, cta) {
  return html`
    <div class="empty">
      <div class="empty-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="28" height="28"><path fill="currentColor" d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm2 0v9h4l1 2h4l1-2h4V5z"/></svg>
      </div>
      <h3>${title}</h3>
      <p>${text}</p>
      ${cta ? html`<a class="btn btn-primary" href="${cta.href}">${cta.label}</a>` : ""}
    </div>`;
}
function breadcrumb(items) {
  return html`<nav class="crumbs" aria-label="Breadcrumb">
    ${items.map(
    (it, i) => html`${i ? raw('<span aria-hidden="true">/</span>') : ""}${it.href ? html`<a href="${it.href}">${it.label}</a>` : html`<span aria-current="page">${it.label}</span>`}`
  )}
  </nav>`;
}
function formData(form) {
  const fd = new FormData(form);
  const out = {};
  for (const key of new Set(fd.keys())) out[key] = fd.getAll(key).map(String).join(", ");
  return out;
}
function showErrors(form, errors) {
  form.querySelectorAll(".field-error").forEach((e) => e.remove());
  form.querySelectorAll(".invalid").forEach((e) => e.classList.remove("invalid"));
  const keys = Object.keys(errors);
  for (const k of keys) {
    const field = form.querySelector(`[data-field="${k}"]`);
    if (!field) continue;
    field.classList.add("invalid");
    const msg = document.createElement("p");
    msg.className = "field-error";
    msg.textContent = errors[k];
    field.appendChild(msg);
  }
  if (keys.length) form.querySelector(".invalid input, .invalid select, .invalid textarea")?.focus();
  return keys.length === 0;
}

// src/views/database.ts
var AVAIL = ["Available", "Limited", "Unavailable"];
var AVAIL_ORDER = { Available: 0, Limited: 1, Unavailable: 2 };
function filterSponsors() {
  const f = state.filters;
  const q = f.q.trim().toLowerCase();
  return SPONSORS.filter((s) => {
    if (q && ![s.name, s.industry, s.location, ...s.topics].join(" ").toLowerCase().includes(q)) return false;
    if (f.industries.length && !f.industries.includes(s.industry)) return false;
    if (f.availability.length && !f.availability.includes(s.availability)) return false;
    if (f.engagement.length && !f.engagement.some((e) => s.engagement.includes(e))) return false;
    return true;
  }).sort(
    (a, b) => f.sort === "availability" ? AVAIL_ORDER[a.availability] - AVAIL_ORDER[b.availability] || a.name.localeCompare(b.name) : a.name.localeCompare(b.name)
  );
}
var activeCount = () => state.filters.industries.length + state.filters.availability.length + state.filters.engagement.length;
function checkGroup(name, legend, options, selected) {
  return html`<fieldset><legend>${legend}</legend>
    ${options.map((o) => html`<label class="check"><input type="checkbox" name="${name}" value="${o}" ${selected.includes(o) ? "checked" : ""} /> ${o}</label>`)}
  </fieldset>`;
}
function chips() {
  const f = state.filters;
  const all = [
    ...f.industries.map((v) => ["industries", v]),
    ...f.availability.map((v) => ["availability", v]),
    ...f.engagement.map((v) => ["engagement", v])
  ];
  if (!all.length) return html``;
  return html`<div class="chips">
    ${all.map(([k, v]) => html`<button class="chip" data-remove="${k}" data-value="${v}" aria-label="Remove filter ${v}">${v} <span aria-hidden="true">&times;</span></button>`)}
    <button class="linklike" data-clear>Clear all</button>
  </div>`;
}
function table(list) {
  return html`<div class="table-wrap"><table class="data">
    <thead><tr><th>Sponsor</th><th>Industry</th><th>Engagement types</th><th>Topics</th><th>Availability</th><th><span class="sr">Actions</span></th></tr></thead>
    <tbody>
      ${list.map((s) => html`<tr data-href="#/sponsors/${s.id}">
        <td><div class="org"><span class="logo-sm">${initials(s.name)}</span><div><a href="#/sponsors/${s.id}">${s.name}</a><small>${s.location}</small></div></div></td>
        <td>${s.industry}</td>
        <td>${s.engagement.join(", ")}</td>
        <td>${s.topics.slice(0, 2).join(", ")}${s.topics.length > 2 ? html` <span class="muted">+${s.topics.length - 2}</span>` : ""}</td>
        <td>${badge(s.availability, availTone(s.availability))}</td>
        <td class="right"><a class="btn btn-sm btn-ghost" href="#/sponsors/${s.id}">View</a></td>
      </tr>`)}
    </tbody></table></div>`;
}
function grid(list) {
  return html`<div class="card-grid">
    ${list.map((s) => html`<a class="sponsor-card" href="#/sponsors/${s.id}">
      <div class="sc-top"><span class="logo-md">${initials(s.name)}</span>${badge(s.availability, availTone(s.availability))}</div>
      <h3>${s.name}</h3>
      <p class="muted">${s.industry} · ${s.location}</p>
      <div class="tags">${s.topics.map((t) => html`<span class="tag">${t}</span>`)}</div>
      <p class="sc-foot">${s.engagement.join(" \xB7 ")}</p>
    </a>`)}
  </div>`;
}
function results() {
  const list = filterSponsors();
  const body = !list.length ? emptyState("No sponsors match your search", "Try removing a filter or searching for a different keyword. Don't see who you need? Suggest a new sponsor.", { label: "Submit a sponsor", href: "#/submit" }) : state.view === "table" ? table(list) : grid(list);
  return html`${chips()}<p class="count" aria-live="polite">${list.length} of ${SPONSORS.length} sponsors</p>${body}`;
}
function databaseView() {
  const f = state.filters;
  const n = activeCount();
  return {
    title: "Sponsor Database",
    chrome: "app",
    body: html`
      <div class="wrap">
        ${breadcrumb([{ label: "Class Sponsors", href: "#/portal" }, { label: "Sponsor Database" }])}
        <div class="page-head">
          <div><h1>Sponsor Database</h1><p class="lede">Browse organizations available to partner with your course.</p></div>
          <a class="btn btn-ghost" href="#/submit">+ Submit a sponsor</a>
        </div>
        <div class="toolbar">
          <label class="search"><span class="sr">Search sponsors</span>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M10 2a8 8 0 0 1 6.3 12.9l5.4 5.4-1.4 1.4-5.4-5.4A8 8 0 1 1 10 2m0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12"/></svg>
            <input id="q" type="search" placeholder="Search by name, industry or topic" value="${f.q}" autocomplete="off" />
          </label>
          <div class="filter-wrap">
            <button class="btn btn-ghost" id="filter-btn" aria-expanded="false" aria-controls="filter-panel">Filters${n ? html` <span class="pill">${n}</span>` : ""}</button>
            <form id="filter-panel" class="filter-panel" hidden>
              ${checkGroup("industries", "Industry", INDUSTRIES, f.industries)}
              ${checkGroup("availability", "Availability", AVAIL, f.availability)}
              ${checkGroup("engagement", "Engagement type", ENGAGEMENTS, f.engagement)}
              <div class="fp-actions"><button type="button" class="linklike" data-clear>Reset</button><button type="submit" class="btn btn-primary btn-sm">Apply</button></div>
            </form>
          </div>
          <label class="sort"><span>Sort</span>
            <select id="sort"><option value="name" ${f.sort === "name" ? "selected" : ""}>Name (A–Z)</option><option value="availability" ${f.sort === "availability" ? "selected" : ""}>Availability</option></select>
          </label>
          <div class="seg" role="group" aria-label="View">
            <button data-view="table" aria-pressed="${state.view === "table"}" title="Table view">&#9776;</button>
            <button data-view="grid" aria-pressed="${state.view === "grid"}" title="Card view">&#9638;</button>
          </div>
        </div>
        <div id="results">${results()}</div>
      </div>`,
    mount(root) {
      const res = $("#results", root);
      const refresh = () => {
        res.innerHTML = results().value;
        const btn = $("#filter-btn", root);
        const c = activeCount();
        btn.innerHTML = `Filters${c ? ` <span class="pill">${c}</span>` : ""}`;
      };
      const panel = $("#filter-panel", root);
      const fbtn = $("#filter-btn", root);
      const togglePanel = (open = panel.hidden) => {
        panel.hidden = !open;
        fbtn.setAttribute("aria-expanded", String(open));
      };
      $("#q", root).addEventListener("input", (e) => {
        state.filters.q = e.target.value;
        refresh();
      });
      $("#sort", root).addEventListener("change", (e) => {
        state.filters.sort = e.target.value;
        refresh();
      });
      fbtn.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePanel();
      });
      const outside = (e) => {
        if (!panel.hidden && !panel.contains(e.target) && !fbtn.contains(e.target)) togglePanel(false);
      };
      document.addEventListener("click", outside);
      panel.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(panel);
        state.filters.industries = fd.getAll("industries").map(String);
        state.filters.availability = fd.getAll("availability").map(String);
        state.filters.engagement = fd.getAll("engagement").map(String);
        togglePanel(false);
        refresh();
      });
      root.addEventListener("click", (e) => {
        const t = e.target;
        const view = t.closest("[data-view]");
        if (view) {
          state.view = view.dataset.view;
          save();
          root.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b === view)));
          refresh();
          return;
        }
        if (t.closest("[data-clear]")) {
          const q = state.filters.q;
          state.filters = { ...emptyFilters(), q, sort: state.filters.sort };
          panel.querySelectorAll("input").forEach((i) => i.checked = false);
          refresh();
          return;
        }
        const chip = t.closest("[data-remove]");
        if (chip) {
          const key = chip.dataset.remove;
          state.filters[key] = state.filters[key].filter((v) => v !== chip.dataset.value);
          const box = panel.querySelector(`input[name="${key}"][value="${chip.dataset.value}"]`);
          if (box) box.checked = false;
          refresh();
          return;
        }
        const row = t.closest("tr[data-href]");
        if (row && !t.closest("a,button")) location.hash = row.dataset.href;
      });
      return () => document.removeEventListener("click", outside);
    }
  };
}

// src/views/layout.ts
function shell(view, active) {
  const u = state.user;
  const nav = [
    { href: "#/sponsors", label: "Sponsor Database", key: "sponsors" },
    { href: "#/submit", label: "Submit a Sponsor", key: "submit" },
    { href: "#/requests", label: "My Requests", key: "requests" }
  ];
  const userArea = u ? html`<div class="user-menu">
        <button class="avatar" data-action="toggle-user" aria-haspopup="true" aria-expanded="false" title="${u.name}">${initials(u.name)}</button>
        <div class="user-pop" hidden>
          <p><strong>${u.name}</strong><br /><small>${u.email}</small></p>
          <a href="#/requests">My Requests &amp; Submissions</a>
          <button class="linklike" data-action="logout">Log out</button>
        </div>
      </div>` : html`<button class="btn btn-sm btn-outline-light" data-action="login">Log in</button>`;
  const header = view.chrome === "site" ? html`<header class="site-header">
          <div class="utility"><div class="wrap">
            <a class="brand" href="#/"><span class="logo-mark">U</span><span>University</span></a>
            <nav class="utility-links"><a href="#/">Programs</a><a href="#/find-a-sponsor">Center for Innovation</a>${userArea}</nav>
          </div></div>
          <div class="subnav"><div class="wrap">
            <a href="#/" class="${active === "programs" ? "on" : ""}">Programs &amp; Partnerships</a>
            <a href="#/find-a-sponsor" class="${active === "find" ? "on" : ""}">Find a Class Sponsor</a>
            <a href="#/">Faculty Resources</a><a href="#/">Events</a>
          </div></div>
        </header>` : html`<header class="app-header"><div class="wrap">
          <a class="brand dark" href="#/portal"><span class="logo-mark">U</span><span>Class Sponsors</span></a>
          <nav class="app-nav">${nav.map((n) => html`<a href="${n.href}" class="${active === n.key ? "on" : ""}">${n.label}</a>`)}</nav>
          ${userArea}
        </div></header>`;
  return html`
    <a class="skip" href="#main">Skip to content</a>
    ${header}
    <main id="main" class="${view.chrome === "site" ? "site-main" : "app-main"}">${view.body}</main>
    <footer class="footer"><div class="wrap">
      <span>Prototype · no real data or authentication</span>
      <span class="demo-tools">Demo:
        <button class="linklike" data-action="reset-demo">Reset data</button> ·
        <button class="linklike" data-action="empty-demo">Show empty states</button>
      </span>
    </div></footer>`;
}

// src/views/marketing.ts
var photo = (label, hue) => html`<div class="photo" style="--h:${hue}" role="img" aria-label="${label}"></div>`;
function programsView() {
  const featured = [
    { t: "Class Sponsors", d: "Connect your course with an organization for real-world projects, speakers and case studies.", href: "#/find-a-sponsor", cta: "Find a sponsor", h: 210 },
    { t: "Faculty Fellows", d: "A year-long cohort exploring new approaches to teaching and learning.", href: "#/", cta: "Learn more", h: 190 }
  ];
  const more = [
    ["Teaching Circles", 230],
    ["Course Design Studio", 200],
    ["Learning Analytics", 220],
    ["Community Partnerships", 205],
    ["Open Educational Resources", 215]
  ];
  return {
    title: "Programs and Partnerships",
    chrome: "site",
    body: html`
      <div class="wrap">
        ${breadcrumb([{ label: "Home", href: "#/" }, { label: "Programs and Partnerships" }])}
        <h1>Programs and Partnerships</h1>
        <p class="lede">Programs that help faculty bring new ideas, tools and partners into the classroom.</p>
        <h2 class="section-h">Featured programs</h2>
        <div class="promo-grid two">
          ${featured.map((f) => html`<article class="promo">
            ${photo(f.t, f.h)}
            <div class="promo-body"><h3>${f.t}</h3><p>${f.d}</p><a class="btn btn-yellow" href="${f.href}">${f.cta}</a></div>
          </article>`)}
        </div>
        <h2 class="section-h">More programs and partnerships</h2>
        <div class="promo-grid three">
          ${more.map(([t, h]) => html`<article class="promo small">
            ${photo(t, h)}
            <div class="promo-body"><h3>${t}</h3><p>Short description of the program and who it's for.</p><a class="btn btn-yellow btn-sm" href="#/">Learn more</a></div>
          </article>`)}
        </div>
      </div>`
  };
}
function findSponsorView() {
  const tiles = [
    ["Class projects", "Students tackle a real problem the sponsor is facing."],
    ["Guest speakers", "Industry voices bring course concepts to life."],
    ["Case studies & visits", "Live cases and site visits ground theory in practice."]
  ];
  const steps = [
    ["Browse", "Search the sponsor database by industry, topic and availability."],
    ["Request", "Tell us about your course and what you have in mind."],
    ["Connect", "The Center reaches out and introduces you to the sponsor."],
    ["Teach", "Run the engagement and share feedback afterwards."]
  ];
  return {
    title: "Find a Class Sponsor",
    chrome: "site",
    body: html`
      <div class="wrap">
        ${breadcrumb([{ label: "Programs and Partnerships", href: "#/" }, { label: "Find a Class Sponsor" }])}
        <h1>Find a Class Sponsor</h1>
        <p class="lede">Class sponsors are organizations that partner with faculty to give students hands-on experience with real business challenges.</p>
        <h2 class="section-h">What is a class sponsor?</h2>
        <div class="tiles">${tiles.map(([t, d]) => html`<div class="tile"><h3>${t}</h3><p>${d}</p></div>`)}</div>
        <h2 class="section-h">How it works</h2>
        <ol class="how">${steps.map(([t, d], i) => html`<li><span class="num">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`)}</ol>
        <div class="callout">
          <div><h3>Ready to get started?</h3><p>Log in with your university account to browse sponsors and track requests.</p></div>
          ${state.user ? html`<a class="btn btn-primary" href="#/portal">Go to Class Sponsors</a>` : html`<button class="btn btn-primary" data-action="login" data-next="#/portal">Log in to get started</button>`}
        </div>
      </div>`
  };
}
function hubView() {
  const name = state.user?.name.split(" ")[0] ?? "";
  return {
    title: "Class Sponsors",
    chrome: "app",
    body: html`
      <div class="wrap narrow">
        ${breadcrumb([{ label: "Find a Class Sponsor", href: "#/find-a-sponsor" }, { label: "Class Sponsors" }])}
        <h1>Welcome back, ${name}</h1>
        <p class="lede">What would you like to do?</p>
        <div class="choice-grid">
          <a class="choice" href="#/sponsors">
            <span class="choice-icon" aria-hidden="true">&#128269;</span>
            <h2>Sponsor Database</h2>
            <p>Browse organizations that have partnered with faculty, then request one for your course.</p>
            <span class="btn btn-primary">Browse sponsors</span>
          </a>
          <a class="choice" href="#/submit">
            <span class="choice-icon" aria-hidden="true">&#43;</span>
            <h2>Submit a Sponsor</h2>
            <p>Know an organization that would make a great partner? Suggest it for the database.</p>
            <span class="btn btn-ghost">Submit a sponsor</span>
          </a>
        </div>
        <p class="muted center"><a href="#/requests">View my requests &amp; submissions &rarr;</a></p>
      </div>`
  };
}

// src/views/requests.ts
var stagesFor = (i) => i.kind === "request" ? REQUEST_STAGES : SUBMISSION_STAGES;
function statusBadge(i) {
  if (i.cancelled) return badge("Cancelled", "gray");
  const stages = stagesFor(i);
  const done = i.stage === stages.length - 1;
  return badge(stages[i.stage], done ? "green" : i.stage === 0 ? "blue" : "amber");
}
function card(i) {
  const stages = stagesFor(i);
  const final = i.stage >= stages.length - 1;
  return html`<article class="req-card ${i.cancelled ? "cancelled" : ""}">
    <header class="row-between">
      <div>
        <span class="kind">${i.kind === "request" ? "Sponsor request" : "Sponsor submission"}</span>
        <h3>${i.sponsorId ? html`<a href="#/sponsors/${i.sponsorId}">${i.title}</a>` : i.title}</h3>
        <p class="muted">${i.subtitle} · ${fmtDate(i.createdAt)}</p>
      </div>
      ${statusBadge(i)}
    </header>
    ${stepper(stages, i.stage, i.cancelled)}
    ${i.cancelled ? "" : html`<footer class="req-actions">
          <button class="linklike" data-details="${i.id}">Details</button>
          ${final ? "" : html`<button class="linklike danger" data-cancel="${i.id}">Cancel ${i.kind}</button>`}
          ${final ? "" : html`<button class="linklike demo" data-advance="${i.id}" title="Prototype only: simulate a status update">Advance status (demo)</button>`}
        </footer>`}
  </article>`;
}
function requestsView(query) {
  const tab = ["all", "request", "submission"].includes(query.get("tab") ?? "") ? query.get("tab") : "all";
  const items = state.items.filter((i) => tab === "all" || i.kind === tab);
  const count = (k) => state.items.filter((i) => k === "all" || i.kind === k).length;
  const tabs = [["all", "All"], ["request", "Requests"], ["submission", "Submissions"]];
  const empty = tab === "submission" ? emptyState("No submissions yet", "Know a great partner organization? Suggest it for the database.", { label: "Submit a sponsor", href: "#/submit" }) : emptyState(
    tab === "request" ? "No requests yet" : "Nothing here yet",
    "Browse the sponsor database and request a sponsor for your course.",
    { label: "Browse sponsors", href: "#/sponsors" }
  );
  return {
    title: "My Requests & Submissions",
    chrome: "app",
    body: html`
      <div class="wrap">
        ${breadcrumb([{ label: "Class Sponsors", href: "#/portal" }, { label: "My Requests & Submissions" }])}
        <div class="page-head">
          <div><h1>My Requests &amp; Submissions</h1><p class="lede">Track where each request and submission stands.</p></div>
          <a class="btn btn-primary" href="#/sponsors">Find a sponsor</a>
        </div>
        <div class="tabs" role="tablist">
          ${tabs.map(([k, label]) => html`<a role="tab" aria-selected="${tab === k}" class="${tab === k ? "on" : ""}" href="#/requests?tab=${k}">${label} <span class="pill">${count(k)}</span></a>`)}
        </div>
        <div class="req-list">${items.length ? items.map(card) : empty}</div>
      </div>`,
    mount(root) {
      root.addEventListener("click", (e) => {
        const t = e.target;
        const cancel = t.closest("[data-cancel]");
        const advance = t.closest("[data-advance]");
        const details = t.closest("[data-details]");
        if (cancel) {
          const item = findItem(cancel.dataset.cancel);
          openModal({
            title: `Cancel this ${item.kind}?`,
            body: html`<p>Your ${item.kind} for <strong>${item.title}</strong> will be withdrawn. ${item.kind === "request" ? "We'll let the sponsor know if we've already reached out." : ""}</p>`,
            actions: [
              { label: "Keep it", variant: "ghost" },
              {
                label: `Cancel ${item.kind}`,
                variant: "danger",
                onClick: () => {
                  item.cancelled = true;
                  save();
                  toast(`${item.kind === "request" ? "Request" : "Submission"} cancelled`);
                  navigate(location.hash);
                }
              }
            ]
          });
        } else if (advance) {
          const item = findItem(advance.dataset.advance);
          item.stage = Math.min(item.stage + 1, stagesFor(item).length - 1);
          save();
          toast(`Status updated: ${stagesFor(item)[item.stage]}`);
          navigate(location.hash);
        } else if (details) {
          const item = findItem(details.dataset.details);
          openModal({
            title: item.title,
            body: html`<dl class="dl">${Object.entries(item.details).map(([k, v]) => html`<dt>${k}</dt><dd>${v}</dd>`)}<dt>Reference</dt><dd>${item.id.toUpperCase()}</dd></dl>`,
            actions: [{ label: "Close", variant: "primary" }]
          });
        }
      });
    }
  };
}

// src/views/sponsor.ts
var find = (id) => SPONSORS.find((s) => s.id === id);
function notFound() {
  return {
    title: "Not found",
    chrome: "app",
    body: html`<div class="wrap">${emptyState("Sponsor not found", "This sponsor may have been removed from the database.", { label: "Back to database", href: "#/sponsors" })}</div>`
  };
}
function profileView(id) {
  const s = find(id);
  if (!s) return notFound();
  const existing = state.items.find((i) => i.kind === "request" && i.sponsorId === s.id && !i.cancelled);
  const canRequest = s.availability !== "Unavailable";
  const side = existing ? html`<aside class="panel status-panel">
        <h2 class="panel-h">Your request</h2>
        <p class="muted">${existing.subtitle}<br />Sent ${fmtDate(existing.createdAt)}</p>
        ${stepper(REQUEST_STAGES, existing.stage)}
        <a class="btn btn-ghost block" href="#/requests">View in My Requests</a>
      </aside>` : html`<aside class="panel">
        <h2 class="panel-h">Request this sponsor</h2>
        <p class="muted">${canRequest ? "Tell us about your course and the Center will make the introduction." : "This sponsor is not taking new requests right now."}</p>
        ${canRequest ? html`<a class="btn btn-primary block" href="#/sponsors/${s.id}/request">Request sponsor</a>` : html`<button class="btn btn-primary block" disabled>Request sponsor</button>`}
      </aside>`;
  return {
    title: s.name,
    chrome: "app",
    body: html`
      <div class="wrap">
        ${breadcrumb([{ label: "Sponsor Database", href: "#/sponsors" }, { label: s.name }])}
        <div class="profile-head">
          <span class="logo-lg">${initials(s.name)}</span>
          <div>
            <h1>${s.name}</h1>
            <p class="muted">${s.industry} · ${s.location} · ${s.size} employees</p>
            <div class="tags">${badge(s.availability, availTone(s.availability))}${s.engagement.map((e) => html`<span class="tag">${e}</span>`)}</div>
          </div>
        </div>
        <div class="two-col">
          <div class="stack">
            <section><h2 class="h3">About</h2><p>${s.about}</p></section>
            <section><h2 class="h3">Project ideas</h2><ul class="bullets">${s.projectIdeas.map((p) => html`<li>${p}</li>`)}</ul></section>
            <section><h2 class="h3">Topics</h2><div class="tags">${s.topics.map((t) => html`<span class="tag">${t}</span>`)}</div></section>
            <section><h2 class="h3">Past courses</h2>
              <table class="data compact"><thead><tr><th>Course</th><th>Engagement</th></tr></thead>
              <tbody>${s.pastCourses.map((c, i) => html`<tr><td>${c}</td><td>${s.engagement[i % s.engagement.length]}</td></tr>`)}</tbody></table>
            </section>
          </div>
          <div class="stack">
            ${side}
            <aside class="panel">
              <h2 class="panel-h">Details</h2>
              <dl class="dl">
                <dt>Primary contact</dt><dd>${s.contact.name}<br /><small class="muted">${s.contact.title}</small></dd>
                <dt>Website</dt><dd>${s.website}</dd>
                <dt>Company size</dt><dd>${s.size}</dd>
              </dl>
              <p class="note">Contact details are shared once the Center confirms a match.</p>
            </aside>
          </div>
        </div>
      </div>`
  };
}
function requestView(id) {
  const s = find(id);
  if (!s) return notFound();
  const types = ENGAGEMENTS.filter((e) => s.engagement.includes(e));
  return {
    title: `Request ${s.name}`,
    chrome: "app",
    body: html`
      <div class="wrap">
        ${breadcrumb([{ label: "Sponsor Database", href: "#/sponsors" }, { label: s.name, href: `#/sponsors/${s.id}` }, { label: "Request" }])}
        <h1>Request Sponsor</h1>
        <p class="lede">Share a few details about your course. We'll review and reach out to ${s.name} on your behalf.</p>
        <div class="two-col">
          <form class="form" id="request-form" novalidate>
            <fieldset class="group"><legend>Course</legend>
              <div class="row">
                <div class="field" data-field="code"><label for="code">Course code *</label><input id="code" name="code" placeholder="e.g. OM 310" /></div>
                <div class="field" data-field="section"><label for="section">Section</label><input id="section" name="section" placeholder="e.g. A" /></div>
              </div>
              <div class="field" data-field="courseTitle"><label for="courseTitle">Course title *</label><input id="courseTitle" name="courseTitle" /></div>
              <div class="row">
                <div class="field" data-field="term"><label for="term">Term *</label>
                  <select id="term" name="term"><option value="">Select a term</option>${TERMS.map((t) => html`<option>${t}</option>`)}</select></div>
                <div class="field" data-field="students"><label for="students">Number of students</label><input id="students" name="students" type="number" min="1" /></div>
              </div>
            </fieldset>
            <fieldset class="group"><legend>Engagement</legend>
              <div class="field" data-field="engagement"><span class="label">Type of engagement *</span>
                <div class="radios">${types.map((t, i) => html`<label class="radio-card"><input type="radio" name="engagement" value="${t}" ${i === 0 ? "checked" : ""} /> ${t}</label>`)}</div>
              </div>
              <div class="field" data-field="description"><label for="description">What would you like to do with this sponsor? *</label>
                <textarea id="description" name="description" rows="5" placeholder="Describe the project, learning goals, and what you'd need from the sponsor."></textarea>
                <p class="hint">At least 20 characters.</p></div>
              <div class="field" data-field="dates"><label for="dates">Preferred dates or weeks</label><input id="dates" name="dates" placeholder="e.g. Weeks 6–10" /></div>
            </fieldset>
            <div class="field" data-field="agree"><label class="check"><input type="checkbox" name="agree" value="yes" /> I'm available to meet with the sponsor before the term starts *</label></div>
            <div class="form-actions">
              <button class="btn btn-primary" type="submit">Submit request</button>
              <a class="btn btn-ghost" href="#/sponsors/${s.id}">Cancel</a>
            </div>
          </form>
          <aside class="panel">
            <div class="mini-org"><span class="logo-md">${initials(s.name)}</span><div><strong>${s.name}</strong><br /><small class="muted">${s.industry}</small></div></div>
            ${badge(s.availability, availTone(s.availability))}
            <h3 class="panel-h">What happens next</h3>
            ${stepper(REQUEST_STAGES, 0)}
          </aside>
        </div>
      </div>`,
    mount(root) {
      const form = root.querySelector("#request-form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const d = formData(form);
        const errors = {};
        if (!d.code?.trim()) errors.code = "Enter a course code.";
        if (!d.courseTitle?.trim()) errors.courseTitle = "Enter the course title.";
        if (!d.term) errors.term = "Choose a term.";
        if (!d.engagement) errors.engagement = "Choose an engagement type.";
        if ((d.description ?? "").trim().length < 20) errors.description = "Add a short description (20+ characters).";
        if (!d.agree) errors.agree = "Please confirm your availability.";
        if (!showErrors(form, errors)) return;
        addItem({
          id: newId("r"),
          kind: "request",
          title: s.name,
          sponsorId: s.id,
          subtitle: `${d.code.trim()} \xB7 ${d.term} \xB7 ${d.engagement}`,
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          stage: 0,
          details: { Course: `${d.code} ${d.courseTitle}`, Term: d.term, Students: d.students || "\u2014", Description: d.description }
        });
        toast(`Request sent for ${s.name}`);
        navigate(`#/sponsors/${s.id}`);
      });
    }
  };
}

// src/views/submit.ts
var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function submitView() {
  return {
    title: "Submit a Sponsor",
    chrome: "app",
    body: html`
      <div class="wrap">
        ${breadcrumb([{ label: "Class Sponsors", href: "#/portal" }, { label: "Submit a Sponsor" }])}
        <h1>Submit a Sponsor</h1>
        <p class="lede">Suggest an organization for the database. The Center reviews every submission before it's listed.</p>
        <div class="two-col">
          <form class="form" id="submit-form" novalidate>
            <fieldset class="group"><legend>Organization</legend>
              <div class="field" data-field="org"><label for="org">Organization name *</label><input id="org" name="org" /></div>
              <div class="row">
                <div class="field" data-field="industry"><label for="industry">Industry *</label>
                  <select id="industry" name="industry"><option value="">Select</option>${INDUSTRIES.map((i) => html`<option>${i}</option>`)}<option>Other</option></select></div>
                <div class="field" data-field="website"><label for="website">Website</label><input id="website" name="website" placeholder="example.com" /></div>
              </div>
            </fieldset>
            <fieldset class="group"><legend>Contact</legend>
              <div class="row">
                <div class="field" data-field="contactName"><label for="contactName">Contact name *</label><input id="contactName" name="contactName" /></div>
                <div class="field" data-field="contactTitle"><label for="contactTitle">Title</label><input id="contactTitle" name="contactTitle" /></div>
              </div>
              <div class="field" data-field="contactEmail"><label for="contactEmail">Contact email *</label><input id="contactEmail" name="contactEmail" type="email" /></div>
              <div class="field" data-field="relationship"><span class="label">Your relationship</span>
                <div class="radios">
                  <label class="radio-card"><input type="radio" name="relationship" value="I know this contact" checked /> I know this contact</label>
                  <label class="radio-card"><input type="radio" name="relationship" value="Cold lead" /> Cold lead</label>
                </div></div>
            </fieldset>
            <fieldset class="group"><legend>Engagement</legend>
              <div class="field" data-field="engagement"><span class="label">Possible engagement types *</span>
                <div class="checks">${ENGAGEMENTS.map((e) => html`<label class="check"><input type="checkbox" name="engagement" value="${e}" /> ${e}</label>`)}</div></div>
              <div class="field" data-field="notes"><label for="notes">Notes</label><textarea id="notes" name="notes" rows="4" placeholder="Anything the Center should know?"></textarea></div>
            </fieldset>
            <div class="form-actions">
              <button class="btn btn-primary" type="submit">Submit sponsor</button>
              <a class="btn btn-ghost" href="#/portal">Cancel</a>
            </div>
          </form>
          <aside class="panel">
            <h2 class="panel-h">Review process</h2>
            ${stepper(SUBMISSION_STAGES, 0)}
            <p class="note">Most submissions are reviewed within 5 business days.</p>
          </aside>
        </div>
      </div>`,
    mount(root) {
      const form = root.querySelector("#submit-form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const d = formData(form);
        const errors = {};
        if (!d.org?.trim()) errors.org = "Enter the organization name.";
        if (!d.industry) errors.industry = "Choose an industry.";
        if (!d.contactName?.trim()) errors.contactName = "Enter a contact name.";
        if (!EMAIL.test(d.contactEmail ?? "")) errors.contactEmail = "Enter a valid email address.";
        if (!d.engagement) errors.engagement = "Pick at least one engagement type.";
        if (!showErrors(form, errors)) return;
        const id = newId("s");
        addItem({
          id,
          kind: "submission",
          title: d.org.trim(),
          subtitle: `${d.industry} \xB7 Contact: ${d.contactName.trim()}`,
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          stage: 0,
          details: { Industry: d.industry, Contact: `${d.contactName} <${d.contactEmail}>`, Engagement: d.engagement }
        });
        navigate(`#/submit/thanks/${id}`);
      });
    }
  };
}
function thanksView(id) {
  const item = findItem(id);
  if (!item) {
    return { title: "Not found", chrome: "app", body: html`<div class="wrap">${emptyState("Submission not found", "", { label: "My Requests", href: "#/requests" })}</div>` };
  }
  return {
    title: "Thanks for your submission",
    chrome: "app",
    body: html`
      <div class="wrap narrow center-col">
        <div class="success-icon" aria-hidden="true">&#10003;</div>
        <h1>Thanks for your submission</h1>
        <p class="lede">We've received <strong>${item.title}</strong>. You'll get an email when its status changes.</p>
        <div class="panel">
          <div class="row-between"><strong>${item.title}</strong><small class="muted">Submitted ${fmtDate(item.createdAt)}</small></div>
          ${stepper(SUBMISSION_STAGES, item.stage)}
        </div>
        <div class="form-actions centered">
          <a class="btn btn-primary" href="#/requests?tab=submission">View my submissions</a>
          <button class="btn btn-ghost" data-again>Submit another</button>
        </div>
      </div>`,
    mount(root) {
      root.querySelector("[data-again]")?.addEventListener("click", () => navigate("#/submit"));
    }
  };
}

// src/main.ts
var app = $("#app");
var cleanup;
function parse() {
  const [p, qs = ""] = location.hash.replace(/^#/, "").split("?");
  return { path: p.split("/").filter(Boolean), query: new URLSearchParams(qs) };
}
function resolve({ path, query }) {
  const [a, b, c] = path;
  switch (a) {
    case void 0:
      return [programsView(), "programs", false];
    case "find-a-sponsor":
      return [findSponsorView(), "find", false];
    case "portal":
      return [hubView(), "", true];
    case "sponsors":
      if (!b) return [databaseView(), "sponsors", true];
      return [c === "request" ? requestView(b) : profileView(b), "sponsors", true];
    case "submit":
      return [b === "thanks" && c ? thanksView(c) : submitView(), "submit", true];
    case "requests":
      return [requestsView(query), "requests", true];
    default:
      return [programsView(), "programs", false];
  }
}
function render2() {
  if (typeof cleanup === "function") cleanup();
  const route = parse();
  let [view, active, needsLogin] = resolve(route);
  let pending = null;
  if (needsLogin && !state.user) {
    pending = location.hash;
    [view, active] = [findSponsorView(), "find"];
  }
  document.title = `${view.title} \xB7 Class Sponsors (prototype)`;
  const page = document.createElement("div");
  page.className = "page";
  page.innerHTML = shell(view, active).value;
  app.replaceChildren(page);
  cleanup = view.mount?.(page);
  window.scrollTo(0, 0);
  if (pending) openLogin(pending, true);
}
function openLogin(next = "#/portal", gated = false) {
  openModal({
    title: "Log in",
    body: html`
      <p>Use your university account to access Class Sponsors.</p>
      <div class="sso-box"><span class="logo-mark">U</span><div><strong>University single sign-on</strong><br /><small class="muted">Prototype: signs you in as a demo faculty member</small></div></div>`,
    actions: [
      { label: "Cancel", variant: "ghost", onClick: () => {
        if (gated) navigate("#/find-a-sponsor");
      } },
      {
        label: "Continue with SSO",
        variant: "primary",
        onClick: () => {
          state.user = { name: "Jordan Rivera", email: "jrivera@university.example.edu" };
          save();
          toast("Signed in as Jordan Rivera");
          navigate(next);
        }
      }
    ]
  });
}
document.addEventListener("click", (e) => {
  const t = e.target;
  const el = t.closest("[data-action]");
  const pop = $(".user-pop");
  if (pop && !t.closest(".user-menu")) pop.hidden = true;
  if (!el) return;
  switch (el.dataset.action) {
    case "login":
      openLogin(el.dataset.next);
      break;
    case "logout":
      state.user = null;
      save();
      toast("Logged out");
      navigate("#/find-a-sponsor");
      break;
    case "toggle-user":
      if (pop) {
        pop.hidden = !pop.hidden;
        el.setAttribute("aria-expanded", String(!pop.hidden));
      }
      break;
    case "reset-demo":
      resetDemo();
      toast("Demo data reset");
      render2();
      break;
    case "empty-demo":
      resetDemo(true);
      toast("All requests cleared");
      render2();
      break;
  }
});
window.addEventListener("hashchange", render2);
render2();
//# sourceMappingURL=app.js.map
