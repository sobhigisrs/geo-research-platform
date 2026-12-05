import { ADMIN_EMAILS, FIREBASE_CONFIG, isFirebaseConfigured } from "./firebase-config.js";

const KEYS = {
  posts: "geo_platform_posts_v1",
  reactions: "geo_platform_post_reactions_v1",
  events: "geo_platform_post_events_v1",
  comments: "geo_platform_post_comments_v1",
  demoUser: "geo_platform_demo_user_v1",
  lang: "geo_platform_lang_v1",
};

const PCAT_EN = {
  "الكل": "All",
  "ملاحظات GIS وGeoAI": "GIS & GeoAI Notes",
  "أخبار المؤتمرات": "Conference Updates",
  "بيانات مفتوحة وأدوات": "Open Data & Tools",
  "خواطر بحثية": "Research Reflections",
};

const POSTS_I18N = {
  ar: {
    pageTitle: "المنشورات وتحليلات التفاعل | منصة د. صبحي عبد الحميد",
    brandTitle: "منصة د. صبحي عبد الحميد",
    brandSub: "الجغرافيا الطبيعية • GIS • الاستشعار عن بعد",
    navResearch: "الأبحاث والدراسات",
    navPosts: "المنشورات والتحليلات",
    navMap: "خريطة مناطق الدراسة",
    navCv: "السيرة الذاتية",
    navSubscribe: "الاشتراك",
    newPostBtn: "+ منشور جديد",
    authBtnOut: "دخول / اشتراك",
    langToggle: "EN",
    postsKicker: "مدونة المنشورات العلمية وتحليلات التفاعل",
    postsHeroTitle: "المنشورات العلمية وتحليلات تفاعلات المتابعين",
    postsHeroSub: "مساحة تفاعلية للمنشورات البحثية القصيرة، وتحديثات المؤتمرات، وأدوات GIS والبيانات المفتوحة — مع لوحة تحليلات فورية لقياس تفاعلات المتابعين (المشاهدات، الإعجابات، التعليقات، الحفظ، والمشاركات).",
    ctaBrowsePosts: "تصفح المنشورات",
    ctaViewAnalytics: "لوحة تحليلات التفاعل",
    ctaBackHome: "العودة للمنصة الرئيسية",
    analyticsTitle: "تحليلات تفاعلات المتابعين (Follower Engagement Analytics)",
    analyticsSub: "مؤشرات حية تُحدّث تلقائياً مع كل مشاهدة أو إعجاب أو تعليق أو حفظ أو مشاركة على المنشورات.",
    exportCsv: "تصدير تقرير التفاعلات (CSV)",
    kpiPosts: "إجمالي المنشورات",
    kpiViews: "إجمالي المشاهدات",
    kpiEngagements: "إجمالي التفاعلات",
    kpiRate: "معدل التفاعل",
    kpiComments: "التعليقات العلمية",
    chartBarTitle: "تفاعلات المتابعين حسب المنشور",
    chartPieTitle: "توزيع أنواع التفاعل",
    tablePerfTitle: "جدول أداء المنشورات وترتيب التفاعل",
    thPost: "المنشور",
    thCat: "التصنيف",
    thViews: "المشاهدات",
    thLikes: "الإعجابات",
    thComments: "التعليقات",
    thBookmarks: "الحفظ",
    thShares: "المشاركات",
    thRate: "معدل التفاعل",
    feedTitle: "موجز المنشورات العلمية والمهنية",
    feedSub: "تفاعل مع المنشورات بالإعجاب أو الحفظ أو المشاركة، أو أضف تعليقك العلمي للنقاش المباشر.",
    searchPh: "ابحث داخل المنشورات والوسوم...",
    sortNewest: "الأحدث أولاً",
    sortMostEngaged: "الأعلى تفاعلاً",
    sortMostViewed: "الأكثر مشاهدة",
    postsEmpty: "لا توجد منشورات مطابقة لبحثك حالياً.",
    composerTitle: "إضافة أو تعديل منشور علمي",
    like: "إعجاب",
    liked: "أعجبني",
    bookmark: "حفظ",
    bookmarked: "محفوظ",
    share: "مشاركة",
    shared: "نُسخ الرابط ✓",
    comments: "تعليقات",
    views: "مشاهدة",
    openLink: "فتح الرابط المرفق",
    edit: "تعديل",
    del: "حذف",
    addCommentPh: "أضف تعليقك أو سؤالك العلمي حول المنشور...",
    postComment: "نشر التعليق",
    loginToComment: "سجّل دخولك لإضافة تعليق علمي",
    modeDemo: "وضع المعاينة المحلية",
    modeLive: "متصل سحابيًا (Firebase)",
    footerCopy: "منصة د. صبحي عبد الحميد للبحوث الجغرافية ونظم المعلومات الجغرافية.",
  },
  en: {
    pageTitle: "Posts & Engagement Analytics | Dr. Sobhi Abdulhamid",
    brandTitle: "Dr. Sobhi Abdulhamid",
    brandSub: "Physical Geography • Enterprise GIS • Remote Sensing",
    navResearch: "Research & Publications",
    navPosts: "Posts & Analytics",
    navMap: "GIS Study Map",
    navCv: "Curriculum Vitae",
    navSubscribe: "Subscribe",
    newPostBtn: "+ New Post",
    authBtnOut: "Sign In / Join",
    langToggle: "عربي",
    postsKicker: "Scientific Posts & Follower Interaction Analytics",
    postsHeroTitle: "Scientific Posts & Follower Engagement Analytics",
    postsHeroSub: "An interactive space for short research notes, conference highlights, GIS workflows, and open datasets — backed by live follower engagement analytics (views, likes, comments, bookmarks, and shares).",
    ctaBrowsePosts: "Browse Posts",
    ctaViewAnalytics: "Engagement Dashboard",
    ctaBackHome: "Back to Main Platform",
    analyticsTitle: "Follower Engagement Analytics",
    analyticsSub: "Live metrics updated automatically with every view, like, comment, bookmark, or share across all posts.",
    exportCsv: "Export Analytics Report (CSV)",
    kpiPosts: "Total Posts",
    kpiViews: "Total Views",
    kpiEngagements: "Total Engagements",
    kpiRate: "Engagement Rate",
    kpiComments: "Academic Comments",
    chartBarTitle: "Follower Engagements by Post",
    chartPieTitle: "Engagement Mix Breakdown",
    tablePerfTitle: "Post Performance & Engagement Ranking",
    thPost: "Post",
    thCat: "Category",
    thViews: "Views",
    thLikes: "Likes",
    thComments: "Comments",
    thBookmarks: "Bookmarks",
    thShares: "Shares",
    thRate: "Eng. Rate",
    feedTitle: "Scientific & Professional Posts Feed",
    feedSub: "Interact via likes, bookmarks, shares, or open a post to contribute an academic comment.",
    searchPh: "Search posts and tags...",
    sortNewest: "Newest First",
    sortMostEngaged: "Most Engaged",
    sortMostViewed: "Most Viewed",
    postsEmpty: "No posts match your search right now.",
    composerTitle: "Create or Edit Scientific Post",
    like: "Like",
    liked: "Liked",
    bookmark: "Save",
    bookmarked: "Saved",
    share: "Share",
    shared: "Link Copied ✓",
    comments: "Comments",
    views: "Views",
    openLink: "Open Attached Resource",
    edit: "Edit",
    del: "Delete",
    addCommentPh: "Write your academic comment or question...",
    postComment: "Post Comment",
    loginToComment: "Sign in to post an academic comment",
    modeDemo: "Local Preview Mode",
    modeLive: "Cloud Connected (Firebase)",
    footerCopy: "Dr. Sobhi Abdulhamid Geographic Research & GIS Platform.",
  },
};

