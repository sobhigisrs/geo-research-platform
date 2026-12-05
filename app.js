import { ADMIN_EMAILS, FIREBASE_CONFIG, isFirebaseConfigured } from "./firebase-config.js";
import { SEED_ARTICLES } from "./catalog-data.js";
import { CAT_LABELS_EN, UI_STRINGS, CV_HTML_EN } from "./i18n.js";

const STORAGE_KEYS = {
  articles: "geo_platform_articles_v3",
  subscribers: "geo_platform_subscribers_v1",
  comments: "geo_platform_comments_v1",
  demoUser: "geo_platform_demo_user_v1",
  lang: "geo_platform_lang_v1",
};

// ============================================================================
// App State & Firebase Handles
// ============================================================================
const state = {
  mode: isFirebaseConfigured() ? "firebase" : "demo",
  lang: localStorage.getItem(STORAGE_KEYS.lang) === "en" ? "en" : "ar",
  cvHtmlAr: "",
  user: null,
  articles: [],
  subscribers: [],
  activeCategory: "الكل",
  searchQuery: "",
  sortBy: "newest",
  authMode: "login",
  map: null,
  markersLayer: null,
  fb: null,
};

function t(key) {
  return UI_STRINGS[state.lang]?.[key] ?? UI_STRINGS.ar[key] ?? "";
}

function localizedField(a, arKey, enKey) {
  if (state.lang === "en" && a[enKey]) return a[enKey];
  return a[arKey] || a[enKey] || "";
}

function localizedCat(cat) {
  return state.lang === "en" ? CAT_LABELS_EN[cat] || cat : cat;
}

function bindCvControls() {
  document.querySelectorAll("[data-cv-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.cvTab;
      document.querySelectorAll("[data-cv-tab]").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".cv-pane").forEach((p) => p.classList.add("hidden"));
      document.getElementById(`cvTab-${target}`)?.classList.remove("hidden");
    });
  });
  document.getElementById("printCvBtn")?.addEventListener("click", () => window.print());
}

function applyLanguage() {
  const isEn = state.lang === "en";
  document.documentElement.lang = isEn ? "en" : "ar";
  document.documentElement.dir = isEn ? "ltr" : "rtl";
  document.title = t("pageTitle");

  const setText = (sel, val) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = val;
  };
  const setHtml = (sel, val) => {
    const el = document.querySelector(sel);
    if (el) el.innerHTML = val;
  };

  setText(".brand-text strong", t("brandTitle"));
  setText(".brand-text small", t("brandSub"));
  setText('.nav-links a[href="#research"]', t("navResearch"));
  setText('.nav-links a[href="posts.html"]', t("navPosts"));
  setText('.nav-links a[href="#gis-map"]', t("navMap"));
  setText('.nav-links a[href="#cv"]', t("navCv"));
  setText('.nav-links a[href="#subscribe"]', t("navSubscribe"));
  setText("#langToggleBtn", t("langToggle"));
  setText("#adminNavBtn", t("adminBtn"));
  const modeBadge = document.getElementById("modeBadge");
  if (modeBadge) modeBadge.textContent = state.mode === "firebase" ? t("modeLive") : t("modeDemo");

  setText(".hero-kicker", t("heroKicker"));
  setText(".hero h1", t("heroH1"));
  setHtml(".hero-lead", t("heroLead"));
  setText('.hero-cta a[href="#research"]', t("ctaResearch"));
  setText('.hero-cta a[href="#cv"]', t("ctaCv"));
  setText('.hero-cta a[href="#subscribe"]', t("ctaSubscribe"));
  const statSpans = document.querySelectorAll(".stats-row .stat-item span");
  if (statSpans.length >= 3) {
    statSpans[0].textContent = t("statArticlesLbl");
    statSpans[1].textContent = t("statRegionsLbl");
    statSpans[2].textContent = t("statSubsLbl");
  }
  setText(".researcher-badge", t("cardBadge"));
  setText(".hero-card h2", t("cardName"));
  setText(".researcher-role", t("cardRole"));
  const focusUl = document.querySelector(".focus-list");
  if (focusUl) focusUl.innerHTML = t("focusItems").map((x) => `<li>${escapeHtml(x)}</li>`).join("");

  setText("#research .section-head h2", t("resHeading"));
  setText("#research .section-head p", t("resSub"));
  const searchInp = document.getElementById("searchInput");
  if (searchInp) searchInp.placeholder = t("searchPh");
  const sortOpts = document.querySelectorAll("#sortSelect option");
  if (sortOpts.length >= 3) {
    sortOpts[0].textContent = t("sortNewest");
    sortOpts[1].textContent = t("sortOldest");
    sortOpts[2].textContent = t("sortTitle");
  }
  document.querySelectorAll("#categoryChips .chip").forEach((chip) => {
    const rawCat = chip.dataset.cat;
    chip.textContent = isEn ? CAT_LABELS_EN[rawCat] || rawCat : rawCat === "الكل" ? "الكل (25)" : rawCat;
  });
  setText("#emptyState", t("emptyState"));

  setText("#gis-map .section-head h2", t("mapHeading"));
  setText("#gis-map .section-head p", t("mapSub"));

  const cvShell = document.querySelector(".cv-shell");
  if (cvShell && state.cvHtmlAr) {
    cvShell.innerHTML = isEn ? CV_HTML_EN : state.cvHtmlAr;
    bindCvControls();
  }

  setText("#subscribe .pill-gold", t("subBadge"));
  setText("#subscribe .subscribe-info h2", t("subHeading"));
  setText("#subscribe .subscribe-info p", t("subDesc"));
  const perks = document.querySelector(".subscribe-perks");
  if (perks) perks.innerHTML = t("subPerks").map((p) => `<span>${escapeHtml(p)}</span>`).join("");
  setText('label[for="subName"]', t("subNameLbl"));
  setText('label[for="subEmail"]', t("subEmailLbl"));
  setText('label[for="subAffiliation"]', t("subAffLbl"));
  setText(".interests-group legend", t("subIntLegend"));
  setText('#subscribeForm button[type="submit"]', t("subSubmit"));

  const footP = document.querySelector(".footer-inner p");
  if (footP) footP.innerHTML = `© <span id="yearNow">${new Date().getFullYear()}</span> ${escapeHtml(t("footerCopy"))}`;
  setText('.footer-links a[href="#research"]', t("navResearch"));
  setText('.footer-links a[href="posts.html"]', t("navPosts"));
  setText('.footer-links a[href="#gis-map"]', t("navMap"));
  setText('.footer-links a[href="#cv"]', t("navCv"));
  setText('.footer-links a[href="#subscribe"]', t("navSubscribe"));

  updateAuthUI();
  renderArticles();
  renderMapMarkers();
}

