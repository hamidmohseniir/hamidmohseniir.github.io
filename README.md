# hamidmohseniir.github.io

سایت شخصی حمید محسنی و لندینگ پروژه‌ها، آماده انتشار با GitHub Pages.
طراحی سایت با رابط کاربری SnapCam هماهنگ است: سفید و نعنایی با سبز زمردی، فارسی و راست‌چین.

## ساختار

```text
.
├── index.html                 # معرفی حمید، مهارت‌ها و پروژه‌ها
├── snapcam/index.html         # لندینگ، گالری صفحه‌ها و آموزش SnapCam
├── 404.html
└── assets/
    ├── style.css
    ├── script.js
    └── snapcam/               # اسکرین‌شات‌های واقعی UI (WebP بهینه‌شده)
        ├── android-home.webp       # صفحه اصلی و انتخاب اتصال
        ├── android-qr.webp         # اسکنر کد QR
        ├── android-live.webp       # پخش زنده دوربین
        ├── android-settings.webp   # تنظیمات کیفیت و برنامه
        ├── android-welcome.webp    # خوش‌آمدگویی و مجوزها
        ├── windows-main.webp       # پنجره اصلی ویندوز
        ├── windows-settings.webp   # تنظیمات ویدیو و تصویر
        ├── windows-connection.webp # مدیریت اتصال و عیب‌یابی
        ├── windows-driver.webp     # وضعیت درایور و راه‌اندازی سریع
        └── windows-tray.webp       # منوی سریع کنار ساعت ویندوز
```

تصاویر از طراحی UI حمید گرفته و با WebP (کیفیت 82) بهینه شده‌اند:
عرض تصاویر اندروید حداکثر 520px، ویندوز حداکثر 1400px و منوی سریع حداکثر 700px.

## انتشار در GitHub Pages

این پوشه محتوای Repository عمومی با نام دقیق زیر است:

```text
hamidmohseniir.github.io
```

بعد از Push به شاخه اصلی، در GitHub به مسیر زیر بروید:

```text
Settings → Pages → Build and deployment
```

گزینه انتشار از Branch را انتخاب کنید و شاخه اصلی و پوشه ریشه (`/`) را مشخص کنید. نشانی نهایی سایت:

```text
hamidmohseniir.github.io/
```

لندینگ SnapCam:

```text
hamidmohseniir.github.io/snapcam/
```

## نکات نگهداری

- سایت استاتیک است و به Build، CDN، فونت خارجی یا تصویر خارجی وابسته نیست.
- همه فایل‌های متنی UTF-8 هستند.
- تا وقتی SnapCam واقعاً منتشر نشده، وضعیت «در حال توسعه» و دکمه‌های دانلود غیرفعال باقی بمانند.
- بعد از انتشار واقعی، لینک APK و نصب‌کننده ویندوز را فقط از GitHub Releases مخزن SnapCam اضافه کنید.