const SEED_POSTS = [
  {
    id: "post-urban-hydro-dem-2026",
    title: "كيف تبني نموذج ارتفاع هيدرولوجي حضري (Urban Hydro-DEM) دقيقاً لتقييم الغرق المطري في المدن الساحلية؟",
    titleEn: "How to Build an Accurate Urban Hydro-DEM for Pluvial Flood Assessment in Coastal Cities",
    category: "ملاحظات GIS وGeoAI",
    body: "عند دراسة الغرق المطري في المدن الساحلية المنبسطة مثل بورسعيد، لا يكفي استخدام نموذج ارتفاع رقمي عالمي خام؛ بل يجب:\n1- توحيد الإسقاط المتري (UTM Zone 36N / EPSG:32636) وتجنب تشويه Web Mercator.\n2- دمج عوائق الكتل البنائية وحرم الطرق بحيث تتدفق المياه داخل الأخاديد الحضرية للشوارع.\n3- رصد الكباري بوصفها نقاط كسر انحدار (> 5%) تفصل بين نطاقات الركود السطحي (< 0.5%) ومناطق الجريان السريع.\n4- التحقق من مخرجات البقع الزرقاء (Blue Spots) ومؤشر AHP بمطابقتها مع نقاط الغرق الميدانية عبر منحنى ROC/AUC.",
    bodyEn: "When modeling pluvial flooding in low-lying coastal cities such as Port Said, raw global DEMs are insufficient. A robust Urban Hydro-DEM workflow requires:\n1. Enforcing a metric projection (UTM Zone 36N / EPSG:32636) to avoid Web Mercator distortion.\n2. Integrating building footprints and road corridors so runoff routes accurately through urban street canyons.\n3. Modeling bridges as sharp slope breaks (> 5%) separating surface stagnation zones (< 0.5%) from rapid runoff corridors.\n4. Validating Blue-Spot sinks and AHP susceptibility against field flood logs using ROC/AUC.",
    tags: ["Urban Hydro-DEM", "EPSG:32636", "Blue-Spot", "بورسعيد", "GIS"],
    linkUrl: "index.html#research",
    authorName: "د. صبحي عبد الحميد عبد الجواد",
    published: true,
    createdAt: "2026-12-05T14:00:00Z",
    updatedAt: "2026-12-05T14:00:00Z",
  },
  {
    id: "post-gee-wildfire-floods-2026",
    title: "قوة منصة Google Earth Engine في التحليل السحابي للسيول وحرائق الغابات دون قيود الأجهزة المحلية",
    titleEn: "Leveraging Google Earth Engine for Cloud-Scale Flash Flood & Wildfire Analytics",
    category: "بيانات مفتوحة وأدوات",
    body: "في أبحاثنا التطبيقية الأخيرة (حوض وادي وتير بجنوب سيناء، محافظة جازان بالسعودية، ودراستنا الدولية المفتوحة في Frontiers حول غابة أولاد يعقوب بالجزائر 2026)، أثبتت منصة Google Earth Engine كفاءة عالية في معالجة سلاسل زمنية طويلة من مرئيات Landsat 8 وSentinel-2 وبيانات الأمطار في دقائق معدودة، مع سهولة تكاملها لاحقاً مع ArcGIS Pro لإخراج خرائط الخطورة والتعرض بدقة عالية.",
    bodyEn: "Across our recent applied studies (Wadi Watir in South Sinai, Jazan Province in Saudi Arabia, and our 2026 open-access Frontiers paper on Ouled Yagoub Forest in Algeria), Google Earth Engine proved invaluable for cloud-scale processing of multi-year Landsat 8 and Sentinel-2 time series before seamless integration into ArcGIS Pro for decision-ready hazard and exposure mapping.",
    tags: ["Google Earth Engine", "Sentinel-2", "Landsat 8", "السيول", "Open Access"],
    linkUrl: "https://doi.org/10.3389/ffgc.2026.1809572",
    authorName: "د. صبحي عبد الحميد عبد الجواد",
    published: true,
    createdAt: "2026-11-28T11:30:00Z",
    updatedAt: "2026-11-28T11:30:00Z",
  },
  {
    id: "post-morocco-conferences-2026",
    title: "خلاصات علمية من مؤتمرات تغير المناخ والمخاطر البيئية بالبلدان العربية (أبريل 2026)",
    titleEn: "Key Takeaways from the April 2026 Arab Environmental Risk & Climate Change Conferences",
    category: "أخبار المؤتمرات",
    body: "تشرفت بالمشاركة العلمية في فعاليات المؤتمر الجغرافي الدولي حول المخاطر البيئية بالبلدان العربية (تازة، المغرب) والمؤتمر الجغرافي الدولي الثاني للمجموعة المناخية حول تغير المناخ والتنمية المستدامة (أبريل 2026). أكدت النقاشات العلمية ضرورة الانتقال من خرائط الرصد الوصفي إلى النماذج التنبؤية الديناميكية المعتمدة على GeoAI والحلول القائمة على الطبيعة (NbS) لدعم المدن الساحلية العربية.",
    bodyEn: "Honored to participate in the April 2026 International Geographical Conference on Environmental Risks in Arab Countries (Taza, Morocco) and the 2nd Climate Group Conference on Climate Change & Sustainable Development. Key discussions underscored transitioning from static hazard maps to dynamic GeoAI predictive models integrated with Nature-based Solutions (NbS) for Arab coastal cities.",
    tags: ["المؤتمرات الدولية", "المغرب 2026", "تغير المناخ", "NbS", "المخاطر البيئية"],
    linkUrl: "index.html#cv",
    authorName: "د. صبحي عبد الحميد عبد الجواد",
    published: true,
    createdAt: "2026-04-26T09:00:00Z",
    updatedAt: "2026-04-26T09:00:00Z",
  },
  {
    id: "post-open-geodata-guide-2026",
    title: "أهم 5 بوابات بيانات مكانية ومناخية مجانية لطلاب الدراسات العليا في الجغرافيا وGIS",
    titleEn: "Top 5 Free Geospatial & Climate Data Portals for Geography and GIS Graduate Students",
    category: "خواطر بحثية",
    body: "لكل باحث وطالب دراسات عليا يبدأ مشروعه البحثي في الجيومورفولوجيا أو المناخ الحضري، هذه خمس بوابات مفتوحة وموثوقة:\n• Copernicus Data Space لمرئيات Sentinel-1 وSentinel-2.\n• USGS EarthExplorer لأرشيف Landsat التاريخي ونماذج الارتفاع.\n• NASA POWER للبيانات المناخية اليومية ومنحنيات الأمطار.\n• Copernicus CDS لبيانات ERA5-Land عالية الاتساق.\n• OpenStreetMap وOverpass API لطبقات الطرق والاستعمالات الحضرية.\nتذكّر دائماً توثيق تاريخ التحميل، نظام الإحداثيات (CRS)، ورخصة البيانات في قسم المصادر.",
    bodyEn: "For graduate researchers starting projects in geomorphology, hydrology, or urban climate, five reliable open data portals stand out:\n• Copernicus Data Space (Sentinel-1 & Sentinel-2 imagery)\n• USGS EarthExplorer (historical Landsat archives & DEMs)\n• NASA POWER (daily meteorological & precipitation series)\n• Copernicus CDS (ERA5-Land climate reanalysis)\n• OpenStreetMap / Overpass API (roads & urban layers)\nAlways document download dates, CRS, and data licenses in your methodology.",
    tags: ["بيانات مفتوحة", "دراسات عليا", "ERA5-Land", "NASA POWER", "Sentinel-2"],
    linkUrl: "",
    authorName: "د. صبحي عبد الحميد عبد الجواد",
    published: true,
    createdAt: "2026-10-18T16:00:00Z",
    updatedAt: "2026-10-18T16:00:00Z",
  },
];

