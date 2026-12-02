const GAMES = [
  { id: "rdr2", title: "Red Dead Redemption 2", category: "Action and Adventure", genre: "Open-world western", platforms: ["PlayStation", "Xbox"], available: true, featured: true,
    desc: "Live the outlaw life in a vast, living frontier.", img: "rdr2.jpg" },
  { id: "gta5", title: "Grand Theft Auto V", category: "Action and Adventure", genre: "Open-world action", platforms: ["PlayStation", "Xbox"], available: true, featured: true,
    desc: "Three criminals, one city, endless mayhem.", img: "gta5.jpg" },
  { id: "gta6", title: "Grand Theft Auto VI", category: "Action and Adventure", genre: "Open-world action", platforms: ["PlayStation", "Xbox"], available: false, featured: true,
    desc: "The next chapter in the series.", img: "gta6.jpg" },
  { id: "sh2", title: "Silent Hill 2", category: "Horror", genre: "Survival horror", platforms: ["PlayStation"], available: true, featured: true,
    desc: "A haunting trip into a fog-covered town.", img: "silenthill2.jpg" },
  { id: "got", title: "Ghost of Tsushima", category: "Action and Adventure", genre: "Samurai action", platforms: ["PlayStation"], available: true, featured: true,
    desc: "Defend feudal Japan as a lone samurai.", img: "tsushima.jpg" },
  { id: "tk7", title: "Tekken 7", category: "Fighting", genre: "Fighting", platforms: ["PlayStation", "Xbox"], available: true, featured: true,
    desc: "Classic 3D fighting for two players.", img: "tekken7.jpg" },
  { id: "tk8", title: "Tekken 8", category: "Fighting", genre: "Fighting", platforms: ["PlayStation", "Xbox"], available: true, featured: true,
    desc: "The latest, fastest Tekken yet.", img: "tekken8.jpg" },
  { id: "mk", title: "Mortal Kombat", category: "Fighting", genre: "Fighting", platforms: ["PlayStation", "Xbox"], available: true, featured: true,
    desc: "Brutal arena fights with iconic fighters.", img: "mortalkombat.jpg" },
  { id: "awo", title: "A Way Out", category: "Co-op and Multiplayer", genre: "Co-op story", platforms: ["PlayStation", "Xbox"], available: true, featured: true,
    desc: "Break out of prison together. Two players required.", img: "awayout.jpg" },
  { id: "sf", title: "Split Fiction", category: "Co-op and Multiplayer", genre: "Co-op adventure", platforms: ["PlayStation", "Xbox"], available: true, featured: true,
    desc: "Two writers, two worlds, one wild co-op adventure.", img: "splitfiction.jpg" }
];

const CATEGORIES = ["Action and Adventure", "Racing", "Fighting", "Horror", "Story-driven", "Co-op and Multiplayer"];

const BUSINESS = { address: "" };

const CONSOLES = [
  { id: "ps5", name: "PlayStation 5", platform: "PlayStation", zone: "PlayStation Zone" },
  { id: "ps5pro", name: "PlayStation 5 Pro", platform: "PlayStation", zone: "PlayStation Zone" },
  { id: "xsx", name: "Xbox Series X", platform: "Xbox", zone: "Xbox Zone" },
  { id: "xss", name: "Xbox Series S", platform: "Xbox", zone: "Xbox Zone" },
  { id: "pc1", name: "Gaming PC 1 (RTX 3060)", platform: "PC", zone: "PC Gaming Zone" },
  { id: "pc2", name: "Gaming PC 2 (RTX 3060)", platform: "PC", zone: "PC Gaming Zone" }
];

const EXTRAS = [
  { name: "Standard Console Gaming - ₹200 per hour", type: "Package", url: "pricing.html" },
  { name: "Projector Gaming - ₹250 per hour", type: "Package", url: "pricing.html" },
  { name: "Monthly Membership - ₹1,000 for 20 hours", type: "Package", url: "pricing.html" },
  { name: "Weekday Offer - 50% off", type: "Offer", url: "offers.html" },
  { name: "Loyalty Programme - Play more, get rewarded", type: "Offer", url: "offers.html" }
];

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const availableGames = () => GAMES.filter(g => g.available);

function imageBox(src, label, alt, cls = "") {
  return `<div class="ph ${cls}" data-label="${label}"><img src="${src}" alt="${alt}" loading="lazy" onerror="this.remove()"></div>`;
}

