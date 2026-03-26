# Quick Notes (Web + Android)

Bu repo, **hiç bilmeyen biri için** hazırlanmış çok basit bir not uygulaması içerir.

- Web tarayıcıda çalışır (PWA).
- Android'de çalışır (Capacitor ile native shell).

## 1) Gerekenler

Bilgisayarında bunlar olmalı:

- Node.js 20+
- Android Studio (Android için)

## 2) Web'de çalıştır

```bash
npm install
npm run serve
```

Sonra tarayıcıda aç:

- http://localhost:5173

## 3) Android'e hazırlık

```bash
npm install
npm run android:add
npm run android:sync
npm run android:open
```

Açılan Android Studio içinde:

1. Emulator seç
2. Run (▶) tuşuna bas

## 4) Uygulama ne yapıyor?

- Not yazıp kaydediyorsun.
- Not `localStorage` içine yazılıyor.
- Tekrar açınca not geri geliyor.
- Service Worker ile temel offline cache var.

## 5) GitHub'a yükleme (senin hesabına)

Aşağıdaki komutları kendi bilgisayarında çalıştır:

```bash
git init
git add .
git commit -m "feat: add starter web+android notes app"
git branch -M main
git remote add origin <SENIN_REPO_URL>
git push -u origin main
```

> Güvenlik için ben senin GitHub şifreni/token'ını alamam. Ama bütün komutları adım adım birlikte yapabiliriz.
