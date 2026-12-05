import { ADMIN_EMAILS, FIREBASE_CONFIG, isFirebaseConfigured } from "./firebase-config.js";

const STORAGE_KEYS = {
  articles: "geo_platform_articles_v1",
  subscribers: "geo_platform_subscribers_v1",
  comments: "geo_platform_comments_v1",
  demoUser: "geo_platform_demo_user_v1",
};

const SEED_ARTICLES = [
  {
    id: "portsaid-pluvial-2026",
    title: "إطار جيومورفولوجي ديناميكي لتقييم أخطار الغرق المطري وتخطيط البنية التحتية المرنة لتصريف الأمطار في المدن الساحلية المهددة بالتغير المناخي: مدينة بورسعيد دراسة تطبيقية",
    titleEn: "A Dynamic Geomorphological Framework for Assessing Pluvial Flood Hazards and Planning Resilient Stormwater Drainage Infrastructure in Climate-Threatened Coastal Cities: Port Said City as an Applied Study",
    category: "الجيومورفولوجيا والأخطار",
    year: 2026,
    authors: "د. صبحي عبد الحميد عبد الجواد",
    status: "بحث تطبيقي (2026)",
    abstract:
      "تتناول الدراسة الغرق المطري في مدينة بورسعيد بوصفه نتاجاً للتفاعل بين البيئة الجيومورفولوجية الساحلية المنبسطة المنخفضة والتوسع العمراني بالردم على حساب بحيرة المنزلة وقصور كفاءة شبكات الصرف. اعتمدت على إطار جيومورفولوجي ديناميكي متكامل يجمع بين تحليل نموذج ارتفاع هيدرولوجي حضري عالي الدقة والمؤشرات المورفومترية (انحدار الطرق، التقوس، اتجاه الجريان وتجميعه، مؤشر الرطوبة الطبوغرافي TWI) ونموذج البقع الزرقاء (Blue-Spot)، واشتقاق معامل الجريان السطحي من مرئية PlanetScope، ومحاكاة سيناريوهات المطر (15، 30، 50، 75 مم)، وتطبيق التحليل الهرمي متعدد المعايير (AHP, CR = 0.0017).\n\nكشفت النتائج عن 3,439 بؤرة زرقاء بسعة تخزينية 1.91 مليون م³، ومتوسط معامل جريان 0.774، وارتفاع مساحة الطرق المغمورة من 12.4% إلى 34.2%، وانتهت بتصميم 250 بيارة تصريف و199 وصلة ربط (24.58 كم) وتوظيف 266 موقعاً فضاء كأحواض تهدئة مطرية (NbS) وأتمتة المنهجية في أدوات GIS قابلة للتعميم.",
    keywords: ["الغرق المطري", "الجيومورفولوجيا التطبيقية", "البقع الزرقاء", "AHP", "GIS", "بورسعيد"],
    pdfUrl: "",
    locationName: "مدينة بورسعيد",
    lat: 31.2653,
    lng: 32.3019,
    published: true,
    createdAt: "2026-12-05T10:00:00Z",
    updatedAt: "2026-12-05T10:00:00Z",
  },
  {
    id: "flashflood-power-assets-2026",
    title: "النمذجة الجيومكانية لأخطار الجريان السيلي وتقييم درجات الخطورة على الأصول الكهربائية",
    titleEn: "Geospatial Modeling of Flash Flood Hazards and Risk Assessment for Electrical Infrastructure Assets",
    category: "الهيدرولوجيا والسيول",
    year: 2026,
    authors: "د. صبحي عبد الحميد عبد الجواد",
    status: "بحث تطبيقي (2026)",
    abstract:
      "تركز هذه الدراسة على بناء نموذج جيومكاني متكامل لمحاكاة أخطار الجريان السيلي وتحليل المورفومتريا الهيدرولوجية للأحواض والمجاري، وربط مخرجات خطورة السيول بتوزيع الأصول الكهربائية الحيوية (المحطات والمحولات وخطوط التغذية) لتصنيف درجات التعرض والمخاطرة واقتراح تدخلات الحماية الهندسية والتخطيطية الداعمة لمتخذ القرار.",
    keywords: ["الجريان السيلي", "النمذجة الجيومكانية", "الأصول الكهربائية", "تقييم المخاطر", "GIS"],
    pdfUrl: "",
    locationName: "مناطق الدراسة الهيدرولوجية",
    lat: 29.9668,
    lng: 32.5498,
    published: true,
    createdAt: "2026-11-23T10:00:00Z",
    updatedAt: "2026-11-23T10:00:00Z",
  },
  {
    id: "greater-cairo-thermal-2026",
    title: "التحولات الحرارية في إقليم القاهرة الكبرى: تحليل مكاني وزمني باستخدام الاستشعار عن بعد ونظم المعلومات الجغرافية",
    titleEn: "Thermal Transformations in the Greater Cairo Region: Spatio-Temporal Analysis Using Remote Sensing and GIS",
    category: "المناخ الحضري",
    year: 2026,
    authors: "د. صبحي عبد الحميد عبد الجواد",
    status: "بحث تطبيقي (2026)",
    abstract:
      "ترصد الدراسة التحولات الحرارية والتباينات المكانية والزمنية لدرجة حرارة سطح الأرض (LST) والجزيرة الحرارية الحضرية (UHI) في إقليم القاهرة الكبرى عبر دمج بيانات الاستشعار عن بعد والسجلات المناخية (محطات الأرصاد الجوية، NASA POWER، ERA5-Land) مع حدود الوحدات الإدارية واستعمالات الأراضي، وتناقش انعكاساتها التخطيطية وسبل التخفيف الحضري.",
    keywords: ["التحولات الحرارية", "درجة حرارة سطح الأرض LST", "الجزيرة الحرارية", "القاهرة الكبرى", "الاستشعار عن بعد"],
    pdfUrl: "",
    locationName: "إقليم القاهرة الكبرى",
    lat: 30.0444,
    lng: 31.2357,
    published: true,
    createdAt: "2026-09-30T10:00:00Z",
    updatedAt: "2026-09-30T10:00:00Z",
  },
  {
    id: "north-delta-geoai-2024",
    title: "رصد التغيرات الجيومورفولوجية شمال الدلتا المصرية وأثرها على التنمية الحضرية باستخدام التقنيات الجيومكانية والذكاء الاصطناعي الجغرافي (GeoAI)",
    titleEn: "Monitoring Geomorphological Changes in the Northern Nile Delta and Their Impact on Urban Development Using Geospatial Technologies and GeoAI",
    category: "نظم المعلومات الجغرافية وGeoAI",
    year: 2024,
    authors: "د. صبحي عبد الحميد عبد الجواد، د. غادة محمود قمر",
    status: "دراسة منشورة (2024)",
    abstract:
      "تتناول الدراسة رصد التغيرات الجيومورفولوجية الساحلية في شمال الدلتا المصرية خلال الفترة (1914–2024م) باستخدام نظام التحليل الرقمي لخط الساحل (DSAS) وتقنيات الذكاء الاصطناعي الجغرافي (GeoAI)، وتقدم تقديرات كمية لمعدلات النحر والترسيب والتنبؤ بمسار خط الساحل، مؤكدةً أن الديناميكية الساحلية محدد رئيس لسلامة التوسعات الحضرية شمال الدلتا.",
    keywords: ["شمال الدلتا", "خط الساحل", "DSAS", "GeoAI", "التنمية الحضرية"],
    pdfUrl: "",
    locationName: "شمال الدلتا المصرية",
    lat: 31.4820,
    lng: 31.0850,
    published: true,
    createdAt: "2024-06-15T10:00:00Z",
    updatedAt: "2024-06-15T10:00:00Z",
  },
  {
    id: "blog-urban-hydro-dem",
    title: "مقال منهجي: كيف تبني نموذج ارتفاع هيدرولوجي حضري (Urban Hydro-DEM) دقيقاً لتقييم الغرق المطري في المدن الساحلية؟",
    titleEn: "Methodological Note: Building an Accurate Urban Hydro-DEM for Pluvial Flood Assessment in Coastal Cities",
    category: "المدونة والمقالات",
    year: 2026,
    authors: "د. صبحي عبد الحميد عبد الجواد",
    status: "مقال تطبيقي",
    abstract:
      "يستعرض هذا المقال الخطوات المنهجية العملية لبناء نموذج ارتفاع هيدرولوجي حضري صالح للتحليل على مستوى الشارع والمربع السكني: بدءاً من ضبط الإسقاط المتري (UTM Zone 36N / EPSG:32636) وتجنب تشويه Web Mercator، مروراً بدمج عوائق الكتل البنائية والكباري بوصفها نقاط كسر انحدار، وصولاً إلى استخلاص البقع الزرقاء (Blue Spots) وحساب عتبات المطر الحرجة والتحقق الميداني عبر ROC/AUC.",
    keywords: ["Urban Hydro-DEM", "EPSG:32636", "Blue-Spot", "منهجية GIS", "التخطيط الحضري"],
    pdfUrl: "",
    locationName: "منهجية عامة — السواحل المصرية",
    lat: 31.2001,
    lng: 29.9187,
    published: true,
    createdAt: "2026-12-01T10:00:00Z",
    updatedAt: "2026-12-01T10:00:00Z",
  },
];