const header = $(".site-header");
const toTop = $(".to-top");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
  toTop.classList.toggle("show", window.scrollY > 600);
});
const progress = $("#progress");
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
});
$$("[data-address-block]").forEach(block => {
  if (BUSINESS.address) $("[data-address]", block).textContent = BUSINESS.address;
  else block.classList.add("hidden");
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const menuBtn = $(".menu-btn");
const navLinks = $(".nav-links");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); observer.unobserve(e.target); } });
}, { threshold: 0.15 });
function watchReveals() { $$(".reveal:not(.show)").forEach(el => observer.observe(el)); }

const searchBtn = $("#search-toggle");
const searchBox = $(".search-box");
const searchInput = $("#site-search");
const searchResults = $(".search-results");

searchBtn.addEventListener("click", () => {
  searchBox.classList.toggle("open");
  if (searchBox.classList.contains("open")) searchInput.focus();
});
searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) { searchResults.innerHTML = ""; return; }

  const pool = [
    ...availableGames().map(g => ({ name: g.title, type: "Game - " + g.genre, url: "games.html?q=" + encodeURIComponent(g.title) })),
    ...CONSOLES.map(c => ({ name: c.name, type: "Console", url: "consoles.html" })),
    ...EXTRAS
  ];
  const hits = pool.filter(item => item.name.toLowerCase().includes(q) || item.type.toLowerCase().includes(q));
  searchResults.innerHTML = hits.length
    ? hits.map(h => `<a href="${h.url}"><span>${h.name}</span><small>${h.type}</small></a>`).join("")
    : `<p class="none">No matches for "${searchInput.value}". Try a game name, console, or "offer".</p>`;
});
document.addEventListener("keydown", e => { if (e.key === "Escape") { searchBox.classList.remove("open"); } });

const featured = $("#featured-list");
if (featured) {
  featured.innerHTML = availableGames().filter(g => g.featured).map((g, i) => `
    <article class="feature">
      <div class="poster reveal ${i % 2 ? "from-right" : "from-left"}">${imageBox(g.img, g.title, g.title + " game poster")}</div>
      <div class="reveal">
        <span class="num">${String(i + 1).padStart(2, "0")}</span>
        <span class="tag">${g.genre}</span><span class="tag">${g.platforms.join(" / ")}</span><span class="tag ok">Available</span>
        <h3>${g.title}</h3>
        <p>${g.desc}</p>
        <p class="price">₹200/hr on a standard console</p>
        <a class="btn" href="booking.html?game=${g.id}">Book this game</a>
      </div>
    </article>`).join("");
}

const grid = $("#game-grid");
if (grid) {
  const qInput = $("#game-search"), catSel = $("#cat-filter"), platSel = $("#plat-filter");
  catSel.innerHTML += CATEGORIES.map(c => `<option>${c}</option>`).join("");
  qInput.value = new URLSearchParams(location.search).get("q") || "";

  function drawGames() {
    const q = qInput.value.trim().toLowerCase();
    const list = availableGames().filter(g =>
      g.title.toLowerCase().includes(q) &&
      (!catSel.value || g.category === catSel.value) &&
      (!platSel.value || g.platforms.includes(platSel.value)));
    grid.innerHTML = list.length ? list.map(g => `
      <article class="card game-card reveal">
        ${imageBox(g.img, g.title, g.title + " game poster")}
        <div class="body"><h3>${g.title}</h3>
          <span class="tag">${g.category}</span><span class="tag">${g.platforms.join(" / ")}</span>
          <p>${g.desc}</p><p style="margin:10px 0"><a class="btn small" href="booking.html?game=${g.id}">Book this game</a></p></div>
      </article>`).join("")
      : `<p class="empty">No available game matches your search. Try a different name, category or platform.</p>`;
    watchReveals();
  }
  [qInput, catSel, platSel].forEach(el => el.addEventListener("input", drawGames));
  drawGames();
}

