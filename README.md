# Nova Digital — Official Website

Nova Digital (Dhaka, Bangladesh)-এর অফিসিয়াল স্ট্যাটিক ওয়েবসাইট। কোনো বিল্ড টুল বা ফ্রেমওয়ার্ক ডিপেন্ডেন্সি ছাড়াই মডুলার HTML, CSS ও ভ্যানিলা JavaScript দিয়ে তৈরি এবং প্রোডাকশন-গ্রেড সিকিউরিটি হেডারসহ Vercel-এর জন্য প্রস্তুত।

## প্রোজেক্ট স্ট্রাকচার

```text
nova-digital-website/
├── index.html                  # ক্লিন সিম্যান্টিক HTML (কোনো inline CSS/JS নেই)
├── robots.txt                  # সার্চ ইঞ্জিন ক্রলার কনফিগারেশন
├── site.webmanifest            # ব্রাউজার ও ওয়েব অ্যাপ মেটাডেটা
├── vercel.json                 # Vercel রাউটিং, স্ট্রিক্ট CSP ও সিকিউরিটি হেডার
├── .gitignore                  # গিট ইগনোর রুলস (.env*, .vercel ইত্যাদি)
├── .vercelignore               # Vercel ডিপ্লয়ে অপ্রয়োজনীয় ফাইল বাদ দেওয়ার নিয়ম
├── css/
│   ├── variables.css           # ডিজাইন টোকেন (রঙ, ফন্ট, গ্রেডিয়েন্ট)
│   ├── base.css                # রিসেট, টাইপোগ্রাফি, বাটন ও অ্যাক্সেসিবিলিটি
│   ├── sections.css            # সব সেকশনের লেআউট ও স্টাইল
│   ├── modal.css               # প্যাকেজ ডিটেইলস মোডাল স্টাইল
│   └── responsive.css          # রেসপন্সিভ ব্রেকপয়েন্ট ও reduced-motion সাপোর্ট
├── js/
│   ├── config.js               # কেন্দ্রীয় কনফিগারেশন (ফোন, WhatsApp বিল্ডার)
│   ├── packages.js             # ৩টি মাসিক প্যাকেজের বিস্তারিত ডেটা
│   └── main.js                 # নেভিগেশন, স্ক্রল রিভিল ও XSS-সেফ মোডাল কন্ট্রোলার
└── assets/
    ├── icons/
    │   └── favicon.svg         # ব্র্যান্ড ভেক্টর ফ্যাভিকন
    └── images/
        ├── hero-showcase.svg   # হিরো সেকশনের গ্রোথ ড্যাশবোর্ড ভেক্টর গ্রাফিক
        └── website-showcase.jpg# ই-কমার্স ও মোবাইল শপ প্রিভিউ ছবি
```

## কী কী ফিচার আছে
- **Hero ও Services:** ৬টি মূল ডিজিটাল মার্কেটিং ও ওয়েব সার্ভিস।
- **মাসিক প্যাকেজ ও ডিটেইলস মোডাল:** বেসিক (`৳৭,৯০০`), প্রিমিয়াম (`৳১৪,৯০০`) ও সুপার প্রিমিয়াম (`৳২৭,৯০০`) প্যাকেজের বিস্তারিত পপআপ মোডাল, অ্যাড বাজেট শর্তাবলি এবং ডিপ-লিংক (`#pkg-basic`, `#pkg-premium`, `#pkg-super`)।
- **সিকিউরিটি হার্ডেনিং:**
  - স্ট্রিক্ট `Content-Security-Policy` (`'unsafe-inline'` ও `'unsafe-eval'` ছাড়া)
  - `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP` ও `CORP` হেডার
  - DOM-XSS প্রতিরোধে `innerHTML` মুক্ত নিরাপদ DOM রেন্ডারিং
  - সব এক্সটার্নাল লিংকে `rel="noopener noreferrer"`

## ডেটা আপডেট করার নিয়ম
- **প্যাকেজের দাম বা বিবরণ বদলাতে:** `js/packages.js` এডিট করুন।
- **ফোন নম্বর বা WhatsApp লিংক বদলাতে:** `js/config.js` এবং `index.html`-এ আপডেট করুন।
- **রঙ বা থিম বদলাতে:** `css/variables.css` এডিট করুন।

## Vercel-এ ডিপ্লয় করার নিয়ম

### পদ্ধতি ১: Vercel CLI
```bash
npm i -g vercel
cd nova-digital-website
vercel --prod
```

### পদ্ধতি ২: GitHub থেকে অটো-ডিপ্লয়
1. GitHub রিপোজিটরিতে সব ফাইল পুশ করুন (`git add . && git commit -m "Refactor and harden website" && git push`)।
2. Vercel Dashboard থেকে রিপোজিটরি Import করুন (Framework Preset: **Other**)।
3. **Deploy** চাপলেই লাইভ হয়ে যাবে।