function isAdminUser(user) {
  if (!user || !user.email) return false;
  return ADMIN_EMAILS.map((e) => e.toLowerCase()).includes(user.email.toLowerCase());
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function setStatus(el, msg, ok = true) {
  if (!el) return;
  el.textContent = msg;
  el.className = "form-status " + (msg ? (ok ? "ok" : "err") : "");
}

function formatDate(val) {
  if (!val) return "—";
  try {
    const d = typeof val?.toDate === "function" ? val.toDate() : new Date(val);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("ar-EG", { year: "numeric", month: "short", day: "numeric" });
  } catch {
    return "—";
  }
}

// ============================================================================
// Data Layer (Firebase Firestore OR Local Demo Fallback)
// ============================================================================
async function initBackend() {
  const modeBadge = document.getElementById("modeBadge");
  const demoBox = document.getElementById("demoAdminBox");

  if (state.mode === "firebase") {
    try {
      const [appMod, authMod, fsMod] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js"),
        import("https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js"),
      ]);
      const app = appMod.initializeApp(FIREBASE_CONFIG);
      const auth = authMod.getAuth(app);
      const db = fsMod.getFirestore(app);
      state.fb = { auth, db, authMod, fsMod };

      modeBadge.textContent = "متصل سحابيًا (Firebase)";
      modeBadge.classList.add("live");

      authMod.onAuthStateChanged(auth, async (fbUser) => {
        state.user = fbUser
          ? {
              uid: fbUser.uid,
              email: fbUser.email || "",
              displayName: fbUser.displayName || fbUser.email || "مستخدم",
              emailVerified: fbUser.emailVerified,
            }
          : null;
        if (fbUser) {
          try {
            await fsMod.setDoc(
              fsMod.doc(db, "users", fbUser.uid),
              {
                displayName: state.user.displayName.slice(0, 120),
                email: state.user.email.slice(0, 200),
                affiliation: "",
                photoURL: fbUser.photoURL || "",
                updatedAt: fsMod.serverTimestamp(),
              },
              { merge: true }
            );
          } catch {
            // Non-blocking profile sync
          }
        }
        updateAuthUI();
        await refreshData();
      });
      return;
    } catch (err) {
      console.error("Firebase init failed, falling back to demo mode:", err);
      state.mode = "demo";
    }
  }

  // Local Demo Mode
  modeBadge.textContent = "وضع المعاينة المحلية";
  demoBox.classList.remove("hidden");
  const savedUser = localStorage.getItem(STORAGE_KEYS.demoUser);
  if (savedUser) {
    try {
      state.user = JSON.parse(savedUser);
    } catch {
      state.user = null;
    }
  }
  if (!localStorage.getItem(STORAGE_KEYS.articles)) {
    localStorage.setItem(STORAGE_KEYS.articles, JSON.stringify(SEED_ARTICLES));
  }
  updateAuthUI();
  await refreshData();
}