// ============================================================================
// State
// ============================================================================
const state = {
  mode: isFirebaseConfigured() ? "firebase" : "demo",
  lang: localStorage.getItem(KEYS.lang) === "en" ? "en" : "ar",
  user: null,
  posts: [],
  metrics: {}, // postId -> { views, likes, bookmarks, shares, commentsCount, userLiked, userBookmarked, comments: [] }
  activeCat: "الكل",
  search: "",
  sortBy: "newest",
  barChart: null,
  pieChart: null,
  fb: null,
};

function t(k) {
  return POSTS_I18N[state.lang]?.[k] ?? POSTS_I18N.ar[k] ?? "";
}
function isAdmin(u) {
  return Boolean(u?.email && ADMIN_EMAILS.map((e) => e.toLowerCase()).includes(u.email.toLowerCase()));
}
function esc(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
function safeHref(url) {
  const u = String(url ?? "").trim();
  if (/^https?:\/\//i.test(u) || /^index\.html(#[\w-]+)?$/i.test(u)) return u;
  return "";
}
function fmtDate(v) {
  try {
    const d = typeof v?.toDate === "function" ? v.toDate() : new Date(v);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleDateString(state.lang === "en" ? "en-US" : "ar-EG", { year: "numeric", month: "short", day: "numeric" });
  } catch {
    return "—";
  }
}
function visitorKey() {
  if (state.user?.uid) return state.user.uid;
  let id = localStorage.getItem("geo_visitor_anon_id");
  if (!id) {
    id = "anon-" + Math.random().toString(36).slice(2, 10);
    localStorage.setItem("geo_visitor_anon_id", id);
  }
  return id;
}

// ============================================================================
// Backend (Firebase Firestore OR Local Demo Store)
// ============================================================================
async function initBackend() {
  const badge = document.getElementById("modeBadge");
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
      badge.classList.add("live");

      authMod.onAuthStateChanged(auth, async (fbUser) => {
        state.user = fbUser
          ? { uid: fbUser.uid, email: fbUser.email || "", displayName: fbUser.displayName || fbUser.email || "User" }
          : null;
        updateAuthUI();
        await loadAll();
      });
      return;
    } catch (e) {
      console.error("Firebase init failed, using local mode:", e);
      state.mode = "demo";
    }
  }

  demoBox.classList.remove("hidden");
  const saved = localStorage.getItem(KEYS.demoUser);
  if (saved) {
    try { state.user = JSON.parse(saved); } catch { state.user = null; }
  }
  if (!localStorage.getItem(KEYS.posts)) {
    localStorage.setItem(KEYS.posts, JSON.stringify(SEED_POSTS));
  }
  updateAuthUI();
  await loadAll();
}

