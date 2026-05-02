# Heroes Angular Unit Testing Project
## Angular 21 + Vitest

مشروع Heroes مع Unit Tests كاملة باستخدام Angular 21 و Vitest

---

## 📦 تثبيت المشروع

```bash
npm install
```

---

## 🚀 تشغيل التطبيق

```bash
npm start
# أو
ng serve
```
ثم افتح: http://localhost:4200

> ⚠️ لازم تشغّل الـ backend server كمان (شوف قسم Server)

---

## 🧪 تشغيل التيستات

```bash
npm test
# أو
ng test
```

---

## 🖥️ تشغيل الـ Backend Server

```bash
cd server
npm install
npm start
```
الـ server هيشتغل على: http://localhost:3000

---

## 📁 هيكل المشروع

```
src/app/
├── lab/
│   ├── hero-service/
│   │   ├── hero.lab.service.ts       ← HeroServiceForLab (HTTP: GET + PUT)
│   │   └── hero.lab.service.spec.ts  ← ✅ LAB TEST: HTTP Testing
│   └── status/
│       ├── status.ts                 ← Status Component (Signals + toggleLike)
│       └── status.spec.ts            ← ✅ LAB TEST: Component Testing
├── components/
│   ├── counter/                      ← Counter component + spec
│   ├── hero/                         ← Hero component + spec
│   ├── heroes/                       ← Heroes list component + spec
│   ├── dashboard/                    ← Dashboard component
│   ├── hero-detail/                  ← Hero detail component
│   └── messages/                     ← Messages component
├── services/
│   ├── hero-service/
│   │   ├── hero.service.ts           ← Main HeroService
│   │   └── hero.service.spec.ts      ← ✅ HTTP Service Tests
│   └── message/
│       ├── message.service.ts
│       └── message.spec.ts           ← ✅ Message Service Tests
├── pipes/
│   └── strength/
│       ├── strength-pipe.ts
│       └── strength-pipe.spec.ts     ← ✅ Pipe Tests
└── models/
    └── ihero.ts
```

---

## 🎯 LAB Tests المطلوبة

### 1. `hero.lab.service.spec.ts` — HTTP Service Testing
- ✅ GET request لجلب hero بالـ id
- ✅ PUT request لتحديث hero مع التحقق من الـ body والـ headers

### 2. `status.spec.ts` — Component Testing
- ✅ الـ initial state: status=0 و isLiked=false
- ✅ بعد click واحد: status=1 وإضافة class `liked`
- ✅ بعد click مرتين: رجوع لـ status=0 وإزالة class `liked`

---

## 🔧 التقنيات المستخدمة

- Angular 21 (Standalone Components + Signals)
- Vitest (Test Runner)
- HttpTestingController (لتيست الـ HTTP)
- TestBed + ComponentFixture (لتيست الـ Components)