async function fetchArticles() {
  if (state.mode === "firebase" && state.fb) {
    const { db, fsMod } = state.fb;
    const col = fsMod.collection(db, "articles");
    const q = isAdminUser(state.user)
      ? fsMod.query(col, fsMod.orderBy("year", "desc"))
      : fsMod.query(col, fsMod.where("published", "==", true));
    const snap = await fsMod.getDocs(q);
    if (snap.empty) return [...SEED_ARTICLES];
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }
  const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.articles) || "[]");
  return isAdminUser(state.user) ? list : list.filter((a) => a.published !== false);
}

async function saveArticle(article, existingId) {
  if (state.mode === "firebase" && state.fb) {
    const { db, fsMod } = state.fb;
    const now = fsMod.serverTimestamp();
    const payload = {
      title: article.title,
      titleEn: article.titleEn || "",
      category: article.category,
      year: Number(article.year),
      authors: article.authors,
      abstract: article.abstract,
      keywords: article.keywords || [],
      status: article.status || "",
      pdfUrl: article.pdfUrl || "",
      locationName: article.locationName || "",
      lat: article.lat ?? null,
      lng: article.lng ?? null,
      published: Boolean(article.published),
      updatedAt: now,
    };
    if (existingId && !SEED_ARTICLES.some((s) => s.id === existingId)) {
      await fsMod.updateDoc(fsMod.doc(db, "articles", existingId), payload);
    } else {
      await fsMod.addDoc(fsMod.collection(db, "articles"), { ...payload, createdAt: now });
    }
    return;
  }

  const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.articles) || "[]");
  const nowIso = new Date().toISOString();
  if (existingId) {
    const idx = list.findIndex((x) => x.id === existingId);
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...article, updatedAt: nowIso };
    }
  } else {
    list.unshift({ ...article, id: "art-" + Date.now(), createdAt: nowIso, updatedAt: nowIso });
  }
  localStorage.setItem(STORAGE_KEYS.articles, JSON.stringify(list));
}

async function deleteArticle(id) {
  if (state.mode === "firebase" && state.fb) {
    const { db, fsMod } = state.fb;
    await fsMod.deleteDoc(fsMod.doc(db, "articles", id));
    return;
  }
  const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.articles) || "[]").filter((x) => x.id !== id);
  localStorage.setItem(STORAGE_KEYS.articles, JSON.stringify(list));
}

async function addSubscriber(sub) {
  if (state.mode === "firebase" && state.fb) {
    const { db, fsMod } = state.fb;
    await fsMod.addDoc(fsMod.collection(db, "subscribers"), {
      name: sub.name,
      email: sub.email,
      affiliation: sub.affiliation || "",
      interests: sub.interests || [],
      uid: state.user ? state.user.uid : null,
      createdAt: fsMod.serverTimestamp(),
    });
    return;
  }
  const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.subscribers) || "[]");
  if (list.some((s) => s.email.toLowerCase() === sub.email.toLowerCase())) {
    throw new Error("هذا البريد الإلكتروني مشترك بالفعل في المنصة.");
  }
  list.unshift({ ...sub, id: "sub-" + Date.now(), createdAt: new Date().toISOString() });
  localStorage.setItem(STORAGE_KEYS.subscribers, JSON.stringify(list));
}

async function fetchSubscribers() {
  if (!isAdminUser(state.user)) return [];
  if (state.mode === "firebase" && state.fb) {
    const { db, fsMod } = state.fb;
    const snap = await fsMod.getDocs(fsMod.query(fsMod.collection(db, "subscribers"), fsMod.orderBy("createdAt", "desc")));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.subscribers) || "[]");
}

async function fetchComments(articleId) {
  if (state.mode === "firebase" && state.fb) {
    const { db, fsMod } = state.fb;
    try {
      const snap = await fsMod.getDocs(
        fsMod.query(fsMod.collection(db, "articles", articleId, "comments"), fsMod.orderBy("createdAt", "desc"))
      );
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch {
      return [];
    }
  }
  const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.comments) || "{}");
  return all[articleId] || [];
}

async function addComment(articleId, body) {
  if (!state.user) throw new Error("يرجى تسجيل الدخول أولاً لإضافة تعليق علمي.");
  if (state.mode === "firebase" && state.fb) {
    const { db, fsMod } = state.fb;
    await fsMod.addDoc(fsMod.collection(db, "articles", articleId, "comments"), {
      authorUid: state.user.uid,
      authorName: state.user.displayName.slice(0, 120),
      body: body.slice(0, 1500),
      createdAt: fsMod.serverTimestamp(),
    });
    return;
  }
  const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.comments) || "{}");
  all[articleId] = all[articleId] || [];
  all[articleId].unshift({
    id: "c-" + Date.now(),
    authorUid: state.user.uid,
    authorName: state.user.displayName,
    body,
    createdAt: new Date().toISOString(),
  });
  localStorage.setItem(STORAGE_KEYS.comments, JSON.stringify(all));
}

