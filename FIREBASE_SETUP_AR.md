# دليل تفعيل تسجيل الدخول وقاعدة البيانات السحابية (Firebase Spark — مجاني 100%)

تعمل المنصة على **GitHub Pages** فورًا للعرض والتصفح، ولكن لتفعيل **تسجيل الدخول الحقيقي بحساب Google أو البريد الإلكتروني** وحفظ الأبحاث الجديدة والمشتركين والتعليقات مركزيًا لجميع الزوار، اربطها بمشروع Firebase مجاني (Spark Plan) في 5 خطوات بسيطة:

1. **إنشاء المشروع المجاني:**
   - افتح [Firebase Console](https://console.firebase.google.com/) بحساب Google الخاص بك.
   - اضغط **Create a project** واختر اسمًا (مثل `geo-research-platform`) — الخطة المجانية Spark تكفي تمامًا.

2. **تفعيل تسجيل الدخول (Authentication):**
   - من القائمة الجانبية اختر **Build → Authentication → Get started**.
   - فعّل مزوّدي الدخول:
     - **Google** (اضغط Enable وحدّد بريد الدعم `sobhigisrs@gmail.com`).
     - **Email/Password** (اضغط Enable).
   - من **Authentication → Settings → Authorized domains** أضف نطاق GitHub Pages الخاص بك:
     - `sobhigisrs.github.io` (بدون `https://`).

3. **تفعيل قاعدة البيانات (Cloud Firestore):**
   - اختر **Build → Firestore Database → Create database** (Standard edition، موقع `eur3` أو `europe-west1` لقربه من مصر).
   - بعد الإنشاء افتح تبويب **Rules**، وانسخ كامل محتوى ملف `firestore.rules` المرفق بالمشروع والصقه ثم اضغط **Publish**.

4. **نسخ مفاتيح الربط (`firebaseConfig`):**
   - من **Project Settings (⚙️) → General → Your apps** اختر أيقونة الويب `</>` وسجّل تطبيق ويب.
   - انسخ كائن `firebaseConfig` والصقه داخل ملف `firebase-config.js` في المشروع.

5. **رفع التحديث لـ GitHub:**
   - نفّذ `git add firebase-config.js && git commit -m "Enable Firebase" && git push` — خلال دقيقة واحدة ستتحول الشارة أعلى الموقع تلقائيًا من `وضع المعاينة المحلية` إلى **`متصل سحابيًا (Firebase)`**، وعند دخولك بحساب `sobhigisrs@gmail.com` أو `sobhi.abdelhameed@arts.psu.edu.eg` ستظهر لك **لوحة التحكم** لإضافة الأبحاث وتصدير قائمة المشتركين فورًا!
