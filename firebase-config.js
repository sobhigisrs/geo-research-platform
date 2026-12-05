// إعدادات Firebase السحابية (Spark Plan — مجاني تمامًا)
// لتفعيل تسجيل الدخول الحقيقي بـ Google/البريد وقاعدة بيانات Firestore على GitHub Pages:
// 1. أنشئ مشروعًا مجانيًا على https://console.firebase.google.com
// 2. انسخ قيم firebaseConfig من Project Settings > Your apps (Web) وضعها هنا.
// 3. راجع ملف FIREBASE_SETUP_AR.md للخطوات المصورة (تستغرق 5 دقائق).

export const ADMIN_EMAILS = [
  "sobhigisrs@gmail.com",
  "sobhi.abdelhameed@arts.psu.edu.eg",
];

export const FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
};

export function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG.apiKey &&
    FIREBASE_CONFIG.authDomain &&
    FIREBASE_CONFIG.projectId &&
    FIREBASE_CONFIG.appId
  );
}