// ============================================================================
// Rendering & Interactive Map
// ============================================================================
async function refreshData() {
  state.articles = await fetchArticles();
  state.subscribers = isAdminUser(state.user) ? await fetchSubscribers() : [];
  renderStats();
  renderArticles();
  renderMapMarkers();
  if (isAdminUser(state.user)) {
    renderAdminArticles();
    renderSubscribersTable();
  }
}

function renderStats() {
  const pubArticles = state.articles.filter((a) => a.published !== false);
  const geoCount = pubArticles.filter((a) => typeof a.lat === "number" && typeof a.lng === "number").length;
  document.getElementById("statArticles").textContent = String(pubArticles.length);
  document.getElementById("statRegions").textContent = String(geoCount);

  if (state.mode === "demo") {
    const subs = JSON.parse(localStorage.getItem(STORAGE_KEYS.subscribers) || "[]");
    document.getElementById("statSubscribers").textContent = String(subs.length);
  } else {
    document.getElementById("statSubscribers").textContent = isAdminUser(state.user)
      ? String(state.subscribers.length)
      : "مفتوح";
  }
}

function getFilteredArticles() {
  const q = state.searchQuery.trim().toLowerCase();
  let items = state.articles.filter((a) => {
    const catOk = state.activeCategory === "الكل" || a.category === state.activeCategory;
    if (!catOk) return false;
    if (!q) return true;
    const hay = [a.title, a.titleEn, a.abstract, a.authors, a.locationName, ...(a.keywords || [])]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
  if (state.sortBy === "newest") items.sort((a, b) => (b.year || 0) - (a.year || 0));
  else if (state.sortBy === "oldest") items.sort((a, b) => (a.year || 0) - (b.year || 0));
  else items.sort((a, b) => (a.title || "").localeCompare(b.title || "", "ar"));
  return items;
}

function renderArticles() {
  const grid = document.getElementById("articlesGrid");
  const empty = document.getElementById("emptyState");
  const items = getFilteredArticles();

  if (!items.length) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  grid.innerHTML = items
    .map((a) => {
      const kwsArr = state.lang === "en" && a.keywordsEn?.length ? a.keywordsEn : a.keywords || [];
      const kws = kwsArr
        .slice(0, 4)
        .map((k) => `<span class="kw">${escapeHtml(k)}</span>`)
        .join("");
      const draftTag =
        a.published === false ? `<span class="status-pill">${state.lang === "en" ? "Draft" : "مسودة خاصة"}</span>` : "";
      const titleTxt = localizedField(a, "title", "titleEn");
      const absTxt = localizedField(a, "abstract", "abstractEn");
      const statusTxt = localizedField(a, "status", "statusEn") || a.year;
      const locTxt = localizedField(a, "locationName", "locationNameEn") || localizedField(a, "authors", "authorsEn");
      return `
        <article class="article-card">
          <div>
            <div class="card-meta-top">
              <span class="tag">${escapeHtml(localizedCat(a.category))}</span>
              <span>${draftTag} <span class="status-pill">${escapeHtml(statusTxt)}</span></span>
            </div>
            <h3>${escapeHtml(titleTxt)}</h3>
            <p class="article-excerpt">${escapeHtml(absTxt)}</p>
          </div>
          <div>
            <div class="kw-row">${kws}</div>
            <div class="card-foot">
              <span>${escapeHtml(locTxt)} • ${escapeHtml(a.year)}</span>
              <button class="btn btn-outline-dark" data-read-id="${escapeHtml(a.id)}" type="button">${escapeHtml(t("readAbstract"))}</button>
            </div>
          </div>
        </article>`;
    })
    .join("");

  grid.querySelectorAll("[data-read-id]").forEach((btn) => {
    btn.addEventListener("click", () => openArticleReader(btn.dataset.readId));
  });
}

function initMap() {
  if (typeof window.L === "undefined") return;
  const map = window.L.map("studyMap", { scrollWheelZoom: false }).setView([30.7, 31.4], 7);
  const osm = window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "&copy; OpenStreetMap",
  }).addTo(map);
  const sat = window.L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    { maxZoom: 18, attribution: "Tiles &copy; Esri" }
  );
  window.L.control.layers({ "خريطة الطرق (OSM)": osm, "مرئية فضائية (Esri)": sat }).addTo(map);
  state.map = map;
  state.markersLayer = window.L.layerGroup().addTo(map);
}

