# Nova Digital — Website

Nova Digital-এর অফিসিয়াল ওয়েবসাইট। একটিমাত্র `index.html` ফাইলেই পুরো সাইট (HTML + CSS + JavaScript একসাথে), তাই যেকোনো স্ট্যাটিক হোস্টিংয়ে চলবে।

## Vercel-এ হোস্ট করার নিয়ম (সবচেয়ে সহজ)

### পদ্ধতি ১: Drag & Drop
1. https://vercel.com -এ GitHub/Google দিয়ে লগইন করুন
2. Dashboard থেকে **Add New → Project**
3. এই ফোল্ডারটা (`nova-digital-website`) drag & drop করুন অথবা GitHub-এ আপলোড করে Import করুন
4. Framework Preset: **Other** (কিছু সিলেক্ট করার দরকার নেই)
5. **Deploy** চাপুন — ১ মিনিটের মধ্যে লাইভ লিংক পেয়ে যাবেন, যেমন: `nova-digital.vercel.app`

### পদ্ধতি ২: Vercel CLI
```bash
npm i -g vercel
cd nova-digital-website
vercel --prod
```

## হোস্ট করার পর
- পাওয়া লিংকটা Facebook Page (Nova Digital)-এর **Website** ঘরে বসিয়ে দিন — তাহলেই পেজের প্রোফাইল সম্পূর্ণ হবে।
- নিজের ডোমেইন থাকলে Vercel Project → Settings → Domains থেকে যুক্ত করা যাবে।

## সাইটে যা যা আছে
- Hero, Services (৬টি), Process, Website/Landing Page সেকশন, FAQ, Contact
- সব WhatsApp বাটন সরাসরি +8801314147868 নম্বরে যুক্ত
- মোবাইল-রেসপন্সিভ, ডার্ক গ্রেডিয়েন্ট UI

## বদলাতে চাইলে
`index.html` ফাইলে সরাসরি লেখা/নম্বর বদলে আবার Deploy করলেই আপডেট হয়ে যাবে।