async function fetchPostsAndMetrics() {
  let posts = [];
  if (state.mode === "firebase" && state.fb) {
    const { db, fsMod } = state.fb;
    const col = fsMod.collection(db, "posts");
    const q = isAdmin(state.user) ? fsMod.query(col, fsMod.orderBy("createdAt", "desc")) : fsMod.query(col, fsMod.where("published", "==", true));
    const snap = await fsMod.getDocs(q);
    posts = snap.empty ? [...SEED_POSTS] : snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } else {
    const all = JSON.parse(localStorage.getItem(KEYS.posts) || "[]");
    posts = isAdmin(state.user) ? all : all.filter((p) => p.published !== false);
  }

  const metrics = {};
  const uid = visitorKey();

  if (state.mode === "firebase" && state.fb) {
    const { db, fsMod } = state.fb;
    await Promise.all(
      posts.map(async (p) => {
        try {
          const [rSnap, eSnap, cSnap] = await Promise.all([
            fsMod.getDocs(fsMod.collection(db, "posts", p.id, "reactions")),
            fsMod.getDocs(fsMod.collection(db, "posts", p.id, "events")),
            fsMod.getDocs(fsMod.query(fsMod.collection(db, "posts", p.id, "comments"), fsMod.orderBy("createdAt", "desc"))),
          ]);
          let likes = 0, bookmarks = 0, userLiked = false, userBookmarked = false;
          rSnap.forEach((doc) => {
            const d = doc.data();
            if (d.liked) likes++;
            if (d.bookmarked) bookmarks++;
            if (state.user && doc.id === state.user.uid) {
              userLiked = Boolean(d.liked);
              userBookmarked = Boolean(d.bookmarked);
            }
          });
          let views = 0, shares = 0;
          eSnap.forEach((doc) => {
            const tp = doc.data().type;
            if (tp === "view") views++;
            if (tp === "share") shares++;
          });
          const comments = cSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
          metrics[p.id] = { views, likes, bookmarks, shares, commentsCount: comments.length, userLiked, userBookmarked, comments };
        } catch {
          metrics[p.id] = { views: 0, likes: 0, bookmarks: 0, shares: 0, commentsCount: 0, userLiked: false, userBookmarked: false, comments: [] };
        }
      })
    );
  } else {
    const reactions = JSON.parse(localStorage.getItem(KEYS.reactions) || "{}");
    const events = JSON.parse(localStorage.getItem(KEYS.events) || "{}");
    const commentsAll = JSON.parse(localStorage.getItem(KEYS.comments) || "{}");
    posts.forEach((p) => {
      const pr = reactions[p.id] || {};
      const pe = events[p.id] || [];
      const pc = commentsAll[p.id] || [];
      let likes = 0, bookmarks = 0;
      Object.values(pr).forEach((v) => {
        if (v.liked) likes++;
        if (v.bookmarked) bookmarks++;
      });
      const views = pe.filter((x) => x.type === "view").length;
      const shares = pe.filter((x) => x.type === "share").length;
      metrics[p.id] = {
        views,
        likes,
        bookmarks,
        shares,
        commentsCount: pc.length,
        userLiked: Boolean(pr[uid]?.liked),
        userBookmarked: Boolean(pr[uid]?.bookmarked),
        comments: pc,
      };
    });
  }

  state.posts = posts;
  state.metrics = metrics;
}

async function recordEvent(postId, type) {
  if (state.mode === "firebase" && state.fb) {
    const { db, fsMod } = state.fb;
    try {
      await fsMod.addDoc(fsMod.collection(db, "posts", postId, "events"), {
        type,
        createdAt: fsMod.serverTimestamp(),
      });
    } catch { /* ignore if seed post not in Firestore */ }
  } else {
    const events = JSON.parse(localStorage.getItem(KEYS.events) || "{}");
    events[postId] = events[postId] || [];
    events[postId].push({ type, createdAt: new Date().toISOString() });
    localStorage.setItem(KEYS.events, JSON.stringify(events));
  }
}

async function toggleReaction(postId, field) {
  const m = state.metrics[postId] || { userLiked: false, userBookmarked: false };
  const nextLiked = field === "liked" ? !m.userLiked : m.userLiked;
  const nextBookmarked = field === "bookmarked" ? !m.userBookmarked : m.userBookmarked;

  if (state.mode === "firebase" && state.fb) {
    if (!state.user) {
      openModal("authModal");
      return;
    }
    const { db, fsMod } = state.fb;
    await fsMod.setDoc(fsMod.doc(db, "posts", postId, "reactions", state.user.uid), {
      liked: nextLiked,
      bookmarked: nextBookmarked,
      updatedAt: fsMod.serverTimestamp(),
    });
  } else {
    const reactions = JSON.parse(localStorage.getItem(KEYS.reactions) || "{}");
    reactions[postId] = reactions[postId] || {};
    reactions[postId][visitorKey()] = { liked: nextLiked, bookmarked: nextBookmarked, updatedAt: new Date().toISOString() };
    localStorage.setItem(KEYS.reactions, JSON.stringify(reactions));
  }
  await loadAll();
}