// ============================================================================
// App State & Firebase Handles
// ============================================================================
const state = {
  mode: isFirebaseConfigured() ? "firebase" : "demo",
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
      const kws = (a.keywords || [])
        .slice(0, 4)
        .map((k) => `<span class="kw">${escapeHtml(k)}</span>`)
        .join("");
      const draftTag = a.published === false ? `<span class="status-pill">مسودة خاصة</span>` : "";
      return `
        <article class="article-card">
          <div>
            <div class="card-meta-top">
              <span class="tag">${escapeHtml(a.category)}</span>
              <span>${draftTag} <span class="status-pill">${escapeHtml(a.status || a.year)}</span></span>
            </div>
            <h3>${escapeHtml(a.title)}</h3>
            <p class="article-excerpt">${escapeHtml(a.abstract)}</p>
          </div>
          <div>
            <div class="kw-row">${kws}</div>
            <div class="card-foot">
              <span>${escapeHtml(a.locationName || a.authors)} • ${escapeHtml(a.year)}</span>
              <button class="btn btn-outline-dark" data-read-id="${escapeHtml(a.id)}" type="button">قراءة الملخص</button>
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
  state.articles.forEach((a) => {
    if (typeof a.lat !== "number" || typeof a.lng !== "number") return;
    const marker = window.L.circleMarker([a.lat, a.lng], {
      radius: 9,
      color: "#062f28",
      weight: 2,
      fillColor: "#e7b94b",
      fillOpacity: 0.92,
    });
    const popupEl = document.createElement("div");
    popupEl.style.direction = "rtl";
    popupEl.style.fontFamily = "Cairo, sans-serif";
    popupEl.innerHTML = `
      <strong>${escapeHtml(a.locationName || a.title)}</strong><br/>
      <small>${escapeHtml(a.title.slice(0, 95))}${a.title.length > 95 ? "..." : ""}</small><br/>
      <button type="button" class="btn btn-primary" style="margin-top:6px;padding:4px 10px;font-size:12px;">عرض تفاصيل الدراسة</button>
    `;
    popupEl.querySelector("button").addEventListener("click", () => openArticleReader(a.id));
    marker.bindPopup(popupEl);
    marker.addTo(state.markersLayer);
  });
}

async function openArticleReader(id) {
  const a = state.articles.find((x) => x.id === id);
  if (!a) return;
  const bodyEl = document.getElementById("articleModalBody");
  const citation = `${a.authors} (${a.year}). ${a.title}. منصة د. صبحي عبد الحميد للبحوث الجغرافية ونظم المعلومات الجغرافية.`;
  const comments = await fetchComments(a.id);

  bodyEl.innerHTML = `
    <div class="card-meta-top" style="margin-bottom:0.5rem;">
      <span class="tag">${escapeHtml(a.category)}</span>
      <span class="status-pill">${escapeHtml(a.status || a.year)}</span>
    </div>
    <h2 id="modalTitle" style="margin:0.2rem 0 0.4rem;color:var(--green-banner);">${escapeHtml(a.title)}</h2>
    ${a.titleEn ? `<p class="reader-title-en">${escapeHtml(a.titleEn)}</p>` : ""}
    <p class="muted"><strong>المؤلفون:</strong> ${escapeHtml(a.authors)} • <strong>السنة:</strong> ${escapeHtml(a.year)} ${a.locationName ? `• <strong>منطقة الدراسة:</strong> ${escapeHtml(a.locationName)}` : ""}</p>
    <div class="reader-abstract">${escapeHtml(a.abstract)}</div>
    <div class="kw-row" style="margin-top:0.85rem;">${(a.keywords || []).map((k) => `<span class="kw"># ${escapeHtml(k)}</span>`).join("")}</div>
    <div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-top:1rem;">
      ${a.pdfUrl ? `<a class="btn btn-primary" href="${escapeHtml(a.pdfUrl)}" target="_blank" rel="noopener noreferrer">فتح / تحميل ملف البحث (PDF)</a>` : ""}
      <button id="copyCitationBtn" class="btn btn-outline-dark" type="button">نسخ التوثيق (APA)</button>
    </div>
    <div class="citation-box"><strong>التوثيق المقترح:</strong><br/><span>${escapeHtml(citation)}</span></div>

    <div class="comments-section">
      <h3>النقاش والتعليقات العلمية (${comments.length})</h3>
      ${
        state.user
          ? `<form id="commentForm" style="display:grid;gap:0.5rem;margin-bottom:1rem;">
              <textarea id="commentBody" rows="2" required minlength="2" maxlength="1500" placeholder="أضف تعليقك العلمي أو سؤالك للباحث..."></textarea>
              <div><button class="btn btn-primary" type="submit">نشر التعليق</button> <span id="commentStatus" class="form-status"></span></div>
             </form>`
          : `<p class="muted">للمشاركة في النقاش العلمي وإضافة تعليق، يرجى <button id="loginToCommentBtn" class="btn btn-outline-dark" type="button" style="padding:0.2rem 0.65rem;font-size:0.82rem;">تسجيل الدخول</button>.</p>`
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
            : `<p class="muted">لا توجد تعليقات بعد. كن أول من يشارك برأيه العلمي.</p>`
        }
      </div>
    </div>
  `;

  bodyEl.querySelector("#copyCitationBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(citation);
      bodyEl.querySelector("#copyCitationBtn").textContent = "تم نسخ التوثيق ✓";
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
function updateAuthUI() {
  const authBtn = document.getElementById("authNavBtn");
  const adminBtn = document.getElementById("adminNavBtn");
  const quickAdd = document.getElementById("quickAddBtn");
  const loggedInView = document.getElementById("loggedInView");
  const loggedOutView = document.getElementById("loggedOutView");
  const openAdminFromAuth = document.getElementById("openAdminFromAuth");

  const isAdmin = isAdminUser(state.user);

  if (state.user) {
    authBtn.textContent = state.user.displayName.split(" ")[0] || "حسابي";
    loggedInView.classList.remove("hidden");
    loggedOutView.classList.add("hidden");
    document.getElementById("userDisplayName").textContent = state.user.displayName;
    document.getElementById("userDisplayEmail").textContent = state.user.email;
    document.getElementById("userRoleTag").textContent = isAdmin ? "مسؤول المنصة (الباحث)" : "عضو مشترك";
    adminBtn.classList.toggle("hidden", !isAdmin);
    quickAdd.classList.toggle("hidden", !isAdmin);
    openAdminFromAuth.classList.toggle("hidden", !isAdmin);
  } else {
    authBtn.textContent = "دخول / اشتراك";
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

  await initBackend();
});