function renderMapMarkers() {
  if (!state.map || !state.markersLayer) return;
  state.markersLayer.clearLayers();
  const bounds = [];
  state.articles.forEach((a) => {
    if (typeof a.lat !== "number" || typeof a.lng !== "number") return;
    bounds.push([a.lat, a.lng]);
    const marker = window.L.circleMarker([a.lat, a.lng], {
      radius: 9,
      color: "#062f28",
      weight: 2,
      fillColor: "#e7b94b",
      fillOpacity: 0.92,
    });
    const popupEl = document.createElement("div");
    popupEl.style.direction = state.lang === "en" ? "ltr" : "rtl";
    popupEl.style.fontFamily = state.lang === "en" ? "Segoe UI, sans-serif" : "Cairo, sans-serif";
    const popTitle = localizedField(a, "title", "titleEn");
    const popLoc = localizedField(a, "locationName", "locationNameEn") || popTitle;
    popupEl.innerHTML = `
      <strong>${escapeHtml(popLoc)}</strong><br/>
      <small>${escapeHtml(popTitle.slice(0, 95))}${popTitle.length > 95 ? "..." : ""}</small><br/>
      <button type="button" class="btn btn-primary" style="margin-top:6px;padding:4px 10px;font-size:12px;">${escapeHtml(t("mapPopupBtn"))}</button>
    `;
    popupEl.querySelector("button").addEventListener("click", () => openArticleReader(a.id));
    marker.bindPopup(popupEl);
    marker.addTo(state.markersLayer);
  });
  if (bounds.length > 1) {
    state.map.fitBounds(bounds, { padding: [36, 36], maxZoom: 7 });
  }
}