async function addPostComment(postId, body) {
  if (!state.user) {
    openModal("authModal");
    return;
  }
  if (state.mode === "firebase" && state.fb) {
    const { db, fsMod } = state.fb;
    await fsMod.addDoc(fsMod.collection(db, "posts", postId, "comments"), {
      authorUid: state.user.uid,
      authorName: state.user.displayName.slice(0, 120),
      body: body.slice(0, 1500),
      createdAt: fsMod.serverTimestamp(),
    });
  } else {
    const all = JSON.parse(localStorage.getItem(KEYS.comments) || "{}");
    all[postId] = all[postId] || [];
    all[postId].unshift({
      id: "pc-" + Date.now(),
      authorUid: state.user.uid,
      authorName: state.user.displayName,
      body,
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem(KEYS.comments, JSON.stringify(all));
  }
  await loadAll();
}

async function savePost(payload, existingId) {
  if (state.mode === "firebase" && state.fb) {
    const { db, fsMod } = state.fb;
    const now = fsMod.serverTimestamp();
    const docData = { ...payload, updatedAt: now };
    if (existingId && !SEED_POSTS.some((s) => s.id === existingId)) {
      await fsMod.updateDoc(fsMod.doc(db, "posts", existingId), docData);
    } else {
      await fsMod.addDoc(fsMod.collection(db, "posts"), { ...docData, createdAt: now });
    }
  } else {
    const all = JSON.parse(localStorage.getItem(KEYS.posts) || "[]");
    const nowIso = new Date().toISOString();
    if (existingId) {
      const idx = all.findIndex((p) => p.id === existingId);
      if (idx !== -1) all[idx] = { ...all[idx], ...payload, updatedAt: nowIso };
    } else {
      all.unshift({ ...payload, id: "post-" + Date.now(), createdAt: nowIso, updatedAt: nowIso });
    }
    localStorage.setItem(KEYS.posts, JSON.stringify(all));
  }
}

async function deletePost(id) {
  if (state.mode === "firebase" && state.fb) {
    const { db, fsMod } = state.fb;
    await fsMod.deleteDoc(fsMod.doc(db, "posts", id));
  } else {
    const all = JSON.parse(localStorage.getItem(KEYS.posts) || "[]").filter((p) => p.id !== id);
    localStorage.setItem(KEYS.posts, JSON.stringify(all));
  }
}

// ============================================================================
// Rendering: Analytics + Posts Feed
// ============================================================================
async function loadAll() {
  await fetchPostsAndMetrics();
  // Record one organic page-session view for visible posts once per session
  const sessionViewed = sessionStorage.getItem("geo_posts_viewed_once");
  if (!sessionViewed && state.posts.length) {
    sessionStorage.setItem("geo_posts_viewed_once", "1");
    for (const p of state.posts.slice(0, 6)) {
      await recordEvent(p.id, "view");
    }
    await fetchPostsAndMetrics();
  }
  renderAnalytics();
  renderPosts();
}

function getPostScore(id) {
  const m = state.metrics[id] || { views: 0, likes: 0, bookmarks: 0, shares: 0, commentsCount: 0 };
  const eng = m.likes + m.bookmarks + m.shares + m.commentsCount;
  const rate = m.views > 0 ? (eng / m.views) * 100 : 0;
  return { ...m, eng, rate };
}

function renderAnalytics() {
  let totViews = 0, totLikes = 0, totComments = 0, totBookmarks = 0, totShares = 0;
  const rows = state.posts.map((p) => {
    const s = getPostScore(p.id);
    totViews += s.views;
    totLikes += s.likes;
    totComments += s.commentsCount;
    totBookmarks += s.bookmarks;
    totShares += s.shares;
    return { post: p, ...s };
  });
  const totEng = totLikes + totComments + totBookmarks + totShares;
  const avgRate = totViews > 0 ? ((totEng / totViews) * 100).toFixed(1) : "0.0";

  document.getElementById("kpiPosts").textContent = String(state.posts.length);
  document.getElementById("kpiViews").textContent = String(totViews);
  document.getElementById("kpiEngagements").textContent = String(totEng);
  document.getElementById("kpiRate").textContent = `${avgRate}%`;
  document.getElementById("kpiComments").textContent = String(totComments);

  // Performance Table sorted by engagement desc
  const sorted = [...rows].sort((a, b) => b.eng - a.eng || b.views - a.views);
  const tbody = document.getElementById("analyticsTableBody");
  tbody.innerHTML = sorted
    .map((r) => {
      const title = state.lang === "en" && r.post.titleEn ? r.post.titleEn : r.post.title;
      const cat = state.lang === "en" ? PCAT_EN[r.post.category] || r.post.category : r.post.category;
      return `
        <tr>
          <td><a href="#post-${esc(r.post.id)}">${esc(title.slice(0, 68))}${title.length > 68 ? "..." : ""}</a></td>
          <td>${esc(cat)}</td>
          <td>${r.views}</td>
          <td>${r.likes}</td>
          <td>${r.commentsCount}</td>
          <td>${r.bookmarks}</td>
          <td>${r.shares}</td>
          <td><strong>${r.rate.toFixed(1)}%</strong></td>
        </tr>`;
    })
    .join("");

  // Charts via Chart.js
  if (typeof window.Chart === "undefined") return;
  const labels = sorted.slice(0, 8).map((r) => {
    const tt = state.lang === "en" && r.post.titleEn ? r.post.titleEn : r.post.title;
    return tt.length > 26 ? tt.slice(0, 26) + "…" : tt;
  });

  if (state.barChart) state.barChart.destroy();
  state.barChart = new window.Chart(document.getElementById("postsBarChart"), {
    type: "bar",
    data: {
      labels,
      datasets: [
        { label: t("thLikes"), data: sorted.slice(0, 8).map((r) => r.likes), backgroundColor: "#0b4d2c" },
        { label: t("thComments"), data: sorted.slice(0, 8).map((r) => r.commentsCount), backgroundColor: "#c08a14" },
        { label: t("thBookmarks"), data: sorted.slice(0, 8).map((r) => r.bookmarks), backgroundColor: "#2e6f56" },
        { label: t("thShares"), data: sorted.slice(0, 8).map((r) => r.shares), backgroundColor: "#e7b94b" },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true, ticks: { precision: 0 } } },
    },
  });

  if (state.pieChart) state.pieChart.destroy();
  const pieVals = [totLikes, totComments, totBookmarks, totShares];
  const hasPie = pieVals.some((v) => v > 0);
  state.pieChart = new window.Chart(document.getElementById("engagementDoughnutChart"), {
    type: "doughnut",
    data: {
      labels: [t("thLikes"), t("thComments"), t("thBookmarks"), t("thShares")],
      datasets: [
        {
          data: hasPie ? pieVals : [1, 1, 1, 1],
          backgroundColor: hasPie ? ["#0b4d2c", "#c08a14", "#2e6f56", "#e7b94b"] : ["#e5e0cf", "#ddd7c4", "#d5ceb8", "#cdc5ac"],
        },
      ],
    },
    options: { responsive: true, maintainAspectRatio: false },
  });
}

function renderPosts() {
  const wrap = document.getElementById("postsList");
  const empty = document.getElementById("postsEmpty");
  const q = state.search.trim().toLowerCase();

  let list = state.posts.filter((p) => {
    if (state.activeCat !== "الكل" && p.category !== state.activeCat) return false;
    if (!q) return true;
    const hay = [p.title, p.titleEn, p.body, p.bodyEn, ...(p.tags || [])].join(" ").toLowerCase();
    return hay.includes(q);
  });

  if (state.sortBy === "mostEngaged") list.sort((a, b) => getPostScore(b.id).eng - getPostScore(a.id).eng);
  else if (state.sortBy === "mostViewed") list.sort((a, b) => getPostScore(b.id).views - getPostScore(a.id).views);
  else list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

  if (!list.length) {
    wrap.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  const admin = isAdmin(state.user);
  wrap.innerHTML = list
    .map((p) => {
      const m = getPostScore(p.id);
      const isEn = state.lang === "en";
      const title = isEn && p.titleEn ? p.titleEn : p.title;
      const body = isEn && p.bodyEn ? p.bodyEn : p.body;
      const cat = isEn ? PCAT_EN[p.category] || p.category : p.category;
      const tags = (p.tags || []).map((tg) => `<span class="kw"># ${esc(tg)}</span>`).join("");

      const safeLink = safeHref(p.linkUrl);
      return `
        <article id="post-${esc(p.id)}" class="post-card">
          <div class="card-meta-top">
            <span class="tag">${esc(cat)}</span>
            <span class="muted">${esc(fmtDate(p.createdAt))} • 👁️ ${m.views} ${esc(t("views"))}</span>
          </div>
          <h3>${esc(title)}</h3>
          <div class="post-body">${esc(body)}</div>
          ${safeLink ? `<div style="margin-top:0.5rem;"><a class="btn btn-outline-dark" href="${esc(safeLink)}" ${safeLink.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${esc(t("openLink"))}</a></div>` : ""}
          <div class="kw-row" style="margin-top:0.6rem;">${tags}</div>

          <div class="post-actions">
            <button class="react-btn ${m.userLiked ? "active" : ""}" data-like="${esc(p.id)}" type="button">
              👍 ${esc(m.userLiked ? t("liked") : t("like"))} (<span>${m.likes}</span>)
            </button>
            <button class="react-btn ${m.userBookmarked ? "active" : ""}" data-save="${esc(p.id)}" type="button">
              🔖 ${esc(m.userBookmarked ? t("bookmarked") : t("bookmark"))} (<span>${m.bookmarks}</span>)
            </button>
            <button class="react-btn" data-share="${esc(p.id)}" type="button">
              🔗 ${esc(t("share"))} (<span>${m.shares}</span>)
            </button>
            <button class="react-btn" data-toggle-comments="${esc(p.id)}" type="button">
              💬 ${esc(t("comments"))} (<span>${m.commentsCount}</span>)
            </button>
            ${
              admin
                ? `<span style="margin-inline-start:auto;display:flex;gap:0.4rem;">
                    <button class="btn btn-outline-dark" style="padding:0.25rem 0.65rem;font-size:0.8rem;" data-edit-post="${esc(p.id)}" type="button">${esc(t("edit"))}</button>
                    <button class="btn btn-danger" style="padding:0.25rem 0.65rem;font-size:0.8rem;" data-del-post="${esc(p.id)}" type="button">${esc(t("del"))}</button>
                   </span>`
                : ""
            }
          </div>

          <div id="pcomments-${esc(p.id)}" class="post-comments-drawer hidden">
            ${
              state.user
                ? `<form class="pcomment-form" data-cform="${esc(p.id)}" style="display:grid;gap:0.45rem;margin-bottom:0.75rem;">
                    <textarea rows="2" required minlength="2" maxlength="1500" placeholder="${esc(t("addCommentPh"))}"></textarea>
                    <div><button class="btn btn-primary" style="padding:0.35rem 0.9rem;font-size:0.84rem;" type="submit">${esc(t("postComment"))}</button></div>
                   </form>`
                : `<p class="muted"><button class="btn btn-outline-dark" data-open-auth="1" type="button" style="padding:0.25rem 0.7rem;font-size:0.82rem;">${esc(t("loginToComment"))}</button></p>`
            }
            ${(m.comments || [])
              .map(
                (c) => `
                <div class="comment-item">
                  <header><strong>${esc(c.authorName)}</strong><span>${esc(fmtDate(c.createdAt))}</span></header>
                  <div>${esc(c.body)}</div>
                </div>`
              )
              .join("")}
          </div>
        </article>`;
    })
    .join("");

  // Bind post interactions
  wrap.querySelectorAll("[data-like]").forEach((b) => b.addEventListener("click", () => toggleReaction(b.dataset.like, "liked")));
  wrap.querySelectorAll("[data-save]").forEach((b) => b.addEventListener("click", () => toggleReaction(b.dataset.save, "bookmarked")));
  wrap.querySelectorAll("[data-share]").forEach((b) =>
    b.addEventListener("click", async () => {
      const id = b.dataset.share;
      const url = `${location.origin}${location.pathname}#post-${id}`;
      try { await navigator.clipboard.writeText(url); } catch { /* ignore */ }
      await recordEvent(id, "share");
      await loadAll();
      const updated = document.querySelector(`[data-share="${id}"]`);
      if (updated) updated.textContent = `🔗 ${t("shared")}`;
    })
  );
  wrap.querySelectorAll("[data-toggle-comments]").forEach((b) =>
    b.addEventListener("click", async () => {
      const id = b.dataset.toggleComments;
      const box = document.getElementById(`pcomments-${id}`);
      const wasHidden = box?.classList.contains("hidden");
      box?.classList.toggle("hidden");
      if (wasHidden) {
        await recordEvent(id, "view");
        await fetchPostsAndMetrics();
        renderAnalytics();
      }
    })
  );
  wrap.querySelectorAll("[data-open-auth]").forEach((b) => b.addEventListener("click", () => openModal("authModal")));
  wrap.querySelectorAll("[data-cform]").forEach((f) =>
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = f.querySelector("textarea").value.trim();
      if (body.length < 2) return;
      await addPostComment(f.dataset.cform, body);
      document.getElementById(`pcomments-${f.dataset.cform}`)?.classList.remove("hidden");
    })
  );
  wrap.querySelectorAll("[data-edit-post]").forEach((b) =>
    b.addEventListener("click", () => {
      const p = state.posts.find((x) => x.id === b.dataset.editPost);
      if (!p) return;
      document.getElementById("postId").value = p.id;
      document.getElementById("postTitleAr").value = p.title || "";
      document.getElementById("postTitleEn").value = p.titleEn || "";
      document.getElementById("postCategory").value = p.category || "ملاحظات GIS وGeoAI";
      document.getElementById("postTags").value = (p.tags || []).join("، ");
      document.getElementById("postBodyAr").value = p.body || "";
      document.getElementById("postBodyEn").value = p.bodyEn || "";
      document.getElementById("postLinkUrl").value = p.linkUrl || "";
      document.getElementById("postPublished").checked = p.published !== false;
      openModal("composerModal");
    })
  );
  wrap.querySelectorAll("[data-del-post]").forEach((b) =>
    b.addEventListener("click", async () => {
      if (!confirm(state.lang === "en" ? "Delete this post?" : "هل تريد حذف هذا المنشور؟")) return;
      await deletePost(b.dataset.delPost);
      await loadAll();
    })
  );
}

// ============================================================================
// Language, Auth & Modal Controls
// ============================================================================
function applyLanguage() {
  const isEn = state.lang === "en";
  document.documentElement.lang = isEn ? "en" : "ar";
  document.documentElement.dir = isEn ? "ltr" : "rtl";
  document.title = t("pageTitle");
  document.getElementById("pBrandTitle").textContent = t("brandTitle");
  document.getElementById("pBrandSub").textContent = t("brandSub");
  document.getElementById("langToggleBtn").textContent = t("langToggle");
  document.getElementById("modeBadge").textContent = state.mode === "firebase" ? t("modeLive") : t("modeDemo");
  document.getElementById("postSearchInput").placeholder = t("searchPh");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (POSTS_I18N[state.lang]?.[k]) el.textContent = POSTS_I18N[state.lang][k];
  });
  document.querySelectorAll("#postCategoryChips .chip").forEach((c) => {
    c.textContent = isEn ? PCAT_EN[c.dataset.pcat] || c.dataset.pcat : c.dataset.pcat;
  });
  const footCopy = document.getElementById("pFooterCopy");
  if (footCopy) footCopy.innerHTML = `© <span id="yearNow">${new Date().getFullYear()}</span> ${esc(t("footerCopy"))}`;
  updateAuthUI();
  renderAnalytics();
  renderPosts();
}

