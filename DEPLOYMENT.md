# خطوات النشر والإعداد النهائي

المشروع جاهز للنشر من المستودع الحالي:
`https://github.com/AhmedElhor7/weddingInvitation`

## ١. تطبيق ترحيل قاعدة البيانات على Supabase

الملف: `supabase/migrations/20261223000000_create_wedding_schema.sql`

يُفضَّل تطبيقه عبر Supabase CLI بعد تسجيل الدخول وربط المشروع بالمعرّف الحالي:

```bash
supabase login
supabase link --project-ref ouhddgiiomostkresesb
supabase db push
```

أو لصق محتوى ملف الترحيل في SQL Editor داخل لوحة Supabase وتنفيذه.
الترحيل إضافي بالكامل ولا يحذف أي جداول أو بيانات قائمة.

## ٢. تفعيل Google OAuth في Supabase

في `Authentication → Providers → Google`:
- تفعيل الموفر وإدخال Google Client ID و Client Secret.
- إضافة روابط إعادة التوجيه:
  - `http://localhost:3000/auth/callback` (للتطوير)
  - `https://<your-vercel-domain>.vercel.app/auth/callback` (للإنتاج)
- إضافة رابط الموقع في `Authentication → URL Configuration → Site URL` و `Redirect URLs`.

الحساب الإداري الوحيد المصرّح له: `ahmedelhor446@gmail.com`.

## ٣. متغيرات البيئة في Vercel

أضف المتغيرات التالية في `Project Settings → Environment Variables`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://ouhddgiiomostkresesb.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<Supabase publishable key>
GROQ_API_KEY=<Groq API key>
GROQ_MODEL=openai/gpt-oss-20b
SUPABASE_SERVICE_ROLE_KEY=<Supabase service role key — Server-side only>
NEXT_PUBLIC_MUSIC_URL=<رابط ملف الموسيقى عند توفيره>
NEXT_PUBLIC_PALACE_VIDEO_URL=<اختياري: رابط فيديو محلي محسّن لخلفية القصر>
```

يستخدم المساعد الذكي «اسألني أسهل» مزوّد Groq تلقائيًا عند ضبط `GROQ_API_KEY`، ويمكن بديلًا ضبط `GROK_API_KEY` لاستخدام Grok.
لا تضع `SUPABASE_SERVICE_ROLE_KEY` أو `GROQ_API_KEY` أو `GROK_API_KEY` كمتغيرات عامة للعميل.

## ٤. النشر على Vercel

1. استيراد المستودع `AhmedElhor7/weddingInvitation` في Vercel (بدون إنشاء مستودع جديد).
2. ضبط متغيرات البيئة ثم النشر.
3. التأكد من أن `/` مفتوح للزوار دون تسجيل دخول، وأن `/admin` يتطلب Google لحساب الإدارة المعتمد فقط.
4. إدخال تاريخ الزفاف والوقت والمكان وأرقام التواصل من `/admin` دون تعديل الكود.

## ٥. أصول شاشة القصر

- صورة القصر الخلفية موجودة محليًا في `public/images/hero/palace-courtyard.webp` (من صورة Alhambra على Pexels، محسّنة بصيغة WebP).
- لاحقًا يمكن إضافة فيديو محلي محسّن في `public/videos/palace-courtyard.mp4` وضبط `NEXT_PUBLIC_PALACE_VIDEO_URL=/videos/palace-courtyard.mp4`؛ يعمل بصوت مكتوم مع صورة القصر كـ poster، دون أي مؤثرات صوتية إضافية.