async function openArticleReader(id) {
  const a = state.articles.find((x) => x.id === id);
  if (!a) return;
  const bodyEl = document.getElementById("articleModalBody");
  const isEn = state.lang === "en";
  const primaryTitle = localizedField(a, "title", "titleEn");
  const secondaryTitle = isEn ? a.title : a.titleEn;
  const authorsTxt = localizedField(a, "authors", "authorsEn");
  const journalTxt = localizedField(a, "journal", "journalEn");
  const statusTxt = localizedField(a, "status", "statusEn") || a.year;
  const locTxt = localizedField(a, "locationName", "locationNameEn");
  const absTxt = localizedField(a, "abstract", "abstractEn");
  const kwsArr = isEn && a.keywordsEn?.length ? a.keywordsEn : a.keywords || [];

  const citation = `${authorsTxt} (${a.year}). ${primaryTitle}.${journalTxt ? " " + journalTxt + "." : ""}`;
  const comments = await fetchComments(a.id);

  bodyEl.innerHTML = `
    <div class="card-meta-top" style="margin-bottom:0.5rem;">
      <span class="tag">${escapeHtml(localizedCat(a.category))}</span>
      <span class="status-pill">${escapeHtml(statusTxt)}</span>
    </div>
    <h2 id="modalTitle" style="margin:0.2rem 0 0.4rem;color:var(--green-banner);">${escapeHtml(primaryTitle)}</h2>
    ${secondaryTitle && secondaryTitle !== primaryTitle ? `<p class="reader-title-en" style="direction:${isEn ? "rtl" : "ltr"};text-align:${isEn ? "right" : "left"};">${escapeHtml(secondaryTitle)}</p>` : ""}
    <p class="muted"><strong>${escapeHtml(t("readerAuthors"))}</strong> ${escapeHtml(authorsTxt)} • <strong>${escapeHtml(t("readerYear"))}</strong> ${escapeHtml(a.year)} ${locTxt ? `• <strong>${escapeHtml(t("readerRegion"))}</strong> ${escapeHtml(locTxt)}` : ""}</p>
    ${journalTxt ? `<p class="muted" style="margin-top:-0.3rem;"><strong>${escapeHtml(t("readerJournal"))}</strong> ${escapeHtml(journalTxt)}</p>` : ""}
    <div class="reader-abstract">${escapeHtml(absTxt)}</div>
    <div class="kw-row" style="margin-top:0.85rem;">${kwsArr.map((k) => `<span class="kw"># ${escapeHtml(k)}</span>`).join("")}</div>
    <div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-top:1rem;">
      ${a.pdfUrl ? `<a class="btn btn-primary" href="${escapeHtml(a.pdfUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("readerPdf"))}</a>` : ""}
      <button id="copyCitationBtn" class="btn btn-outline-dark" type="button">${escapeHtml(t("readerCopyCite"))}</button>
    </div>
    <div class="citation-box"><strong>${escapeHtml(t("readerCiteTitle"))}</strong><br/><span>${escapeHtml(citation)}</span></div>

    <div class="comments-section">
      <h3>${escapeHtml(t("readerCommentsTitle"))} (${comments.length})</h3>
      ${
        state.user
          ? `<form id="commentForm" style="display:grid;gap:0.5rem;margin-bottom:1rem;">
              <textarea id="commentBody" rows="2" required minlength="2" maxlength="1500" placeholder="${escapeHtml(t("readerCommentPh"))}"></textarea>
              <div><button class="btn btn-primary" type="submit">${escapeHtml(t("readerPostComment"))}</button> <span id="commentStatus" class="form-status"></span></div>
             </form>`
          : `<p class="muted">${escapeHtml(t("readerLoginPrompt"))} <button id="loginToCommentBtn" class="btn btn-outline-dark" type="button" style="padding:0.2rem 0.65rem;font-size:0.82rem;">${escapeHtml(t("readerLoginBtn"))}</button>.</p>`
      }
      <div id="commentsList">
        ${
          comments.length
            ? comments
                .map(
                  (c) => `
                <div class="comment-item">
                  <header><strong>${escapeHtml(c.authorName)}</strong><span>${escapeHtml(formatDate(c.createdAt))}</span></header>
                  <div>${escapeHtml(c.body)}</div>
                </div>`
                )
                .join("")
            : `<p class="muted">${escapeHtml(t("readerNoComments"))}</p>`
        }
      </div>
    </div>
  `;

  bodyEl.querySelector("#copyCitationBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(citation);
      bodyEl.querySelector("#copyCitationBtn").textContent = t("readerCopied");
    } catch {
      // ignore clipboard errors
    }
  });
  bodyEl.querySelector("#loginToCommentBtn")?.addEventListener("click", () => {
    closeModal("articleModal");
    openModal("authModal");
  });
  bodyEl.querySelector("#commentForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const txt = bodyEl.querySelector("#commentBody").value.trim();
    const st = bodyEl.querySelector("#commentStatus");
    if (txt.length < 2) return;
    try {
      await addComment(a.id, txt);
      openArticleReader(a.id);
    } catch (err) {
      setStatus(st, err.message || "تعذر نشر التعليق.", false);
    }
  });

  openModal("articleModal");
}

// ============================================================================
// Auth & Admin UI
// ============================================================================
function shortDisplayName(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return state.lang === "en" ? "Account" : "حسابي";
  if (/^(د\.?|أ\.?د\.?|أ\.?م\.?د\.?|م\.?|Dr\.?|Prof\.?)$/i.test(parts[0]) && parts[1]) {
    return `${parts[0]} ${parts[1]}`;
  }
  return parts[0];
}

function updateAuthUI() {
  const authBtn = document.getElementById("authNavBtn");
  const adminBtn = document.getElementById("adminNavBtn");
  const quickAdd = document.getElementById("quickAddBtn");
  const loggedInView = document.getElementById("loggedInView");
  const loggedOutView = document.getElementById("loggedOutView");
  const openAdminFromAuth = document.getElementById("openAdminFromAuth");

  const isAdmin = isAdminUser(state.user);

  if (state.user) {
    authBtn.textContent = shortDisplayName(state.user.displayName);
    loggedInView.classList.remove("hidden");
    loggedOutView.classList.add("hidden");
    document.getElementById("userDisplayName").textContent = state.user.displayName;
    document.getElementById("userDisplayEmail").textContent = state.user.email;
    document.getElementById("userRoleTag").textContent = isAdmin ? "مسؤول المنصة (الباحث)" : "عضو مشترك";
    adminBtn.classList.toggle("hidden", !isAdmin);
    quickAdd.classList.toggle("hidden", !isAdmin);
    openAdminFromAuth.classList.toggle("hidden", !isAdmin);
  } else {
    authBtn.textContent = t("authBtnOut");
    loggedInView.classList.add("hidden");
    loggedOutView.classList.remove("hidden");
    adminBtn.classList.add("hidden");
    quickAdd.classList.add("hidden");
    openAdminFromAuth.classList.add("hidden");
  }
}

function renderAdminArticles() {
  const wrap = document.getElementById("adminArticlesList");
  wrap.innerHTML = state.articles
    .map(
      (a) => `
      <div class="admin-item">
        <div>
          <strong>${escapeHtml(a.title)}</strong><br/>
          <small class="muted">${escapeHtml(a.category)} • ${escapeHtml(a.year)} • ${a.published === false ? "مسودة" : "منشور"}</small>
        </div>
        <div class="admin-item-btns">
          <button class="btn btn-outline-dark" data-edit-art="${escapeHtml(a.id)}" type="button">تعديل</button>
          <button class="btn btn-danger" data-del-art="${escapeHtml(a.id)}" type="button">حذف</button>
        </div>
      </div>`
    )
    .join("");

  wrap.querySelectorAll("[data-edit-art]").forEach((btn) => {
    btn.addEventListener("click", () => loadArticleIntoEditor(btn.dataset.editArt));
  });
  wrap.querySelectorAll("[data-del-art]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!confirm("هل تريد حذف هذا البحث من المنصة؟")) return;
      await deleteArticle(btn.dataset.delArt);
      await refreshData();
    });
  });
}

function loadArticleIntoEditor(id) {
  const a = state.articles.find((x) => x.id === id);
  if (!a) return;
  document.getElementById("artId").value = a.id;
  document.getElementById("artTitle").value = a.title || "";
  document.getElementById("artTitleEn").value = a.titleEn || "";
  document.getElementById("artCategory").value = a.category || "الجيومورفولوجيا والأخطار";
  document.getElementById("artYear").value = a.year || 2026;
  document.getElementById("artAuthors").value = a.authors || "";
  document.getElementById("artStatus").value = a.status || "";
  document.getElementById("artAbstract").value = a.abstract || "";
  document.getElementById("artKeywords").value = (a.keywords || []).join("، ");
  document.getElementById("artPdfUrl").value = a.pdfUrl || "";
  document.getElementById("artLocation").value = a.locationName || "";
  document.getElementById("artLat").value = a.lat ?? "";
  document.getElementById("artLng").value = a.lng ?? "";
  document.getElementById("artPublished").checked = a.published !== false;
  switchAdminTab("editor");
}

function renderSubscribersTable() {
  document.getElementById("adminSubCount").textContent = String(state.subscribers.length);
  const tbody = document.getElementById("subscribersTableBody");
  if (!state.subscribers.length) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">لا يوجد مشتركون مسجلون بعد.</td></tr>`;
    return;
  }
  tbody.innerHTML = state.subscribers
    .map(
      (s) => `
      <tr>
        <td>${escapeHtml(s.name)}</td>
        <td dir="ltr">${escapeHtml(s.email)}</td>
        <td>${escapeHtml(s.affiliation || "—")}</td>
        <td>${escapeHtml((s.interests || []).join("، "))}</td>
        <td>${escapeHtml(formatDate(s.createdAt))}</td>
      </tr>`
    )
    .join("");
}