function shortDisplayName(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return state.lang === "en" ? "Account" : "حسابي";
  if (/^(د\.?|أ\.?د\.?|أ\.?م\.?د\.?|م\.?|Dr\.?|Prof\.?)$/i.test(parts[0]) && parts[1]) {
    return `${parts[0]} ${parts[1]}`;
  }
  return parts[0];
}

function updateAuthUI() {
  const admin = isAdmin(state.user);
  const authBtn = document.getElementById("authNavBtn");
  document.getElementById("newPostNavBtn").classList.toggle("hidden", !admin);
  document.getElementById("openComposerBtn").classList.toggle("hidden", !admin);
  document.getElementById("loggedInView").classList.toggle("hidden", !state.user);
  document.getElementById("loggedOutView").classList.toggle("hidden", Boolean(state.user));
  if (state.user) {
    authBtn.textContent = shortDisplayName(state.user.displayName);
    document.getElementById("userDisplayName").textContent = state.user.displayName;
    document.getElementById("userDisplayEmail").textContent = state.user.email;
    document.getElementById("userRoleTag").textContent = admin ? "مسؤول المنصة / Admin" : "عضو مشترك / Member";
  } else {
    authBtn.textContent = t("authBtnOut");
  }
}

function openModal(id) { document.getElementById(id)?.classList.remove("hidden"); }
function closeModal(id) { document.getElementById(id)?.classList.add("hidden"); }