const bookForm = $("#booking-form");
if (bookForm) {
  const f = bookForm.elements;
  const platformSel = f.platform, consoleSel = f.console, gameSel = f.game;
  const setupRadios = $$('input[name="setup"]');
  const dateInput = f.date;
  dateInput.min = new Date().toISOString().split("T")[0];

  function refreshOptions() {
    const setup = bookForm.querySelector('input[name="setup"]:checked').value;
    const platforms = setup === "projector" ? ["PlayStation", "Xbox"] : ["PlayStation", "Xbox", "PC"];
    const chosen = platformSel.value;
    platformSel.innerHTML = `<option value="">Select platform</option>` + platforms.map(p => `<option ${p === chosen ? "selected" : ""}>${p}</option>`).join("");
    $("#projector-note").classList.toggle("hidden", setup !== "projector");

    const list = setup === "projector" ? [] : CONSOLES.filter(c => c.platform === platformSel.value);
    $("#console-field").classList.toggle("hidden", setup === "projector");
    consoleSel.innerHTML = `<option value="">No preference</option>` + list.map(c => `<option>${c.name}</option>`).join("");

    const games = availableGames().filter(g => !platformSel.value || g.platforms.includes(platformSel.value));
    gameSel.innerHTML = `<option value="">No preference</option>` + games.map(g => `<option value="${g.id}">${g.title}</option>`).join("");
    const pre = new URLSearchParams(location.search).get("game");
    if (pre && games.some(g => g.id === pre) && !gameSel.dataset.done) { gameSel.value = pre; gameSel.dataset.done = "1"; }
  }
  setupRadios.forEach(r => r.addEventListener("change", refreshOptions));
  platformSel.addEventListener("change", refreshOptions);
  refreshOptions();

  function setError(name, msg) {
    const wrap = bookForm.elements[name].closest(".field");
    wrap.classList.toggle("invalid", !!msg);
    wrap.querySelector(".error").textContent = msg || "";
    return !msg;
  }
  bookForm.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    ok = setError("name", f.name.value.trim().length < 2 ? "Please enter your name." : "") && ok;
    const phone = f.phone.value.replace(/[\s-]/g, "").replace(/^\+91/, "");
    ok = setError("phone", /^[6-9]\d{9}$/.test(phone) ? "" : "Enter a valid 10-digit mobile number.") && ok;
    const d = f.date.value, today = new Date().toISOString().split("T")[0];
    ok = setError("date", !d ? "Choose a date." : d < today ? "Date cannot be in the past." : "") && ok;
    ok = setError("time", f.time.value ? "" : "Choose a time.") && ok;
    ok = setError("platform", f.platform.value ? "" : "Choose a platform.") && ok;
    ok = setError("duration", f.duration.value ? "" : "Choose a duration.") && ok;
    if (!ok) { bookForm.querySelector(".invalid input, .invalid select")?.focus(); return; }

    $("#confirm-text").textContent = `Thanks ${f.name.value.trim()}! Your request for ${d} at ${f.time.value} (${f.duration.value}) is ready.`;
    $("#booking-confirm").classList.add("show");
    bookForm.classList.add("hidden");
    $("#booking-confirm").scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

const loginForm = $("#login-form");
if (loginForm) {
  const pw = $("#password");
  $("#toggle-pw").addEventListener("click", e => {
    const show = pw.type === "password";
    pw.type = show ? "text" : "password";
    e.target.textContent = show ? "Hide" : "Show";
  });
  loginForm.addEventListener("submit", e => {
    e.preventDefault();
    const user = $("#user").value.trim();
    const userOk = user.length >= 3;
    $("#user-err").textContent = userOk ? "" : "Enter your email or username (3+ characters).";
    $("#pw-err").textContent = pw.value.length >= 6 ? "" : "Password must be at least 6 characters.";
    if (userOk && pw.value.length >= 6) $("#login-msg").textContent = "Form is valid. This demo does not log anyone in.";
    else $("#login-msg").textContent = "";
  });
}

const contactForm = $("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const n = contactForm.elements;
    const checks = [
      ["cname", n.cname.value.trim().length >= 2, "Please enter your name."],
      ["cemail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n.cemail.value), "Enter a valid email address."],
      ["cmsg", n.cmsg.value.trim().length >= 10, "Message should be at least 10 characters."]
    ];
    let ok = true;
    checks.forEach(([name, pass, msg]) => {
      const wrap = n[name].closest(".field");
      wrap.classList.toggle("invalid", !pass);
      wrap.querySelector(".error").textContent = pass ? "" : msg;
      if (!pass) ok = false;
    });
    $("#contact-msg").textContent = ok ? "Message checked. This demo form does not send anything yet." : "";
  });
}

watchReveals();