function switchAdminTab(tab) {
  document.querySelectorAll("[data-admin-tab]").forEach((b) => b.classList.toggle("active", b.dataset.adminTab === tab));
  document.querySelectorAll(".admin-pane").forEach((p) => p.classList.add("hidden"));
  document.getElementById(`adminTab-${tab}`)?.classList.remove("hidden");
}

function openModal(id) {
  document.getElementById(id)?.classList.remove("hidden");
}
function closeModal(id) {
  document.getElementById(id)?.classList.add("hidden");
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

// ============================================================================
// Event Bindings
// ============================================================================
document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("yearNow").textContent = String(new Date().getFullYear());
  initMap();

  // Search, sort, category chips
  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderArticles();
  });
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderArticles();
  });
  document.getElementById("categoryChips").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.activeCategory = btn.dataset.cat;
    document.querySelectorAll("#categoryChips .chip").forEach((c) => c.classList.toggle("active", c === btn));
    renderArticles();
  });

  // Modal controls
  document.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", () => closeModal(el.dataset.close));
  });
  document.getElementById("authNavBtn").addEventListener("click", () => openModal("authModal"));
  document.getElementById("adminNavBtn").addEventListener("click", () => openModal("adminModal"));
  document.getElementById("quickAddBtn").addEventListener("click", () => {
    switchAdminTab("editor");
    openModal("adminModal");
  });
  document.getElementById("openAdminFromAuth").addEventListener("click", () => {
    closeModal("authModal");
    openModal("adminModal");
  });

  // Auth tabs
  document.querySelectorAll("[data-auth-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.authMode = btn.dataset.authMode;
      document.querySelectorAll("[data-auth-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      document.getElementById("authNameWrap").classList.toggle("hidden", state.authMode !== "register");
      document.getElementById("authSubmitBtn").textContent = state.authMode === "register" ? "إنشاء الحساب" : "دخول";
    });
  });

  // Google Sign-In
  document.getElementById("googleSignInBtn").addEventListener("click", async () => {
    const st = document.getElementById("authStatus");
    if (state.mode !== "firebase" || !state.fb) {
      setStatus(st, "لتفعيل الدخول الحقيقي بحساب Google، أضف مفاتيح Firebase في firebase-config.js (أو جرّب زر الدخول التجريبي أدناه).", false);
      return;
    }
    try {
      const { auth, authMod } = state.fb;
      const provider = new authMod.GoogleAuthProvider();
      await authMod.signInWithPopup(auth, provider);
      setStatus(st, "تم تسجيل الدخول بنجاح ✓", true);
      closeModal("authModal");
    } catch (err) {
      setStatus(st, err.message || "تعذر تسجيل الدخول بحساب Google.", false);
    }
  });

  // Email/Password Auth
  document.getElementById("authForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const st = document.getElementById("authStatus");
    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPassword").value;
    const name = document.getElementById("authName").value.trim();

    if (state.mode === "firebase" && state.fb) {
      const { auth, authMod } = state.fb;
      try {
        if (state.authMode === "register") {
          const cred = await authMod.createUserWithEmailAndPassword(auth, email, password);
          if (name) await authMod.updateProfile(cred.user, { displayName: name });
        } else {
          await authMod.signInWithEmailAndPassword(auth, email, password);
        }
        setStatus(st, "تم تسجيل الدخول بنجاح ✓", true);
        closeModal("authModal");
      } catch (err) {
        setStatus(st, err.message || "حدث خطأ في تسجيل الدخول.", false);
      }
    } else {
      // Demo mode login
      state.user = {
        uid: "demo-" + email.toLowerCase(),
        email,
        displayName: name || email.split("@")[0],
        emailVerified: true,
      };
      localStorage.setItem(STORAGE_KEYS.demoUser, JSON.stringify(state.user));
      updateAuthUI();
      await refreshData();
      setStatus(st, "تم الدخول في وضع المعاينة المحلية ✓", true);
      closeModal("authModal");
    }
  });

  // Demo Admin quick button
  document.getElementById("demoAdminLoginBtn").addEventListener("click", async () => {
    state.user = {
      uid: "demo-admin",
      email: ADMIN_EMAILS[0],
      displayName: "د. صبحي عبد الحميد",
      emailVerified: true,
    };
    localStorage.setItem(STORAGE_KEYS.demoUser, JSON.stringify(state.user));
    updateAuthUI();
    await refreshData();
    closeModal("authModal");
    openModal("adminModal");
  });

  // Sign out
  document.getElementById("signOutBtn").addEventListener("click", async () => {
    if (state.mode === "firebase" && state.fb) {
      await state.fb.authMod.signOut(state.fb.auth);
    } else {
      state.user = null;
      localStorage.removeItem(STORAGE_KEYS.demoUser);
      updateAuthUI();
      await refreshData();
    }
    closeModal("authModal");
  });

  // Public Subscribe Form
  document.getElementById("subscribeForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const st = document.getElementById("subStatus");
    const name = document.getElementById("subName").value.trim();
    const email = document.getElementById("subEmail").value.trim();
    const affiliation = document.getElementById("subAffiliation").value.trim();
    const interests = [...document.querySelectorAll('input[name="interest"]:checked')].map((i) => i.value);
    try {
      await addSubscriber({ name, email, affiliation, interests });
      e.target.reset();
      setStatus(st, "تم تأكيد اشتراكك بنجاح! ستصلك تنبيهات الأبحاث الجديدة فور صدورها ✓", true);
      await refreshData();
    } catch (err) {
      setStatus(st, err.message || "تعذر إتمام الاشتراك.", false);
    }
  });

  // Admin tabs & Article Editor
  document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchAdminTab(btn.dataset.adminTab));
  });

  document.getElementById("resetArticleFormBtn").addEventListener("click", () => {
    document.getElementById("articleForm").reset();
    document.getElementById("artId").value = "";
    setStatus(document.getElementById("articleFormStatus"), "");
  });

  document.getElementById("articleForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const st = document.getElementById("articleFormStatus");
    if (!isAdminUser(state.user)) {
      setStatus(st, "هذه العملية متاحة لمسؤول المنصة فقط.", false);
      return;
    }
    const existingId = document.getElementById("artId").value.trim();
    const latVal = document.getElementById("artLat").value.trim();
    const lngVal = document.getElementById("artLng").value.trim();
    const kws = document
      .getElementById("artKeywords")
      .value.split(/[،,]/)
      .map((k) => k.trim())
      .filter(Boolean)
      .slice(0, 15);

    const payload = {
      title: document.getElementById("artTitle").value.trim(),
      titleEn: document.getElementById("artTitleEn").value.trim(),
      category: document.getElementById("artCategory").value,
      year: Number(document.getElementById("artYear").value),
      authors: document.getElementById("artAuthors").value.trim(),
      status: document.getElementById("artStatus").value.trim(),
      abstract: document.getElementById("artAbstract").value.trim(),
      keywords: kws,
      pdfUrl: document.getElementById("artPdfUrl").value.trim(),
      locationName: document.getElementById("artLocation").value.trim(),
      lat: latVal ? Number(latVal) : null,
      lng: lngVal ? Number(lngVal) : null,
      published: document.getElementById("artPublished").checked,
    };

    try {
      await saveArticle(payload, existingId || null);
      document.getElementById("articleForm").reset();
      document.getElementById("artId").value = "";
      setStatus(st, "تم حفظ ونشر البحث بنجاح ✓", true);
      await refreshData();
    } catch (err) {
      setStatus(st, err.message || "تعذر حفظ البحث.", false);
    }
  });

  // Exports
  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    downloadFile("geo-platform-articles.json", JSON.stringify(state.articles, null, 2), "application/json;charset=utf-8");
  });
  document.getElementById("exportCsvBtn").addEventListener("click", () => {
    const header = ["الاسم", "البريد الإلكتروني", "الجهة", "الاهتمامات", "تاريخ الاشتراك"];
    const rows = state.subscribers.map((s) => [
      s.name,
      s.email,
      s.affiliation || "",
      (s.interests || []).join(" | "),
      formatDate(s.createdAt),
    ]);
    const csv =
      "\uFEFF" +
      [header, ...rows]
        .map((r) => r.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
        .join("\n");
    downloadFile("geo-platform-subscribers.csv", csv, "text/csv;charset=utf-8");
  });

  // Save Arabic CV markup & wire bilingual switcher + CV controls
  state.cvHtmlAr = document.querySelector(".cv-shell")?.innerHTML || "";
  bindCvControls();
  document.getElementById("langToggleBtn")?.addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    localStorage.setItem(STORAGE_KEYS.lang, state.lang);
    applyLanguage();
  });

  await initBackend();
  applyLanguage();
});