document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("yearNow").textContent = String(new Date().getFullYear());
  document.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", () => closeModal(el.dataset.close)));
  document.getElementById("authNavBtn").addEventListener("click", () => openModal("authModal"));
  document.getElementById("newPostNavBtn").addEventListener("click", () => {
    document.getElementById("postForm").reset();
    document.getElementById("postId").value = "";
    openModal("composerModal");
  });
  document.getElementById("openComposerBtn").addEventListener("click", () => {
    document.getElementById("postForm").reset();
    document.getElementById("postId").value = "";
    openModal("composerModal");
  });
  document.getElementById("resetPostFormBtn").addEventListener("click", () => closeModal("composerModal"));

  document.getElementById("langToggleBtn").addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    localStorage.setItem(KEYS.lang, state.lang);
    applyLanguage();
  });

  document.getElementById("postSearchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderPosts();
  });
  document.getElementById("postSortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderPosts();
  });
  document.getElementById("postCategoryChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-pcat]");
    if (!b) return;
    state.activeCat = b.dataset.pcat;
    document.querySelectorAll("#postCategoryChips .chip").forEach((c) => c.classList.toggle("active", c === b));
    renderPosts();
  });

  // Export Analytics CSV
  document.getElementById("exportAnalyticsCsvBtn").addEventListener("click", () => {
    const isEn = state.lang === "en";
    const header = isEn
      ? ["Post", "Category", "Views", "Likes", "Comments", "Bookmarks", "Shares", "Engagement Rate %"]
      : ["المنشور", "التصنيف", "المشاهدات", "الإعجابات", "التعليقات", "الحفظ", "المشاركات", "معدل التفاعل %"];
    const rows = state.posts.map((p) => {
      const s = getPostScore(p.id);
      const title = isEn && p.titleEn ? p.titleEn : p.title;
      const cat = isEn ? PCAT_EN[p.category] || p.category : p.category;
      return [title, cat, s.views, s.likes, s.commentsCount, s.bookmarks, s.shares, s.rate.toFixed(1)];
    });
    const csv = "\uFEFF" + [header, ...rows].map((r) => r.map((c) => `"${String(c).replaceAll('"', '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "follower-engagement-analytics.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  });

  // Post Composer Submit
  document.getElementById("postForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!isAdmin(state.user)) return;
    const id = document.getElementById("postId").value.trim();
    const tags = document.getElementById("postTags").value.split(/[،,]/).map((x) => x.trim()).filter(Boolean).slice(0, 12);
    await savePost(
      {
        title: document.getElementById("postTitleAr").value.trim(),
        titleEn: document.getElementById("postTitleEn").value.trim(),
        category: document.getElementById("postCategory").value,
        body: document.getElementById("postBodyAr").value.trim(),
        bodyEn: document.getElementById("postBodyEn").value.trim(),
        tags,
        linkUrl: document.getElementById("postLinkUrl").value.trim(),
        imageUrl: "",
        authorName: state.user.displayName || "د. صبحي عبد الحميد عبد الجواد",
        published: document.getElementById("postPublished").checked,
      },
      id || null
    );
    closeModal("composerModal");
    await loadAll();
  });

  // Auth handlers
  document.getElementById("demoAdminLoginBtn").addEventListener("click", async () => {
    state.user = { uid: "demo-admin", email: ADMIN_EMAILS[0], displayName: "د. صبحي عبد الحميد" };
    localStorage.setItem(KEYS.demoUser, JSON.stringify(state.user));
    updateAuthUI();
    closeModal("authModal");
    await loadAll();
  });
  document.getElementById("googleSignInBtn").addEventListener("click", async () => {
    if (state.mode !== "firebase" || !state.fb) {
      document.getElementById("authStatus").textContent = "أضف مفاتيح Firebase في firebase-config.js لتفعيل الدخول السحابي، أو جرّب الدخول التجريبي أدناه.";
      return;
    }
    const { auth, authMod } = state.fb;
    await authMod.signInWithPopup(auth, new authMod.GoogleAuthProvider());
    closeModal("authModal");
  });
  document.getElementById("authForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("authEmail").value.trim();
    const name = document.getElementById("authName").value.trim();
    const pass = document.getElementById("authPassword").value;
    if (state.mode === "firebase" && state.fb) {
      const { auth, authMod } = state.fb;
      try {
        await authMod.signInWithEmailAndPassword(auth, email, pass);
      } catch {
        const cred = await authMod.createUserWithEmailAndPassword(auth, email, pass);
        if (name) await authMod.updateProfile(cred.user, { displayName: name });
      }
      closeModal("authModal");
    } else {
      state.user = { uid: "demo-" + email.toLowerCase(), email, displayName: name || email.split("@")[0] };
      localStorage.setItem(KEYS.demoUser, JSON.stringify(state.user));
      updateAuthUI();
      closeModal("authModal");
      await loadAll();
    }
  });
  document.getElementById("signOutBtn").addEventListener("click", async () => {
    if (state.mode === "firebase" && state.fb) await state.fb.authMod.signOut(state.fb.auth);
    else {
      state.user = null;
      localStorage.removeItem(KEYS.demoUser);
      updateAuthUI();
      await loadAll();
    }
    closeModal("authModal");
  });

  await initBackend();
  applyLanguage();
});
